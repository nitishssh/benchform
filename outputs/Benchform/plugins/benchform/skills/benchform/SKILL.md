---
name: benchform
description: Create or revise parametric mechanical parts and assemblies in Benchform, open a local 3D editor, simulate a yaw hinge, or generate a STEP, STL and 3MF manufacturing bundle.
---

Resolve paths relative to this SKILL.md. Use uv run --python 3.12 "<skill>/scripts/studio.py" "<project>" to start the local editor and open the browser. For an explicit demonstration add --demo with a new project directory. On Windows launch the interactive server with Start-Process -WindowStyle Hidden, quoted paths and redirected output to a unique work log. Verify the printed loopback URL and /scene relative to it. Report the URL and server PID. Stop only servers you started when asked. For a one-shot build use --export "<new-file.zip>" instead. First run may download Python packages. Do not run unreviewed model scripts.

For a custom request, write a project-specific model.py in the user's project directory. Refer to assets/model.py as an API example. Use CadQuery in mm and Z up. Keep editable dimensions in params as key to (label, default, minimum, maximum, step). Define title, steps and build(p) returning tuples of unique lowercase key, label, CadQuery shape, hex color, and role print, reference or buy. Use actual user geometry where supplied, including cq.importers.importStep. Preserve named parts and reject impossible dimensions. The export packs axis-aligned bounds in rows with 5 mm gaps on a 256 mm bed. Orient print parts Z up. STEP contains all components. Printable meshes exclude reference and buy components. The 3MF has geometry only.

Optionally define joint as in the example. The only supported simulation is a world Z hinge at the origin, symmetric angular limits in degrees, inertia in kg m², viscous damping in N m s/rad and torque cap in N m. This does not model contacts, loads on clips, or cable forces. Label assumptions. Do not claim physical fit.

When revising, inspect model.py and revisions.json first. The last parameter entry overrides defaults. The UI appends a snapshot on Apply and on restoring an older set. For changed schema, make a new project alongside the original. Restart after Python edits. Verify the bundle by reimport and report untested dimensions. Never start a printer from this workflow.

For workshop requests add --workshop to launch Try it, or append #workshop to the local URL. Projects with a compatible motion.bin include a separate pose replay. Keep replay data local to its project, distinguish recorded CAD transforms from live physics, and never use them as servo commands.
