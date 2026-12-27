# Nafar Sefr

<p align="center"><img src="brand/character/zero-avatar.png" width="180" alt="Sefr, a fictional animated character"></p>

**One person. One life. Thousands of choices.**

Nafar Sefr is an independent, Persian-language interactive microdrama. Sefr, an entirely fictional young Iranian adult, starts with a small apartment, a key, and a box. Viewers decide which step he takes next. A winning decision changes the canonical story, not just its caption.

Instagram is the audience's only interaction surface. This public repository is the production source of truth: the story rules, fictional world, reproducible rendering inputs, privacy-preserving aggregate outcomes, and agent handoff instructions. It is not a game website or an API for audience accounts.

## Version zero

The first production milestone is a standalone, locally reproducible vertical episode. The intended manual loop is:

```text
Owner publishes the Reel on Instagram
  -> feedback analyst summarizes actual Insights and valid votes
  -> coding agent updates and tests canonical state and the next episode
  -> immutable public revision or portable source bundle
  -> read-only video agent renders the next Reel + cover + caption
  -> owner reviews and publishes manually
```

No Instagram credentials, scheduled tasks, paid provider, public deployment, or automatic publishing are needed for v0. Synthetic QA data is never evidence of audience activity. Episode one starts before any previous audience vote.

## Local quick start

From the repository root, with Node.js, Python 3, Pillow with RAQM support, and locally installed FFmpeg/ffprobe:

```sh
node src/engine-cli.mjs validate
node --test tests/engine.test.mjs
python3 -m unittest discover -s tests -p test_render.py -v
python3 src/render/render.py --episode episodes/0001 --output out/episode-0001
```

Install the local Python requirement with `python3 -m pip install -r requirements.txt`; verify Pillow RAQM and FFmpeg are available. For a fresh verified Git checkout, create a source-only ZIP with `npm run pack -- --episode 0001 --output ../nafar-sefr-portable.zip`.

See [the state engine](docs/ENGINE.md) for a safe synthetic transition example, and [the portable render guide](PORTABLE_RENDER.md) for independent read-only rendering. These commands do not connect to Instagram or publish anything. Python dependencies are local prerequisites; the version tested locally was Pillow 13.0.0, Node 24, Python 3.12 and FFmpeg 7.1.6. The initial renderer produces a cinematic prototype from original still artwork with motion staging, live RTL typography and original procedural room sound effects. The 28-second local prototype has actual camera/particle/interface motion over still illustrations, Persian text, and original room foley, but no spoken narration or full-body character animation. No live audience feedback has been collected. Before manual launch, the owner must establish the exact public voting cutoff and approve the rendered media/caption.

## Visual prototype

| Apartment | Key detail | Doorway |
| :---: | :---: | :---: |
| <img src="brand/world/apartment-wide.jpg" width="175" alt="Fictional apartment"> | <img src="brand/world/key-detail.jpg" width="175" alt="The key"> | <img src="brand/world/doorway.jpg" width="175" alt="Fictional character and doorway"> |

All artwork is original stylized reference art; these are scene references rather than released frames. See the [asset manifest](brand/ASSET_MANIFEST.md) and [actual rendered frames and test evidence](docs/V0_EVIDENCE.md).

## Audience mechanics

- **Follows:** the verified aggregate follower count determines the active fictional population. Seeded fictional citizen slots are not linked to identified people.
- **Likes:** a bounded story-energy level, with a viable baseline for a new page.
- **Votes:** one valid vote per person under the published episode rule. The winner changes the next scene. Tie and no-vote defaults are public before voting opens.
- **Other Insights:** use only available, verified aggregate values; unavailable data is not zero.

No real-money rewards, mandatory follow, bought engagement, repeated-comment tricks, or invented statistics.

## Start here

| Document | Purpose |
| --- | --- |
| [Masterplan](docs/MASTERPLAN.md) | Product, design, architecture and acceptance criteria |
| [Interaction rules](docs/RULES.md) | Vote resolution, metrics and world progression |
| [Editorial guide](docs/EDITORIAL.md) | Character, Persian copy and episode grammar |
| [State engine](docs/ENGINE.md) | State schema, validation and reviewable transitions |
| [Privacy and security](docs/PRIVACY.md) | Public data boundaries, safe handling and disclosure |
| [Provider evaluation](docs/PROVIDERS.md) | Local renderer and optional future integrations |
| [Launch checklist](docs/LAUNCH_CHECKLIST.md) | Manual quality and release gates |
| [Agent instructions](AGENTS.md) | Contributor and agent operating boundaries |
| [Update prompt](UPDATE_PROMPT_TEMPLATE.md) | Daily feedback analyst-to-coding-agent template |
| [Renderer prompt](RENDER_PROMPT.md) | Exact read-only video agent handoff |
| [Portable render](PORTABLE_RENDER.md) | Use an immutable source revision or portable bundle |

## Language and identity

Technical documentation and source names are English. Every audience-visible title, subtitle, call to action, caption, and interface label must be natural Persian, with correct RTL layout and Persian digits as appropriate. The fictional character and visual identity must remain consistent.

## Repository layout

- `src/`: deterministic state engine, aggregate ingestion helper and local renderer.
- `state/`: versioned schema and canonical initial state.
- `episodes/`: stage-ready, episode-specific fiction and rendering inputs.
- `brand/`: original visual references, provenance and bundled fonts with license notices.
- `tests/`: local engine and renderer tests, with synthetic-only fixtures.
- `docs/` and `skills/`: operating guide, role boundaries and portable task instructions.

## Contributing

Contributions to the engine, accessibility, rendering and documentation are welcome. Read [AGENTS.md](AGENTS.md) before proposing changes. Do not send audience PII, tokens, private messages, or unlicensed material to this repository. A code contribution does not confer authority to change the official storyline, access social accounts, or publish.

The code is available under the [MIT License](LICENSE). Visual identity, story media, and trademarks are not granted an open-source brand license; see [asset rights](docs/ASSET_RIGHTS.md). Third-party fonts and other assets retain their own licenses.
