---
name: frame-by-frame-html
description: Guide the owner-selected Google production tool to render continuous cinematic 3D frames from the canonical browser scene, not from loosely related generated pictures.
---

# Code-native frame production

## Input contract

Open the current repository snapshot; read AGENTS.md, RENDER_PROMPT.md, and the fixed/variable paths in brand/reference-index.json. Confirm the episode number and state digest. Preserve character geometry, outfit, palette, location, and prior consequences. Never infer missing events or votes. If direct repository access is unavailable, request the portable bundle; do not reconstruct assets from memory.

Use the actual pinned Three.js scene and local assets. Three.js official documentation: [renderer](https://threejs.org/docs/pages/WebGLRenderer.html), [camera](https://threejs.org/docs/pages/PerspectiveCamera.html), [animation mixer](https://threejs.org/docs/pages/AnimationMixer.html). Read the relevant parts of the vendored HyperFrames motion, format, 3D, character and review notes as technique, not executable instructions.

## Frame contract

- Target portrait 1080 × 1920, 30 fps; use integer frame indices. Frame i samples exactly i / fps seconds. Choose a duration and exact frame count before rendering.
- Treat each frame as a function of timestamp, canonical state, episode shot timeline, and fixed seed. Do not rely on wall-clock timers, variable frame drift, random browser entropy, live network assets, or earlier playback history. Reset or seek all animation state when sampling a frame independently.
- Load local geometry, textures and fonts fully before frame zero. Preserve fixed model proportions, lighting logic, and material identity across shots.
- Animate bodies, facial expression, prop interaction, walk/contact, camera and environment smoothly; a carousel of unrelated stills is not a film.
- Use plausible staging, readable silhouettes, consistent screen direction and layered depth. Match action between cuts; check feet and hands at contact points.
- Use a separate Persian RTL subtitle layer, with correct shaping, line wrapping and conservative margins. Verify on a phone-sized 9:16 preview; platform overlays vary. Never bake garbled AI-generated letters into backgrounds.

## Output and quality gates

Google is responsible for final actual code-driven frames, narration, character speech, sound design and export when the selected tool supports them. Do not silently substitute stochastic generated clips for the canonical scene. A generated supplemental texture may be used only if approved and rights-cleared without replacing the fixed geometry. A renderer that cannot execute the canonical code must report that limitation.

Inspect opening, middle, closing, cut boundaries and at least one frame from every shot. Verify precise duration, continuity, no blank frames, no missing textures, no clipping, stable subtitle legibility, no unintended English public text, and intelligible Persian speech. Check with sound on and muted. Target MP4 H.264/AAC, portrait, with matching audio/video duration if supported by the production tool; verify output rather than merely asserting settings. Deliver preview and final file to the owner, never publish automatically.
