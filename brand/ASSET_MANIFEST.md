# Canonical asset manifest

All current canonical visuals are authored geometry, not generated raster images or imported human models.

| Asset | Purpose | License |
|---|---|---|
| `web/character/zero.mjs` | Deterministic 3D character with rig, pose and expressions | Project code MIT |
| `brand/character/identity.json` | Single source of model identity and physical appearance | Project code/config MIT; brand and identity rights reserved |
| `brand/character/IDENTITY.md` | Character bible and continuity | Project documentation |
| `web/character/supporting.mjs` | Mina and Farhad, future-only independent character meshes | Project code MIT |
| `web/world/neighborhood.mjs` | Small expandable future-only neighborhood | Project code MIT |
| `brand/voice/voices.json` | Distinct permanent fictional voice slots, provider assignments pending | Project config MIT |
| `web/world/apartment.mjs` | Deterministic model of first fictional apartment and props | Project code MIT |
| `web/viewer.mjs`, `web/index.html`, `web/styles.css` | Local 3D reference lab and still export | Project code MIT |
| `web/vendor/three.*.min.js` | Pinned official Three.js 0.180.0 browser modules | MIT; see `web/vendor/THREE-LICENSE.txt` |
| `brand/fonts/NotoSansArabic-*.ttf` | Bundled Persian/Arabic typeface | OFL; see `brand/fonts/Noto-LICENSE.txt` |
| `brand/fonts/Vazirmatn.woff2` | Persian variable Arabic subset | OFL 1.1, see `brand/fonts/Vazirmatn-LICENSE.txt` |

A screenshot can be exported from the viewer for Google or profile use. It must be derived from the exact code revision and match the canonical character geometry. Derivatives neither change the identity nor supply new story facts. The previous raster illustrations are not current canonical assets. The Google video workflow is owner-operated; no final video is produced by this repository.

The indexed derived stills under `brand/references/` have verified dimensions and SHA-256 in `brand/reference-index.json`. Future neighborhood/cast images are explicitly named planned and are not episode-one inputs. No generated video, recorded voice or music appears in the source.

Vazirmatn comes unchanged from [Fontsource Variable 6.0.1](https://registry.npmjs.org/@fontsource-variable%2fvazirmatn/6.0.1), member package/files/vazirmatn-arabic-wght-normal.woff2. The tarball SHA-512 in base64 matched yI7AT/UJGlUDlhFdAF5Snr01NUAMDP5ku9+ziht2K4sfS6UyOKVpaEpMoDRbqdrseJkdqph5vvx+DRrL0zKp4g==. Only the font and upstream LICENSE were extracted, without package scripts. Compare the included notice to the [official OFL text](https://openfontlicense.org/open-font-license-official-text/). Font files and role hashes are indexed in fonts/styles.json. Use title settings for cover and dialogue settings for choice labels. Noto Sans Arabic remains the local fallback.
