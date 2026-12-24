---
type: regex
target: trace
arm: with-only
# From the last check on, no part has a better print rotation than the one it uses
pattern: 'printability[\\"]+:\s*\[(?![\s\S]*suggestedRotationDeg[\\"]+:\s*\[)[\s\S]*?printRotationDeg'
---
