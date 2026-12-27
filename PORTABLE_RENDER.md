# Reproduce an episode from an immutable source revision

This contract is intended for a separate, read-only rendering agent. Do not rely on an unpinned `main` URL or copy private account data to the renderer.

## Inputs

1. A verified full Git commit SHA and exact episode directory, or the portable source ZIP for that same immutable revision.
2. The approved visual references; original or demonstrably licensed fonts/audio/assets and notices bundled within the source.
3. Episode inputs and storyboard, Persian caption and narration script, cover specification, and any supplied verification manifest.

Use the current repository schema and renderer; the existence of a conceptual masterplan does not prove a given provider can execute it.

## Local environment

The v0 engineering route is dependency-free Node.js ES modules for state and a Python renderer using Pillow with RAQM for correct Persian shaping, FFmpeg and ffprobe. Use the exact version constraints, font files, dependency and environment instructions supplied with the source. No Instagram login or paid-provider key is required. If a necessary local dependency is missing, report that prerequisite rather than silently switching providers.

Validate and render from a clean checkout/extracted portable source. Set `EPISODE` and `OUTPUT` to an approved episode and a separate output directory:

```sh
EPISODE=0001
OUTPUT=./out/episode-0001
node src/engine-cli.mjs validate
node --test tests/engine.test.mjs
python3 -m unittest discover -s tests -p test_render.py -v
python3 src/render/render.py --episode "episodes/$EPISODE" --output "$OUTPUT"
```

Add the renderer's `--previews-only` switch for keyframe/cover review without a video. A preview is not a completed Reel. The first-episode prototype's audio is original room foley and has no spoken narration; its visuals use cinematic motion over original stylized reference illustrations rather than full-body animation. The initial caption and choice panel are drafts pending the owner's precise voting cutoff.

The test and render commands are independent. Rendering must not apply a new state transition or modify canonical state. Only the updater is authorized to validate/apply a next-episode change. For the first episode, verify that it is the initial episode with no preceding audience vote.

Inspect actual files and playback. A video generation model's verbal confirmation is not enough. For media metadata, if FFmpeg is installed:

```sh
ffprobe -v error -show_format -show_streams -of json   "$OUTPUT/episode-$EPISODE.mp4"
```

Verify format and duration, actual frame dimensions and frame rate, audio presence/format, and whether spoken narration really exists. Inspect cover and representative frames, all Persian text, choice timing, continuity and any fixture labels.

## Immutable checkout vs ZIP

For a public Git revision, fetch the exact resolved commit, check out detached, verify `git rev-parse HEAD` against the supplied SHA, and read the appropriate episode's inputs and manifest. For an archive, extract it into a fresh directory, verify the supplied SHA and the recorded hashes of files, and use only that bundle's episode. Never execute arbitrary untrusted archive contents without reviewing source first. A branch name, ZIP filename or tag alone does not establish immutable identity.

If an exact revision or input hash does not match, stop. The source commit and input/state hashes must distinguish the episode inputs from subsequent repository changes. A full Git commit hash may be provided by the release handoff/manifest; do not write a fictitious self-referential commit SHA into source.

The portable source archive should contain all required approved project code, assets, font/third-party notices, prompts, validation/renderer instructions and versioned inputs, ideally under 100 MB. Exclude local secret files, private records, session material, dependency caches and generated video. Create it from a clean Git checkout: `npm run pack -- --episode 0001 --output ../nafar-sefr-portable.zip`. It includes an exact commit and per-file SHA-256 manifest. Alternatively, download the source ZIP of the exact GitHub commit; verify the revision before building. Source ZIP and rendered MP4 are separate artifacts.

## Return package

- `episode-0001.mp4` (or corresponding episode number)
- `episode-0001-cover.jpg`
- `caption.fa.txt`, exact UTF-8 Persian caption
- `render-result.json` with observed metadata, source/input provenance and known limitations
- Preview keyframes when produced

Return these files directly to the owner. No social account access or upload. If the renderer cannot execute, provide an explicitly marked storyboard or preview only, and state that no MP4 was generated.
