import esbuild from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const assetsDir = path.join(root, 'outputs', 'Benchform', 'plugins', 'benchform', 'skills', 'benchform', 'assets')
const entry = path.join(assetsDir, 'src', 'main.js')
const outfile = path.join(assetsDir, 'studio.js')
const licenseFile = path.join(assetsDir, 'THREE-LICENSE.txt')

const args = new Set(process.argv.slice(2))
const dev = args.has('--dev')
const watch = args.has('--watch')

if (!fs.existsSync(entry)) {
  console.error(`Missing frontend source: ${entry}`)
  process.exit(1)
}
if (!fs.existsSync(licenseFile)) {
  console.error(`Missing required license file: ${licenseFile}`)
  process.exit(1)
}

const config = {
  entryPoints: [entry],
  bundle: true,
  minify: !dev,
  sourcemap: dev,
  format: 'iife',
  target: ['es2022'],
  outfile,
  nodePaths: [path.join(root, 'node_modules')],
  logLevel: 'info',
}

if (watch) {
  const ctx = await esbuild.context(config)
  await ctx.watch()
  console.log(`Watching ${path.relative(root, entry)} -> ${path.relative(root, outfile)}`)
} else {
  const start = performance.now()
  await esbuild.build(config)
  const sizeKb = (fs.statSync(outfile).size / 1024).toFixed(1)
  const elapsedMs = (performance.now() - start).toFixed(0)
  console.log(`Built ${path.relative(root, outfile)} (${sizeKb} KB, ${dev ? 'dev' : 'minified'}) in ${elapsedMs} ms`)
}
