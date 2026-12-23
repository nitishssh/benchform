# Reachy 120% • Revision J workshop

Open **Launch-Workshop.cmd** from the parent folder. The server runs locally. Keep the console open and use Ctrl+C to stop it. The first launch may download Python packages.

## Live motion

Open **Try it → Reachy 120% → Live**. The model uses the Revision J mesh assembly. No hardware commands are sent. Drag the background to orbit and scroll to zoom. Use **Motion** to reopen the right panel.

| Control | Result |
|---|---|
| Drag head | Turn and nod |
| Shift + drag head | Roll and change height |
| Drag body or press ← / → | Rotate the upper assembly above the fixed foot |
| Cutaway, then drag a horn or rod vertically | Change one modeled drive while the other five hold their targets |
| Pose | Adjust body yaw, head roll, pitch, yaw and three translations |
| Motors | Set the body and six horn targets. The output is the actual simulated angle. Signed loads in mN·m reflect cable forces only. |
| Cables | Select a lead to trace it through the housing. Compare its routed length and assumed unloaded length. Bars fill at 2 N for display only. |
| Pause / Space | Hold or resume the pose |
| Measure | Freeze motion and select two mesh points. Resume with the playback control. |
| Home / R | Reset the simulated pose. Cable settings persist until reload. |

**Try an experiment.** Set Body turn to 8°. Open Cables and select CH5. Increase added slack from 0.5 to 5 mm. Compare peak tension, then reset slack to 0.5 mm. From Home, request a 17° turn. In the supplied model the CH0 route meets the fixed M3 holder near 9.3°. The contact report lists the pair and approximate trial point in the assembly frame in mm. The solver returns to a clear configuration. Reduce the requested angle or press Home to continue.

## How Live works

The local solver closes six parallel linkages with 24 mm horns, 16.05 mm offsets and 101.2 mm rods. It computes the drive angles for a commanded head pose or solves for the platform given the drive angles. All rotations and translations are recomputed at each step. The original motion file supplies neutral mesh geometry and guide centerlines. Guide weights in reachy.json were fitted once to the routing study. The Live solver never selects a stored pose.

The solver uses a 40 ms simulated time step. Wall-clock playback can be slower. An implicit, gravity-compensated servo approximation uses equivalent inertias of 0.006 and 0.00072 kg·m² and gains of 3.2 and 1.8 N·m/rad for body and horn drives respectively, with critical damping. These are illustrative response settings. Each route pulls with force equal to stiffness times positive extension beyond neutral length plus slack. The route-length Jacobian maps tension back to the drives by virtual work. Default stiffness is 0.25 N/mm with 0.5 mm slack. Both are adjustable assumptions shared by all leads.

Mesh collision queries use FCL between distinct links, the nine octagonal cable tubes and other leads. Rigid groups, intended mates and each lead’s own connector bodies are excluded. At contact the solver backs up, projects remaining motion along the local contact boundary, checks the result and stops. Cutaway changes visibility only. These discrete checks can miss short-lived intersections. The model excludes cable self-contact, friction, bending stiffness, connector compliance, wear, material deformation, calibrated motor limits and impact forces. The desktop and room remain scenery. Do not use the sliders as hardware settings.

## Replay

Switch to **Replay** for the original 121 samples. Play, pause, scrub, change speed or choose a preset in Motion. Editor and Build it still refer to the separate bridge demo. Neither mode exports the robot as a print project.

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

The Replay tab is a kinematic replay. Motor values are modeled angles. No controller is connected and no commands are transmitted. Playback does not solve contacts, stress, cable strain or real hardware limits. Revision J is a fit-test design. The geometry and playback data are local to this workshop folder and are not part of the generic plugin archive.

The [AgentsPulse guide](https://agentspulse.github.io/tutorials/claude-3d-builds/) informed the part inspection, measurement and cutaway workflow. All robot geometry and motion data came from the local project.
