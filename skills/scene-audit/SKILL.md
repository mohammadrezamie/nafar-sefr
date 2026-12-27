# Scene and rig audit

Project-authored v1, MIT. Use on geometry, camera or export changes.

1. Load both v1 and performance constructors with the bundled Three.js 0.180.0. Compare 1.83 m silhouette, ground, +Z front and eye highlights across four angles. Require the exact v1 regression counts and the separately versioned performance tests.
2. Seek forward and backward through each action, including contact frames. Inspect hand sockets, floor and props in world space. An object carried by a wrist must have exactly one visible instance. Keep the real key on the trunk for episode 0001.
3. At 9:16 check camera endpoints and midpoint. Log renderer.info.render calls and triangles after render. Investigate increases against the checked browser evidence. Avoid inferring frame rate from counts.
4. For a future glTF bridge, retain editable source, export meters, verify axes, node names, morph weights, interpolation, normal transforms and material parity. Reject if a reimport changes reference geometry or depends on remote textures. No bridge is needed for current JS meshes.
5. Require npm test, both browser checks from docs/V0_EVIDENCE.md, matched still hashes and a clean source pack.

Primary references (links only): [Three.js renderer](https://threejs.org/docs/pages/WebGLRenderer.html) and [Khronos glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html). The bundled implementation retains the MIT notice. No Khronos text or assets are redistributed.
