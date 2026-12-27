# Stage-zero reference verification

The previous raster/Foley prototype at commit 2cb66caa8ddc6f7c97acf9f02c496b642af0ac26 is superseded and is **not** a video, visual or identity reference for current production.

## Actual code-defined reference checks — 2026-12-27

- Initial state validated: episode 1, no prior vote, no observed Instagram metrics.
- 33 Node tests passed: aggregate state, choices, privacy, deterministic replay, identity geometry, all poses/expressions, supporting cast/voice slots, world, reference index/hashes and loopback server checks.
- Independent Chromium 143 software WebGL/browser QA passed all 13 authored camera/character references; 13 distinct render hashes, mobile no horizontal layout overflow, one 1080 × 1080 code-derived avatar export and a 1080 × 1920 portrait export.
- Four future-only references visibly marked as not introduced to the story (neighborhood, neighborhood-cinematic, mina, farhad); selecting one never changes state.
- Deliberately stale episode was rejected, with no canvas and disabled export. Zero offsite network requests and zero page errors in the browser test.
- Original, inspectable character geometry and room/city; no photographic background, no real person, no generated image dependency. Code-derived still hashes and dimensions are indexed in brand/reference-index.json.
- The source scene, engine and reference export do not produce any final video or sound. Google must generate actual frame-by-frame animation and Persian voices/music when the owner runs the first episode. Four fictional voice slots are defined but provider voice IDs/audio are unassigned.

Machine-readable local browser QA: [reference-qa.json](reference-qa.json).

| Current apartment | Planned neighborhood (reserve-only) |
| --- | --- |
| ![Apartment](../brand/references/apartment-wide.png) | ![Neighborhood](../brand/references/planned-neighborhood-wide.png) |

![Zero's four-angle reference](../brand/references/zero-turnaround.jpg)

No Instagram post, Story or Reel has been published. No Google render/audio generation is claimed, and a final media review plus explicit owner authorization are required before publication.
