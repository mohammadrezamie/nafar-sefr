# Nafar Sefr | Person Zero

## Google · start here

**[Open GOOGLE.md](GOOGLE.md)** for the current episode. [Download main as ZIP](https://github.com/mohammadrezamie/nafar-sefr/archive/refs/heads/main.zip) or import [main](https://github.com/mohammadrezamie/nafar-sefr/tree/main). Either route supplies the same instructions. No manual placeholder editing or custom build is required.

> Read GOOGLE.md from this snapshot. Verify GOOGLE_INPUTS.json. Produce the current episode as a downloadable code-driven 3D Reel with the approved Iranian Persian voice, synchronized mouth animation, original score, effects, Persian subtitles, matching cover and exact caption. Report unsupported steps. Do not publish.

[Input inventory](GOOGLE_INPUTS.json) · [Episode plan](episodes/0001/production.json) · [Visual checks](docs/V0_EVIDENCE.md) · [Next episode workflow](UPDATE_PROMPT_TEMPLATE.md)

The owner chooses the first voice audition and reviews actual output. Repository import, ZIP reading, code execution and audio/video export depend on the selected Google interface. A model that can only read text cannot complete this workflow.

<p align="center"><img src="brand/references/zero-avatar.png" width="180" alt="Code-defined Sefr character"></p>

**An original Persian interactive microdrama with a code-defined 3D world.**

Nafar Sefr follows Sefr, a fictional young Iranian adult beginning a new life in a modest apartment. Each episode presents a genuine choice, and the next episode shows its consequence. The audience helps shape the story on Instagram; this repository is the production reference, not a public game or Instagram integration.

## Stage zero — the canonical reference, not a Reel

The visual source of truth is an original, inspectable HTML/JavaScript 3D scene and persistent code-defined characters. Sefr is the initial protagonist; his identity defines appearance, geometry, scale, palette, poses and expressions. The world code defines the small apartment, props and camera views. A compact, expandable neighborhood and supporting characters Mina and Farhad are explicitly **planned references only**, not introduced story events. The same coded identity drives avatar and scene references, and a stable voice-design record assigns distinct permanent fictional voices to each character and a separate narrator. These voice slots are production identities, not validated Google voice IDs.

A developer can inspect the scene from a clean checkout. The final Reel is made through the owner's chosen Google AI interface as an HTML/code-based, frame-by-frame animation using the 3D geometry, with synchronized original voice, narrator, sound effects and appropriate original/authorized music. Original image generation may be an auxiliary art workflow only; it cannot replace the coded identity or become the authoritative video route. The repository does not render a local Reel or claim that a Google-generated video/audio output exists.

## Stage-zero source review

[Verification and open gates](docs/V0_EVIDENCE.md) · [Production manifest](episodes/0001/production.json) · [Immutable Google handoff](PORTABLE_RENDER.md)

The lab uses sefr-performance-v2 under the unchanged zero-3d-v1 identity. Open `/web/?view=face&viseme=sequence&frame=25` for silent mouth checks or `/web/?view=front&pose=hold&frame=30&detail=grip` for the isolated key study. Select the cinematic camera and enable the camera checkbox to scrub the opening move. These controls do not advance story state.

![Nine silent articulation samples](brand/references/zero-visemes.png)

## Inspect the 3D reference

From the repository root, serve the public source locally (no account access or paid provider required):

```sh
npm run preview
```

Open [the reference lab](web/index.html) through http://127.0.0.1:4173/web/. HTTP is required for JavaScript module loading; opening the HTML directly via `file:` is not the supported route. The lab is for inspecting the character and scene, not casting votes or publishing videos. The included serve command binds only to loopback; it is not a public deployment. Camera views can be requested directly with `?view=room`, `cinematic`, `front`, `three-quarter`, `profile`, `back`, `avatar`, `key` or `door`. The persistent apartment source is `web/world/apartment.mjs`. Planned expansion views use `?view=neighborhood` or `neighborhood-cinematic`; reserved character views are `?view=mina` and `?view=farhad`; the planned geometry lives in `web/world/neighborhood.mjs`. Supporting character models live in `web/character/supporting.mjs`; see [the world and camera reference](web/world/README.md) for all actual view identifiers. Previewing a reserved character/location does not advance canonical story state.

The data-only engine is independent:

```sh
node src/engine-cli.mjs validate
npm test
```

No command here creates or uploads a Reel.

## Code-derived visual references

| Current episode-one apartment | Reserved neighborhood reference (not yet canon) |
| --- | --- |
| ![Apartment geometry](brand/references/apartment-wide.png) | ![Planned neighborhood geometry](brand/references/planned-neighborhood-wide.png) |

[Character turnaround](brand/references/zero-turnaround.jpg) · [Planned cast](brand/references/planned-cast.png) · [Reference lab](brand/references/reference-lab.png) · [Mobile reference](brand/references/reference-mobile.png). All stills derive from authored geometry; no Reel, narration, or soundtrack has been created.

## Production loop

```text
Owner publishes Google-generated Reel manually on Instagram
  -> Dot summarizes authorized real aggregate Insights/votes
  -> coding agent validates the previous state and updates the next episode
  -> exact public commit or verified portable source ZIP
  -> owner provides stable brief + current episode inputs to Google AI
  -> Google creates the HTML/code-based frame animation, Persian dialogue/narration, sound/music and episode media
  -> owner reviews actual rendered media and voice continuity; publishing requires explicit owner permission
```

The first episode is an initial episode: there is no previous vote. Missing data is not zero. No synthetic fixture can be treated as evidence of engagement.

## Start here

**Development agents:** start with the [complete owner development mandate](docs/DEVELOPMENT_MANDATE.md), including the facial rig, Persian lip-sync, typography, multi-agent execution and complete Google handoff. Requirements in that document are not claims of completed implementation.

| Reference | Purpose |
| --- | --- |
| [Character identity](brand/character/IDENTITY.md) | Fixed character design and identity |
| [Character identity record](brand/character/identity.json) | Machine-readable character canon |
| [Character model](web/character/zero.mjs) | Original, reproducible Sefr geometry |
| [Supporting models](web/character/supporting.mjs) | Planned Mina/Farhad reference geometry; not episode-one cast |
| [Voice bible](brand/voice/VOICE_BIBLE.md) | Permanent speaker and narrator direction; actual audio not yet verified |
| [Voice slots](brand/voice/voices.json) | Machine-readable stable speech design and provider mapping status |
| [Expandable neighborhood](web/world/neighborhood.mjs) | Reserved block geometry, not an accepted story transition |
| [Reference index](brand/reference-index.json) | Fixed vs. per-episode data and exact file discovery |
| [Frame-by-frame method](skills/frame-by-frame-html/SKILL.md) | Deterministic HTML/code animation guidance for Google |
| [Voice continuity](skills/voice-continuity/SKILL.md) | Speaker identity and audio continuity verification |
| [Skill catalog](docs/SKILL_CATALOG.md) | Curated project-local skills and technical references |
| [Growth playbook](docs/GROWTH_PLAYBOOK.md) | Honest, measured Instagram audience development |
| [Masterplan](docs/MASTERPLAN.md) | Scope, architecture and stage-zero acceptance |
| [Interaction rules](docs/RULES.md) | Deterministic audience mechanics |
| [Editorial guide](docs/EDITORIAL.md) | Story, voice, typography and visual continuity |
| [State engine](docs/ENGINE.md) | Schema, fixtures and validated transitions |
| [Privacy](docs/PRIVACY.md) | Public-data boundaries and least access |
| [Provider evaluation](docs/PROVIDERS.md) | Google video-generation role and limitations |
| [Launch checklist](docs/LAUNCH_CHECKLIST.md) | Reference and publication acceptance gates |
| [Reference handoff](PORTABLE_RENDER.md) | Immutable revision, ZIP and Google inputs |
| [Episode 0001 Google brief](episodes/0001/GOOGLE_PROMPT.md) | Specific first-episode input, speaker, choice and output contract |
| [Stable Google brief](RENDER_PROMPT.md) | Reusable prompt; only the episode data changes |
| [Daily coding-agent prompt](UPDATE_PROMPT_TEMPLATE.md) | Aggregate feedback to next canonical state |
| [Evidence](docs/V0_EVIDENCE.md) | Verification status and historical prototype boundary |

## Canonical repository layout

- `web/`: code-defined characters, apartment, planned neighborhood, and 3D visual reference lab; not an audience app.
- `brand/`: reference index, character and voice identity records, approved visual design references, licenses and Persian fonts.
- `state/`: initial world state and schema.
- `episodes/`: changing episode inputs, scene instructions, Persian narration, cover specification and caption.
- `src/`: deterministic state engine and aggregate ingestion helper.
- `tests/`: synthetic engine and project checks, never real interactions.
- `docs/` and `skills/`: technical documentation and production handoff rules.

## Language, safety and ownership

Technical documentation, identifiers and commit descriptions are English. Every audience-visible line, label, narration and caption is natural Iranian Persian. Code-based character identity must be maintained; no unauthorized real-person likeness, protected music, bought engagement, fabricated audience metrics, hidden credential, raw comment or personal identifier belongs in this project.

The historical raster/Foley technical preview at commit `2cb66caa8ddc6f7c97acf9f02c496b642af0ac26` is superseded. Do not feed its rendered frames, MP4, old avatar, still illustrations or old renderer to any video model as visual reference.

No Google media or Instagram publication may be performed by an agent without separate explicit owner permission. Read [AGENTS.md](AGENTS.md) before contributing. Project source uses the [MIT License](LICENSE); brand, identity and media are subject to the [asset rights boundary](docs/ASSET_RIGHTS.md). Third-party libraries and fonts retain their respective licenses.
