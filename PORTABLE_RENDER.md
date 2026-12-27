# Immutable visual reference and Google video handoff

The coding repository hands off original 3D source, stable character and voice specifications, canonical state and reference instructions. It does not render or hand off an independently created local Reel. Google AI is the owner's chosen HTML/code-based frame-by-frame animation, dialogue, narration, sound and original/authorized music generation worker.

## Standard owner route

Open [GOOGLE.md](GOOGLE.md) first. Send the main link or the ordinary GitHub Download ZIP with the request at the top of README.md. Google resolves main once, or obtains the source SHA from the ZIP comment before extraction. It verifies GOOGLE_INPUTS.json inside the root folder. This route needs no custom portable manifest or hand-edited prompt. If an importer strips ZIP metadata, use the matching immutable GitHub link to establish the revision. Never guess a SHA from the branch name. The custom pack below is an additional audit route.

## Immutable inputs

1. Exact full public Git commit SHA (or a verified source ZIP from that commit); exact episode directory.
2. Fixed character identity: `brand/character/IDENTITY.md`, `brand/character/identity.json`, `web/character/zero.mjs`.
3. Code-defined world: `web/` and its camera, scene and prop definitions; font files and applicable license notices. Supporting models `web/character/supporting.mjs` and planned neighborhood `web/world/neighborhood.mjs` are reserved references: never introduce them unless the accepted episode/state permits it. Preserve all relative paths.
4. [Voice bible](brand/voice/VOICE_BIBLE.md) and `brand/voice/voices.json`: one permanent distinct fictional voice slot per speaker and one narrator. They are direction/identity records, not provider voice IDs or verified sound files.
5. Include the current implemented facial rig/viseme interface, body animation/prop controls and Persian typography assets; use the [complete development mandate](docs/DEVELOPMENT_MANDATE.md) as the required future pack/manifest checklist. Distinguish planned capability from verified files. Google must align actual Persian speech to mouth timing.
6. Changing episode inputs: validated state/input hashes, episode input, storyboard/scene mapping, exact Persian narration script, caption and cover specification.
7. The unchanged [stable brief](RENDER_PROMPT.md), language/continuity rules and any approved code-derived reference views.

Do not trust a floating `main` URL alone. From Git, fetch the exact commit, verify `git rev-parse HEAD`, and read the appropriate episode's inputs. With a ZIP, verify its manifest, full source revision and expected file hashes when available. Do not run untrusted archived code; review it first. A filename or tag alone is not proof of identity.

## Local reference lab

From a clean source revision at the repo root:

```sh
npm run preview
```

Open http://127.0.0.1:4173/web/ in a browser with WebGL. Use `?view=room|cinematic|front|three-quarter|profile|back|avatar|key|door` (choose one view name, not the literal pipe expression). The apartment source is `web/world/apartment.mjs`; reserved expansion views are `neighborhood` and `neighborhood-cinematic`, backed by `web/world/neighborhood.mjs`. Reserved supporting character views are `mina` and `farhad`; see [the world and camera map](web/world/README.md). Reserved references do not activate canon. The avatar is the same code-defined character, not independently generated artwork. Append `&capture=1` for a clean reference crop, and optionally `&pose=idle|wave|walk|think|point` or `&expression=neutral|happy|curious|concerned` (select one value). The image export is a reference-only PNG, never a video. Inspect the coded character and apartment, framing views and avatar mode. This is a read-only visual reference inspection, not episode rendering or audience participation. Confirm the face/profile/back views, silhouette, relative scale, defined colors, wardrobe, props, geography, lights and camera orientation. Local browser screenshots can evidence the 3D scene but are not an accepted video.

Validate the current reference's initial data without writing it:

```sh
node src/engine-cli.mjs validate
npm test
```

The first episode starts before any audience vote; later live episodes must be prepared by the authorized updater role using actual aggregate evidence.

## Give Google only the necessary files

Use the stable [Google brief](RENDER_PROMPT.md) and supply the episode number, immutable source revision and exact input/state hashes. The static identity, named voice slots, narrator direction, source scene, lights/cameras, typography and stable prompt do not change between episodes; only the canonical episode input folder and any documented world progression change.

If the Google interface can import the repository, use the exact revision and verify the imported source. A chat snapshot is not a live synchronization service or proof of media generation. If direct Git import does not work, supply the verified public source ZIP through a supported upload route or selected public-safe source/reference files (including identity, code-derived views, camera mapping, storyboard and narration text). Do not ask the provider to read private repositories, session details, raw comments, private files or credentials. Verify the input and output manually.

Google must produce the final Reel from HTML/code-based frame-by-frame animation, not an independent still-image montage; image generation is allowed as approved auxiliary work only. If Google cannot interpret the code, inspect its visual references or generate the expected media, stop and report what is missing. Do not silently substitute the superseded raster prototype, an unrelated model, a local MP4, or a different service. Live video, voice, export formats, upload limits and cost must be validated in the owner's actual Google interface.

## Expected Google media handoff

Request a real 9:16 vertical video rendered from HTML/code-based frame-animation with continuous character/action staging, actual Persian character dialogue/narration in designated permanent speaker voices (a separate consistent narrator only when designated), synchronized appropriate sound, original/authorized music where appropriate, readable Persian subtitles, matching cover and exact approved caption. Where supported, target 1080 × 1920, 30 fps, H.264 MP4 with appropriate audio. The requested duration is typically 20–35 seconds; the output length may require a deliberate multi-shot plan in the actual provider.

Inspect actual Google-produced playback, camera continuity, character design, each audible active speaker/assigned narrator mapped consistently, synchronized sound/music rights, RTL glyphs, plot consequence, crop, choice/cutoff and disclosure before explicit owner permission. Keep unassigned provider voice mappings marked unassigned until actual approved evidence exists. If any expected deliverable is absent, mark it pending. The project makes no claim that Google has generated or delivered the episode until the actual output is available. No agent may publish without separate explicit owner permission. The default route is manual owner publication.

## Historical artifacts

Commit `2cb66caa8ddc6f7c97acf9f02c496b642af0ac26` contains an earlier raster/Foley prototype. It is not the canonical visual reference for any new episode, and its old frames/audio/renderer must not be used by Google. Do not delete history or mistake historical artifacts for current acceptance evidence.

## Release contract v2

From a clean checkout of the exact reviewed revision, with Node 22+ and Python 3.12:

```sh
REV=$(git rev-parse HEAD)
npm run validate && npm test &&
python3 scripts/pack.py --source-commit "$REV" --episode 0001 --output ../source.zip
```

Record the printed ZIP SHA-256 separately. Compare the received archive to this digest before extracting. Verify the sourceCommit against the supplied full SHA. Use a fresh directory, preserve relative paths and inspect source before executing. Run the following in the extracted root after review:

```sh
python3 - <<'PY'
from pathlib import Path
import hashlib, json
manifest = json.loads(Path("PORTABLE_MANIFEST.json").read_bytes())
assert manifest["schemaVersion"] == 2 and manifest["mode"] == "immutable-checkout"
assert manifest["production"] == json.loads(Path("episodes/0001/production.json").read_bytes())
assert {p.as_posix() for p in Path(".").rglob("*") if p.is_file()} == set(manifest["files"]) | {"PORTABLE_MANIFEST.json"}
for path, item in manifest["files"].items():
    data = Path(path).read_bytes()
    assert len(data) == item["bytes"] and hashlib.sha256(data).hexdigest() == item["sha256"], path
print(manifest["sourceCommit"])
PY
npm run validate && npm test && node scripts/validate-production.mjs
```

The external PORTABLE_MANIFEST.json lists every file, byte count, SHA-256 and role. Its production record mirrors episodes/0001/production.json. The two hashes inside that record use the engine's canonical JSON digest, distinct from raw file digests. The ZIP excludes itself. Never send a local-preview archive. Production validation currently admits only the initial episode. Future episodes require validated replay of prior state and new approved active IDs before enabling export.

## Optional custom archive handoff

Give Google the immutable repository tree URL ending in /tree/FULL_SHA or the above ZIP. Fill RENDER_PROMPT.md with 0001, FULL_SHA, production.stateHash, production.inputHash and episodes/0001/. Include episodes/0001/GOOGLE_PROMPT.md verbatim. Require explicit confirmation of access to the code, fonts, licenses, references and all indexed inputs before production. Stop if the ZIP fallback also fails. No private inputs are required. Owner approval of the audition and a confirmed posting date remain separate gates.

After independently matching the archive SHA-256 to the release receipt, run
`python3 scripts/handoff.py ../source.zip "$REV" > ../google-brief.txt`.
Give Google the resulting text with the verified ZIP. The helper substitutes the five fields in the stable prompt, appends the episode prompt and checks the archive inventory, hashes, episode and revision. Internal checksums alone cannot authenticate a downloaded archive.
