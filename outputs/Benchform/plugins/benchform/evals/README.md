# Benchform evals

Seven realistic requests, graded with `claude plugin eval`. They need Claude Code 2.1.269 or later and use your plan or API credit.

| Case | Checks that Claude |
|---|---|
| `enclosure-from-scratch` | designs a two-piece enclosure, really runs the geometry check, and leaves no part lying a worse way up than the check suggests |
| `fix-overlap` | finds why a lid doesn't fit, sets the right clearance and re-checks it |
| `ready-to-print-no` | says "not ready" for a gap that is too tight, and changes nothing |
| `print-estimate` | gets filament and time from `slice_plate` and calls them estimates |
| `unsupported-material` | reports an invalid material instead of quietly replacing it |
| `pcb-compile` | compiles a small board and reports it correctly, or explains how to install tscircuit without retrying in a loop |
| `ignores-unrelated-request` | leaves Benchform out of an ordinary coding question |

Run from the plugin folder:

```bash
claude plugin eval . --runs 2 -j 2 --ablation none --scaffold --allow-real-servers \
  --allow-tools Write Edit "mcp__plugin_benchform_benchform__*"
```

- **Use `--ablation none` as the quality gate.** With the default baseline comparison, graders that need Benchform's tools are reported but not scored, so a case can score 1.00 without the check ever running.
- **First-time or returning user.** Each run starts with an empty home, so uv downloads about 1 GB in the background. That measures a first-time user. For a returning user, put the absolute path of a filled uv cache in `evals/.uv-cache-path`.
- **No shell on Windows.** The eval runner can't sandbox a shell there, so these cases don't cover opening the studio.
- Results go to `evals/results/`, which git ignores.
