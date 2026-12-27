# Stage-zero reference verification

The previous raster/Foley prototype at commit 2cb66caa8ddc6f7c97acf9f02c496b642af0ac26 is superseded and is **not** a video, visual or identity reference for current production.

## Actual code-defined reference checks — 2026-12-27

- Initial state validated: episode 1, no prior vote, no observed Instagram metrics.
- 45 Node tests passed: aggregate state, choices, privacy, deterministic replay, identity geometry, all poses/expressions, supporting cast/voice slots, world, reference index/hashes and loopback server checks.
- Independent Chromium 156 software WebGL/browser QA passed all 14 authored camera/character references; 14 distinct render hashes, mobile no horizontal layout overflow, one 1080 × 1080 code-derived avatar export and a 1080 × 1920 portrait export.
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

## Reproduction and scope

The external PORTABLE_MANIFEST.json records the exact source SHA. Check out that revision. Run with Node 24, Python 3.12, Playwright 1.62.0, Pillow 13.0.0 and Chromium 156.0.8078.79 on Linux.

```sh
npm run validate
npm test
python3 web/world/reference.browser-test.py --browser /usr/bin/chromium --output ../proofs
python3 scripts/check-performance.py --browser /usr/bin/chromium --output ../proofs
python3 scripts/pack.py --output ../source.zip
python3 scripts/handoff.py ../source.zip "$(git rev-parse HEAD)"
```

Inspect outputs before updating stills with `python3 scripts/refresh-references.py ../proofs` on a development branch. GPU, driver and browser differences can affect pixels. Archive checksums bind the supplied files. Replay equality is checked inside the same browser.

| Requirement | Evidence and remaining work |
|---|---|
| A · identity and performance | [Face](../brand/references/zero-expressions.png), [gesture studies](../brand/references/zero-actions.png), [grip](../brand/references/zero-grip.png), [silent mouth shapes](../brand/references/zero-visemes.png) in row order REST, MBP, A, I, O, U, FV, E, L. Walk stance and seek regression tests pass. [Lift, planted turn and seat studies](../brand/references/zero-contact.png) use practice props. Stance and crossfade tests cover rigid joints. Detailed collision and actual trunk transfer remain unverified. The isolated key study starts at the contact point. |
| B · room and reserved world | Instanced ornament, repeatable shot tracks and daylight, [key insert](../brand/references/key-reference.png). Software WebGL at 480 × 640 reported 57 draws and 15,348 triangles in the face view, 106 and 25,476 for the full body. These are inspection counts, with no real-time playback claim. |
| B · Persian | [Two-line sample](../brand/references/subtitle-proof.png) at 360 × 640. Chromium reported 60 custom Vazirmatn glyphs. Actual caption wrapping and cover crop remain Google output checks. |
| C · state and delivery | Episode 0001 only. Strict production agreement, immutable ZIP and live announcement checks. No published date, fabricated vote, new cast or provider binding. Future episodes require a reviewed new manifest and validator support. |
| D · review | Source and license notes in the skill catalog and asset manifest. Retention and reach experiments remain pending owner publication. |

Priority gates before final acceptance are fluent Persian articulation review and real Google audition, physical contact and transition review, then real output checks for speech alignment, rights, subtitles, cover, codec and export. The source checks cannot certify those gates.

## Dependency review

The WebGL lab has no Python dependency. The optional still and test tools pin Pillow 13.0.0. [PyPI metadata](https://pypi.org/pypi/Pillow/13.0.0/json) listed GHSA-rr9w-vmjp-9cg9 without a fixed release at review. The project does not invoke ImageMath. Keep the optional proof pipeline restricted to locally produced PNG and JPEG files. Recheck upstream before updating the pin. The GitHub alert details endpoint returned 403, so the repository alert remains unconfirmed separately. No issues were listed for the pinned NumPy and Playwright releases in their PyPI metadata.
