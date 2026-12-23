# Reachy 120% • Revision J workshop

Open **Launch-Workshop.cmd** from the parent folder. The server runs locally. Keep the console open and use Ctrl+C to stop it. The first launch may download Python packages.

## Inspect a movement

1. In Try it, select **Reachy 120% · Rev J**. Choose Room for the full shop or Close-up to inspect the robot. Drag to orbit and scroll to zoom.
2. Press Play or Space. Pause, drag the timeline, or choose 0.25× to see the linkage motion. **Motion** shows six motor angles and the Home, Left, Right and Tilt pose shortcuts. These are synchronized saved poses. Each one changes more than one axis.
3. Select **Cutaway** to hide the outer covers and see the six linkages, electronics, bearing and cable paths. Click a part to identify it. **Measure** pauses playback. Click two surfaces to estimate the straight-line distance between the selected mesh points in millimetres. It does not calculate minimum clearance.
4. Use the model selector to compare with the editable Twin cable bridge demo. Its one-axis MuJoCo calculation is separate. Editor and Build it apply to that demo. The robot is a separate local viewing and motion study. Room props and the robot are excluded from the demo’s manufacturing exports.

## Source and limits

The bundled motion.bin contains the local Revision J study from reachy_120_build/13_Rebuild/foot_J. Its Robot.glb provides 121 named meshes, including reference envelopes. The conversion reverses the original scene export rotation and metres-to-millimetres scale. Each neutral part's dimensions and bounding-box centre were checked against parts.csv within 0.003 mm per axis. All transforms were checked for orthogonality. Fixed components retained their identity transforms.

The motion uses the 121 stored frames from poses.json, each with a transform per part. The time base is 20 fps per render_j.py. Angle readouts use the first 121 rows of motion_checks.csv. Nine paths from leads.json use the nominal radii in the parent routes.json. The workshop uses display colors and scales the scenery to the model. The desk ruler is illustrative.

| Time | Pose | Body yaw | Head roll | Head pitch | Head yaw |
|---|---|---:|---:|---:|---:|
| 0 s | Home | 0° | 0° | 0° | 0° |
| 1.5 s | Left | 8° | 4° | −2° | 3° |
| 3 s | Right | −8° | −4° | 2° | −3° |
| 4.5 s | Tilt | 6° | 0° | 4° | 5° |
| 6 s | Home | 0° | 0° | 0° | 0° |

This is a kinematic replay. Motor values are modeled angles. No controller is connected and no commands are transmitted. Playback does not solve contacts, stress, cable strain or real hardware limits. Revision J is a fit-test design. The geometry and playback data are local to this workshop folder and are not part of the generic plugin archive.

The [AgentsPulse guide](https://agentspulse.github.io/tutorials/claude-3d-builds/) informed the part inspection, measurement and cutaway workflow. All robot geometry and motion data came from the local project.
