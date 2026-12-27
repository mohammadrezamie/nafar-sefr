# Canonical world reference: apartment 001

`apartment.mjs` constructs a deterministic three-dimensional cutaway room from meshes, materials, and groups. No backgrounds, photographic textures, raster assets, external services, or particle-generation providers are used. Meters are used throughout; +Y is up and +Z is the room's open front.

## Reference labels

- `room`: wide establishing camera toward the cutaway room.
- `cinematic`: lower medium-wide camera oriented toward Zero and the room.
- `face`, `front`, `three-quarter`, `profile`, `back`: isolated character-model reference cameras from consistent geometry.
- `key`: brass key and wooden trunk detail.
- `door`: articulated teal door and fictional lane reference.
- `avatar`: square, code-rendered head-and-torso portrait; never a real person's image.

Open `/web/?view=<label>` in a static local web server rooted in the public repository. `&capture=1` hides display controls for a reference-only viewport. `&pose=idle|wave|walk|think|point` and `&expression=neutral|happy|curious|concerned` can optionally select a local reference expression or pose. The controls only change camera/pose/expression presentation; they never modify the story state, audience metrics, or repository.

The save-image button deliberately exports a PNG at 1080 × 1920 (1080 × 1080 in avatar mode); no video is created. The imported character model, authored props, identity palette and default object positions are the source of truth for continuity. Keep all geometry deterministic, preserve established object positions unless the canonical story changes, and use only these authored reference views for the external video agent.

## State guard and QA

The viewer reads `brand/reference-index.json` and `state/world.json` from the exact same local/public source revision, without fetching audience data. The current authored scene supports only fictional episode 1 (`apartment`, action `arrived`). Any stale revision, episode mismatch, unsupported action/location, or unavailable JSON files visibly disables reference rendering and export. A coding agent must update the scene and reference validation when implementing a later canonical story transition.

Run the dependency-free geometry tests:

```sh
node --test web/world/apartment.test.mjs
```

Optional visual regression QA requires local Python Playwright, Pillow and an available Chromium browser. It renders all authored cameras using actual WebGL, verifies thirteen distinct canvas render hashes, the profile and portrait reference PNG dimensions, local-only requests, mobile layout, and fail-closed behavior on a synthetic stale-state interception. It never uses an authenticated browser session, publishes, or creates video:

```sh
python web/world/reference.browser-test.py --output /tmp/nafar-reference-qa
# optionally pass --browser /path/to/installed-local-chromium
```

## Reserved expansion

`neighborhood.mjs` is a compact **non-canonical, reference-only** fictional neighborhood. Four modest dwellings, the apartment's consistent teal/cream exterior, alley and street, brandless tea corner, trees, benches, pots, and lamps are procedural geometry. The district is not an event or location in episode one. `NEIGHBORHOOD_IDENTITY` records its stable spatial contract and explicit reserved status.

The `neighborhood` and `neighborhood-cinematic` cameras are preview references only. The `mina` and `farhad` views isolate the separately authored future supporting characters. A Persian warning is shown for every reserved camera and exported file names indicate reserved status. Neither character or neighborhood is shown in the active apartment view. Character models in the reserved neighborhood preview are only measure/scale references; their placement introduces no event. The current episode state guard runs identically even if a future reference is requested.

The supporting characters have their own supported posing/expression set; unsupported options are visibly disabled. No reference action can activate a scene or character in the narrative. Future use requires a validated canonical transition, source-model and index update, and human review.

Run `node --test web/world/*.test.mjs` for both deterministic environments. The optional browser QA now covers 14 distinct camera render hashes in total, the four reserved reference banners, supporting option restrictions, and the same mismatch guard.
