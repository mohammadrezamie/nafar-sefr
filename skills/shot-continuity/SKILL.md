# Continuous 3D acting across cuts

Original v1 · MIT · use for the Google blocking and in-between pass.

- Create a contact sheet for review from the actual coded scene. Sample the first, midpoint and last frame of every shot plus both sides of each cut. Use the same actor instance, lights, prop transforms and world coordinates. Reference stills do not supply animation frames.
- Block the thought before the gesture. Lead a look with eyes, let the head follow, then the shoulders. Offset hand, wrist and elbow acceleration. Hold a readable silhouette at the decision. Rehearse once without dialogue and once against the approved voice. Remove gestures that compete with the choice.
- Evaluate camera tracks in shot-local integer frames. Keep speech and body transitions on the global timeline. At 30 Hz render each frame exactly once, including settled holds. Seek backwards and forwards to detect accumulated transforms. Compare foot contacts, prop anchors, gaze direction and camera side through cuts.
- Reject screen-direction flips, missing fingers, mesh penetration, duplicated props, focus jumps, UI overlays, faces covered by captions or subtitles under platform controls. Check the first and last encoded frame and phone crop. Keep the full code and cue export available for inspection.

Link-only implementation reference: [Three.js AnimationAction](https://threejs.org/docs/pages/AnimationAction.html). The bundled Three.js r180 runtime retains its MIT notice. Use the project's deterministic seek controls for procedural animation.
