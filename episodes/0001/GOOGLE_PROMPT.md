# Episode 0001 — ready-to-use Google production brief

Attach the exact public GitHub revision or its portable source ZIP to your Google AI workflow. This file is the episode-specific instruction; combine it with the fixed **RENDER_PROMPT.md**. An immutable commit URL or portable manifest supplies the source revision, never a self-referential SHA embedded in this file.

- **Episode:** 0001, initial fictional state.
- **Canonical state SHA-256:** 7a9c9e85f7c67f8b31e49b7032aebd507053cb8909b60afb4018edf33e2b1818
- **Canonical input SHA-256:** 67bf9d9f1e7f08f4919a69340b91d3a439ac4d73eb79c42b41932974f675ff4e
- **Character:** Sefr, identity revision zero-3d-v1; the only active character in episode one.
- **Location:** apartment, action arrived, initial key and trunk.
- **Speaker:** Sefr, immutable voice slot sefr.fa.v1, pending an actual Google audition and final owner review. Narrator, Mina and Farhad must not be voiced or introduced in episode one.
- **No preceding vote or observed engagement exists.** Never add numbers or a vote result.

## Copy/paste instruction for Google

Produce episode one of Nafar Sefr as an original vertical, frame-by-frame **HTML/code-generated 3D microdrama** from the attached public repository revision or verified source ZIP. Read the fixed RENDER_PROMPT.md, brand/reference-index.json, character identity and model, apartment model and all episode-one files. Use the actual coded geometry as primary reference, not historical raster prototypes or a new character/image-generation style. The curated skill catalog and frame-by-frame, voice, story and Persian skills describe the production workflow. Image synthesis may be auxiliary only. Never fetch unrelated source, run unreviewed external scripts, imitate existing media or mutate the source of truth.

Animate the established 3D Sefr naturally with camera motion, full-body gesture and expression: he looks at us in his modest Iranian apartment, notices the key/trunk, considers the room and the doorway. Center the narrative on this first decision; **do not show the reserved neighborhood, Mina or Farhad as active story events yet.** Use the exact Persian first-person narration in narration.fa.txt. Keep Sefr's selected voice fixed for future episodes; select and audition the strongest original fictional voice autonomously, return the actual take for final owner review, and record the real verified provider ID or reference if supported. Do not invent a voice ID. Animate Sefr's actual speaking mouth using time-aligned Persian phoneme/viseme cues from the actual delivered voice, not a generic flapping jaw. Respect silence and emotion; if the code rig or alignment is unavailable, stop and disclose it. Use the bundled licensed Persian fonts and verify RTL subtitle shaping. Generate appropriate original or licensed music, natural room effects, voice and synchronized Persian RTL subtitles in Google. The audio and motion are part of the final video, not a local still montage. Preserve the final voting choice, deadline, and default from caption.fa.txt; the owner must establish the actual posting date before release.

**Deliver:** a real downloadable MP4 (9:16, preferably 1080×1920, 30 fps, roughly 25–35 s), original voice, sound and music at intelligible levels; matching portrait cover; exact Persian caption. State the actual codec, length, size and known limits. If you cannot read/execute code or preserve continuity, say so and stop instead of substituting a generic generated clip. No Instagram upload, no external messages, no paid charge without separate authorization.

Both public caption and all visible/voiced content must be Persian. The owner reviews and manually publishes. There is no authorization to publish or schedule any post, even a test.

## Episode timing

Use production.json and storyboard.json together. Target 960 frames at 30 fps. Keep the brass key on the closed trunk. Cut briefly to the key during the room reveal if needed for clarity. Keep the doorway open. Return to Sefr for the decision, allowing time to read both options. Use the apartment three-quarter composition for the cover with the title inside the safe rectangle.

For each frame i, sample web/world/camera.mjs with sampleCamera(shot.camera, i - shot.start, shot.end - shot.start). Use createZeroCharacter(THREE, {performance:true}) from web/character/zero.mjs. Sample actor.seek(i, {action:shot.gesture, expression:shot.face, cues}) with actual global audio timings. Blend the outgoing and incoming poses over the cut and preserve the planted stance. Feed ordered, non-overlapping integer {start,end,viseme,speaker} records for Sefr from the delivered track, using the approximate classes in web/character/performance.mjs after Persian review. Preserve the parent cue ID on delivery. Silence returns to REST. Do not use the silent lab demonstration as speech timing.

For the world and decision cuts, pass transition:{from:previousShot.gesture,start:shot.start,end:shot.start+12} to seek alongside the global cues. Check hands during the blend. The studio lift, seat and grip tests are isolated rehearsals. Do not introduce their props or move the canonical key in this episode.
