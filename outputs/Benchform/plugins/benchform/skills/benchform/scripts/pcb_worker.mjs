#!/usr/bin/env node
/**
 * Benchform isolated optional Node worker for compiling tscircuit TSX boards into
 * ECAD-agnostic board-local mm .benchform/pcb-facts.json + Gerbers + SVG + GLB.
 *
 * Ships as a ~5 KB pure-JS file inside the uv-only plugin (zero bundled node_modules).
 * Resolves @tscircuit/* dynamically across user/project/workspace node_modules via createRequire.
 */

import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

function parseArgs(argv) {
  const out = {
    project: "",
    entry: "",
    gerbers: true,
    glb: true,
    svg: true,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--project") out.project = argv[++i] || "";
    else if (a === "--entry") out.entry = argv[++i] || "";
    else if (a === "--no-gerbers") out.gerbers = false;
    else if (a === "--no-glb") out.glb = false;
    else if (a === "--no-svg") out.svg = false;
  }
  return out;
}

function collectSearchRoots(projectDir) {
  const roots = [];
  const seen = new Set();
  const push = (p) => {
    if (!p) return;
    const resolved = path.resolve(p);
    if (!seen.has(resolved) && fs.existsSync(resolved)) {
      seen.add(resolved);
      roots.push(resolved);
    }
  };
  if (process.env.BENCHFORM_PCB_NODE_MODULES) {
    const envPath = path.resolve(process.env.BENCHFORM_PCB_NODE_MODULES);
    push(path.basename(envPath) === "node_modules" ? path.dirname(envPath) : envPath);
  }
  const walkUp = (startDir) => {
    let cur = path.resolve(startDir);
    for (let depth = 0; depth < 12; depth++) {
      if (fs.existsSync(path.join(cur, "node_modules"))) push(cur);
      const parent = path.dirname(cur);
      if (parent === cur) break;
      cur = parent;
    }
  };
  walkUp(projectDir);
  walkUp(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")));
  push(path.join(os.homedir(), ".benchform", "pcb-runtime"));
  return roots;
}

async function resolvePackage(pkgName, roots) {
  for (const root of roots) {
    const pkgDir = path.join(root, "node_modules", ...pkgName.split("/"));
    if (!fs.existsSync(pkgDir)) continue;
    try {
      const req = createRequire(path.join(root, "package.json"));
      const resolved = req.resolve(pkgName);
      return await import(pathToFileURL(resolved).href);
    } catch {
      const pkgJsonPath = path.join(pkgDir, "package.json");
      if (fs.existsSync(pkgJsonPath)) {
        const pkgJson = JSON.parse(fs.readFileSync(pkgJsonPath, "utf8"));
        let entry = null;
        if (typeof pkgJson.exports === "string") entry = pkgJson.exports;
        else if (pkgJson.exports?.["."]) {
          const dot = pkgJson.exports["."];
          entry = typeof dot === "string" ? dot : dot.import || dot.default || dot.require;
        }
        entry = entry || pkgJson.module || pkgJson.main || "index.js";
        const full = path.resolve(pkgDir, entry);
        if (fs.existsSync(full)) return await import(pathToFileURL(full).href);
      }
    }
  }
  return null;
}

function atomicWrite(targetPath, data) {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  const tmp = `${targetPath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, data);
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      fs.renameSync(tmp, targetPath);
      return;
    } catch (err) {
      if (attempt === 4) {
        try { fs.unlinkSync(tmp); } catch {}
        throw err;
      }
      const end = Date.now() + 25 * (attempt + 1);
      while (Date.now() < end) {}
    }
  }
}

function emit(obj, code = 0) {
  process.stdout.write(JSON.stringify(obj) + "\n");
  process.exit(code);
}

function round3(n) {
  return Math.round(Number(n) * 1000) / 1000;
}

function extractFacts(circuitJson, relEntry, sourceSha256, thicknessFallback = 1.6) {
  const board = circuitJson.find((el) => el.type === "pcb_board");
  if (!board) {
    return { error: "EMPTY_BOARD", message: "No <board> element found in compiled Circuit JSON." };
  }
  const bw = Number(board.width);
  const bh = Number(board.height);
  if (!Number.isFinite(bw) || !Number.isFinite(bh) || bw <= 0 || bh <= 0) {
    return { error: "EMPTY_BOARD", message: `Invalid board dimensions (${board.width} x ${board.height}).` };
  }
  const thickness = Number.isFinite(Number(board.thickness)) ? Number(board.thickness) : thicknessFallback;
  const cx = Number(board.center?.x ?? 0);
  const cy = Number(board.center?.y ?? 0);

  const holes = [];
  for (const el of circuitJson) {
    if (el.type === "pcb_hole" && (el.hole_shape === "circle" || el.hole_diameter)) {
      const hx = Number(el.x ?? 0) - cx;
      const hy = Number(el.y ?? 0) - cy;
      if (Number.isFinite(hx) && Number.isFinite(hy)) {
        holes.push([round3(hx), round3(hy)]);
      }
    }
  }

  const srcById = new Map();
  for (const el of circuitJson) {
    if (el.type === "source_component" && el.source_component_id) {
      srcById.set(el.source_component_id, el);
    }
  }

  const cadByPcbComp = new Map();
  for (const el of circuitJson) {
    if (el.type === "cad_component" && el.pcb_component_id) {
      cadByPcbComp.set(el.pcb_component_id, el);
    }
  }

  const components = [];
  const keepOuts = [];
  const bomMap = new Map();

  for (const el of circuitJson) {
    if (el.type === "pcb_component") {
      const src = srcById.get(el.source_component_id) || {};
      const cad = cadByPcbComp.get(el.pcb_component_id) || {};
      const name = String(src.name || el.pcb_component_id || "part");
      const x = Number(el.center?.x ?? 0) - cx;
      const y = Number(el.center?.y ?? 0) - cy;
      const w = Number(el.width ?? cad.size?.x ?? 2.0);
      const h = Number(el.height ?? cad.size?.y ?? 2.0);
      const isTallPart = w >= 8 || h >= 8 || /^[UJ]\d/i.test(name);
      const compH = Number(cad.size?.z || (isTallPart ? 3.2 : 1.4));
      const layer = String(el.layer || "top");
      components.push({
        name,
        type: String(src.ftype || "component"),
        centerMm: [round3(x), round3(y)],
        sizeMm: [round3(w), round3(h), round3(compH)],
        layer,
      });

      const displayVal = src.display_value || src.value || (src.resistance != null ? `${src.resistance}ohm` : "") || (src.capacitance != null ? `${src.capacitance}F` : "") || "";
      const bomKey = `${src.ftype || "part"}|${displayVal || name}`;
      const existing = bomMap.get(bomKey) || {
        type: String(src.ftype || "component"),
        value: String(displayVal),
        refs: [],
        qty: 0,
      };
      existing.refs.push(name);
      existing.qty += 1;
      bomMap.set(bomKey, existing);

      // Tall components (>= 2.5 mm) generate board-local keep-out boxes on top/bottom
      if (compH >= 2.5 && Number.isFinite(w) && Number.isFinite(h) && w > 0 && h > 0) {
        const z0 = layer === "bottom" ? -compH : thickness;
        const z1 = layer === "bottom" ? 0.0 : thickness + compH;
        keepOuts.push({
          name: `comp_${name.toLowerCase().replace(/[^a-z0-9_]+/g, "_")}`,
          source: "pcb-component",
          bounds: [
            [round3(x - w / 2), round3(y - h / 2), round3(z0)],
            [round3(x + w / 2), round3(y + h / 2), round3(z1)],
          ],
        });
      }
    } else if (el.type === "pcb_keepout") {
      const kx = Number(el.center?.x ?? 0) - cx;
      const ky = Number(el.center?.y ?? 0) - cy;
      const kw = Number(el.width ?? 4.0);
      const kh = Number(el.height ?? 4.0);
      keepOuts.push({
        name: String(el.name || el.pcb_keepout_id || "pcb_keepout"),
        source: "pcb-keepout",
        bounds: [
          [round3(kx - kw / 2), round3(ky - kh / 2), 0.0],
          [round3(kx + kw / 2), round3(ky + kh / 2), round3(thickness + 4.0)],
        ],
      });
    }
  }

  return {
    schemaVersion: "1.0",
    compiler: "tscircuit",
    sourceEntry: relEntry.replace(/\\/g, "/"),
    sourceSha256,
    coordinateFrame: "board-local-mm-z-up",
    boardOutlineMm: [round3(bw), round3(bh)],
    thicknessMm: round3(thickness),
    mountingHolesMm: holes,
    components,
    keepOutsMm: keepOuts,
    bom: Array.from(bomMap.values()),
  };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.project || !args.entry) {
    emit({
      passed: false,
      errorCode: "INVALID_ARGS",
      message: "pcb_worker.mjs requires --project <dir> and --entry <relpath>.",
    }, 2);
  }

  if (process.env.BENCHFORM_OFFLINE === "1") {
    globalThis.fetch = async (url) => {
      throw new Error(`Offline mode (BENCHFORM_OFFLINE=1) blocked network request to ${url}`);
    };
  }

  const projectDir = path.resolve(args.project);
  const entryPath = path.resolve(projectDir, args.entry);
  const relEntry = path.relative(projectDir, entryPath);
  if (relEntry.startsWith("..") || path.isAbsolute(relEntry)) {
    emit({
      passed: false,
      errorCode: "PATH_OUTSIDE_PROJECT",
      message: `PCB entry '${args.entry}' escapes project directory.`,
    }, 2);
  }
  if (!fs.existsSync(entryPath)) {
    emit({
      passed: false,
      errorCode: "PCB_ENTRY_NOT_FOUND",
      message: `PCB entry file not found: ${entryPath}`,
    }, 2);
  }

  const roots = collectSearchRoots(projectDir);
  const coreMod = await resolvePackage("@tscircuit/core", roots);
  const esbuildMod = await resolvePackage("esbuild", roots);
  if (!coreMod || !esbuildMod) {
    emit({
      passed: false,
      errorCode: "TSCIRCUIT_NOT_INSTALLED",
      message: "Required tscircuit runtime packages (@tscircuit/core and esbuild) were not found.",
      searchedPaths: roots.map((r) => path.join(r, "node_modules")),
    }, 10);
  }

  const reactMod = await resolvePackage("react", roots);
  const checksMod = await resolvePackage("@tscircuit/checks", roots);
  const gerberMod = args.gerbers ? await resolvePackage("circuit-json-to-gerber", roots) : null;
  const gltfMod = args.glb ? await resolvePackage("circuit-json-to-gltf", roots) : null;
  const svgMod = args.svg ? await resolvePackage("circuit-to-svg", roots) : null;

  const sourceText = fs.readFileSync(entryPath, "utf8");
  const sourceSha256 = crypto.createHash("sha256").update(sourceText, "utf8").digest("hex");

  let transformed;
  try {
    const esb = esbuildMod.default || esbuildMod;
    transformed = await esb.transform(sourceText, {
      loader: entryPath.endsWith(".ts") ? "ts" : entryPath.endsWith(".js") || entryPath.endsWith(".mjs") ? "jsx" : "tsx",
      jsx: "transform",
      jsxFactory: "__bfReact.createElement",
      jsxFragment: "__bfReact.Fragment",
      sourcefile: relEntry.replace(/\\/g, "/"),
      format: "esm",
    });
  } catch (err) {
    const loc = err.errors?.[0]?.location;
    emit({
      passed: false,
      errorCode: "TSX_SYNTAX_ERROR",
      message: err.errors?.[0]?.text || err.message || String(err),
      location: loc ? `${relEntry.replace(/\\/g, "/")}:${loc.line}:${loc.column}` : relEntry.replace(/\\/g, "/"),
      detail: "Previous valid .benchform/pcb-facts.json (if any) was preserved.",
    }, 2);
  }

  const createEl = reactMod?.createElement || reactMod?.default?.createElement || coreMod.createElement;
  const fragment = reactMod?.Fragment || reactMod?.default?.Fragment || Symbol.for("react.fragment");
  globalThis.__bfReact = { createElement: createEl, Fragment: fragment };

  const tmpEvalFile = path.join(os.tmpdir(), `benchform-pcb-${process.pid}-${Date.now()}.mjs`);
  let circuitJson;
  try {
    fs.writeFileSync(tmpEvalFile, transformed.code, "utf8");
    const mod = await import(pathToFileURL(tmpEvalFile).href);
    const exported = mod.default;
    if (!exported) {
      emit({
        passed: false,
        errorCode: "NO_DEFAULT_EXPORT",
        message: `${relEntry.replace(/\\/g, "/")} must have a default export returning a <board> element.`,
      }, 2);
    }
    const element = typeof exported === "function" ? exported({}) : exported;
    const RootCircuit = coreMod.RootCircuit || coreMod.Circuit;
    const circuit = new RootCircuit();
    circuit.add(element);
    await circuit.renderUntilSettled();
    circuitJson = circuit.getCircuitJson();
  } catch (err) {
    const msg = String(err?.message || err);
    emit({
      passed: false,
      errorCode: "TSX_COMPILE_ERROR",
      message: msg,
      location: relEntry.replace(/\\/g, "/"),
      detail: "Previous valid .benchform/pcb-facts.json (if any) was preserved.",
    }, 2);
  } finally {
    try { fs.unlinkSync(tmpEvalFile); } catch {}
  }

  const facts = extractFacts(circuitJson, relEntry, sourceSha256);
  if (facts.error) {
    emit({
      passed: false,
      errorCode: facts.error,
      message: facts.message,
      detail: "Previous valid .benchform/pcb-facts.json (if any) was preserved.",
    }, 2);
  }

  // Collect deduplicated ERC/DRC errors vs advisory warnings from circuitJson + @tscircuit/checks
  const ercErrors = [];
  const drcErrors = [];
  const checkWarnings = [];
  const seenDiag = new Set();
  const addDiag = (el) => {
    const t = String(el?.type || "");
    const msg = String(el?.message || t);
    const key = `${t}|${msg}`;
    if (!t || seenDiag.has(key)) return;
    seenDiag.add(key);
    const entry = { type: t, message: msg };
    if (t.endsWith("_warning")) {
      checkWarnings.push(entry);
    } else if (t.endsWith("_error")) {
      if (t.startsWith("pcb_")) drcErrors.push(entry);
      else ercErrors.push(entry);
    }
  };
  for (const el of circuitJson) {
    addDiag(el);
  }
  if (checksMod?.runAllChecks) {
    try {
      const extra = await checksMod.runAllChecks(circuitJson);
      for (const e of extra || []) addDiag(e);
    } catch (err) {
      process.stderr.write(`checks warning: ${err?.message || err}\n`);
    }
  }

  const benchDir = path.join(projectDir, ".benchform");
  const pcbDir = path.join(benchDir, "pcb");
  fs.mkdirSync(pcbDir, { recursive: true });
  atomicWrite(path.join(pcbDir, "circuit.json"), JSON.stringify(circuitJson, null, 2));

  const warnings = checkWarnings.map((w) => `${w.type}: ${w.message}`);
  let gerberCount = 0;
  let gerberDirRel = null;
  if (args.gerbers && gerberMod?.convertCircuitJsonToGerberFiles) {
    try {
      const files = await gerberMod.convertCircuitJsonToGerberFiles(circuitJson);
      const gDir = path.join(pcbDir, "gerbers");
      fs.mkdirSync(gDir, { recursive: true });
      for (const [fname, content] of Object.entries(files || {})) {
        const safe = path.basename(fname);
        atomicWrite(path.join(gDir, safe), typeof content === "string" ? content : Buffer.from(content));
        gerberCount++;
      }
      gerberDirRel = "pcb/gerbers";
    } catch (err) {
      warnings.push(`Gerber export warning: ${err?.message || err}`);
    }
  }

  let svgFile = null;
  if (args.svg && svgMod?.convertCircuitJsonToPcbSvg) {
    try {
      const svgText = svgMod.convertCircuitJsonToPcbSvg(circuitJson);
      if (typeof svgText === "string" && svgText.includes("<svg")) {
        atomicWrite(path.join(pcbDir, "pcb.svg"), svgText);
        svgFile = "pcb.svg";
      }
    } catch (err) {
      warnings.push(`SVG export warning: ${err?.message || err}`);
    }
  }

  let glbFile = null;
  if (args.glb && gltfMod?.convertCircuitJsonToGltf) {
    try {
      const glbBuf = await gltfMod.convertCircuitJsonToGltf(circuitJson, { format: "glb" });
      if (glbBuf && (glbBuf instanceof ArrayBuffer || ArrayBuffer.isView(glbBuf) || Buffer.isBuffer(glbBuf))) {
        const bytes = Buffer.isBuffer(glbBuf) ? glbBuf : Buffer.from(glbBuf instanceof ArrayBuffer ? glbBuf : glbBuf.buffer);
        atomicWrite(path.join(pcbDir, "pcb.glb"), bytes);
        glbFile = "pcb.glb";
      }
    } catch (err) {
      warnings.push(`GLB export warning: ${err?.message || err}`);
    }
  }

  facts.ercErrors = ercErrors;
  facts.drcErrors = drcErrors;
  facts.gerberDir = gerberDirRel;
  facts.gerberFileCount = gerberCount;
  facts.svgFile = svgFile;
  facts.glbFile = glbFile;
  facts.warnings = warnings;
  facts.generatedAt = new Date().toISOString();

  const factsPath = path.join(benchDir, "pcb-facts.json");
  atomicWrite(factsPath, JSON.stringify(facts, null, 2));

  emit({
    passed: ercErrors.length === 0 && drcErrors.length === 0,
    factsPath,
    sourceEntry: facts.sourceEntry,
    sourceSha256,
    boardOutlineMm: facts.boardOutlineMm,
    thicknessMm: facts.thicknessMm,
    mountingHolesMm: facts.mountingHolesMm,
    componentCount: facts.components.length,
    keepOutCount: facts.keepOutsMm.length,
    gerberFileCount: gerberCount,
    svgFile,
    glbFile,
    ercErrors,
    drcErrors,
    warnings,
    bom: facts.bom,
  }, 0);
}

main().catch((err) => {
  emit({
    passed: false,
    errorCode: "WORKER_INTERNAL_ERROR",
    message: String(err?.message || err),
  }, 1);
});
