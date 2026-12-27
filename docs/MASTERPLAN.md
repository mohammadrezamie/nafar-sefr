# Nafar Sefr — product and production masterplan

**Version:** 0.4 — expandable code-defined 3D references, persistent fictional voice slots and owner-driven Google HTML/code-frame production. This supersedes the earlier local raster/Foley rendering route. A specification is not a claim of implementation or provider access.

## 1. Product decision

Nafar Sefr tells the evolving life of a fictional, curious, warm-hearted and occasionally clumsy Iranian young adult called Sefr. His world starts in a small apartment with almost nothing. Viewers choose what he does, then see the consequence in the next short episode. Fictional friends, work, travel, objects and challenges enter the story naturally. A city and civic life may grow around him later; the protagonist, not city-building, remains the emotional center.

The audience promise is simple: viewers help decide tomorrow. The language and cultural context are Iranian Persian; locations and people are fictional. The show has no claim to real residence, human identity, employment or real-world political participation.

The concept was selected over a repair workshop, a perpetual travel narrative, a town-light exploration and a memory museum for its combination of recurring characters, observable consequences, production flexibility, differentiated premise and natural sponsorship opportunities. This is an editorial judgment, not a growth or revenue forecast.

Related examples, not templates to copy:

- [Instagram's real-time collaborative microdrama](https://about.fb.com/news/2026/12/instagram-launches-a-real-time-microdrama-celebrating-the-connections-behind-creative-collaboration/)
- [Twitch Plays Pokémon](https://blog.twitch.tv/en/2014/03/01/tpp-victory-the-thundershock-heard-around-the-world-3128a5b1cdf5/)
- [The Last Vote](https://thelastvote.app/)
- [Shadow Peak](https://www.trail3films.com/shadowpeakseries)
- [Followville](https://followville.online/) and [Sixth Sunset City](https://sixthsunset.com/)

## 2. Audience interaction

Use verified aggregate follower count as the world's active fictional population and a bounded likes-to-energy scale; decisions come from the voting method declared in each episode. Shares, saves and reposts are optional analytical metrics, not invented or individually tracked rewards. Each count is a real snapshot or null; no fake audience statistics. See [RULES.md](RULES.md) for precise policy.

The first episode introduces the empty apartment, key and box. Its closing choice asks whether Sefr should put his room in order or go out to discover the neighborhood. No previous audience vote exists for the initial episode. The approved default is to put the room in order if no valid votes are received or the choice ties. The next episode must visibly reflect the resulting action.

## 3. Stage-zero product

The first acceptance gate is an actual HTML/JavaScript 3D reference lab: original protagonist Sefr with a clean complete identity, one stable apartment, key and box, camera presets, reproducible avatar inspection, permanent distinct character/narrator voice designs and Persian-facing controls. Supporting Mina/Farhad and a small expandable neighborhood are planned references, not events already reached. It must open and remain inspectable from a clean source revision.

Fixed character specification: `brand/character/IDENTITY.md` and `brand/character/identity.json`. The geometry, colors, pose/expression controls and proportions are authored in `web/character/zero.mjs`; reserved Mina/Farhad exist in `web/character/supporting.mjs`, and the persistent world is defined in `web/world/apartment.mjs` with expandable reserved neighborhood in `web/world/neighborhood.mjs`. Canonical fixed-vs-changing discovery begins at `brand/reference-index.json`. The browser entry is `web/index.html`. Use the 3D source and code-derived views as the sole visual reference, not a scraped illustration or newly generated photo.

Stage zero does not require the coding agent to make or edit episode videos. Google AI, operated by the owner initially, is the sole intended HTML/code-based frame-by-frame animation and actual dialogue, narrator, sound effects, original/authorized music and media generator. Original image generation may be a supporting art process only; raster outputs must not redefine canonical identity or replace the coded animation approach. No publishing without explicit owner permission. A historical technical preview with raster stills and Foley at commit `2cb66caa8ddc6f7c97acf9f02c496b642af0ac26` is superseded and excluded from active visual reference inputs.

## 4. Owner-driven production loop

1. The owner establishes and maintains an independent public Creator profile, reviews the code-derived character/avatar and approved Persian bio. Account access and settings must be confirmed, not assumed.
2. The coding agent prepares the exact initial episode or validated next state and source references; it does not produce final footage, voice, or MP4.
3. The owner gives the stable [Google brief](../RENDER_PROMPT.md), exact immutable public revision or verified source ZIP, and current episode reference directory to their Google AI interface. Google is the intended media generator, not the state authority.
4. The owner inspects the actual resulting movie, distinct character voices and consistent narrator, audio/music rights and timing, cover, captions, voting method, choices, default, cutoff and AI disclosure, then grants explicit permission for publication. Default route: owner publishes manually.
5. The feedback analyst (Dot) reads authorized actual Insights and public votes for that episode. It deduplicates privately when voter identity is needed and supplies sanitized aggregate evidence with an English update prompt.
6. The coding agent validates the previous state and exact decision, updates the next episode inputs and any canonical world progression, tests and provides a new immutable reference revision.
7. Repeat. Google ability, duration, export format, voice quality and identity continuity must be observed; a daily cadence never justifies publication of incomplete output or fabricated feedback.

No scheduled API poller, automated Instagram publisher, public audience app, mandatory Gemini Task or new paid provider is in stage zero.

## 5. Architecture and production design

Separate fixed and changing inputs:

| Stable reference pack | Per-episode input |
| --- | --- |
| Identity specification, coded geometry, face/hair/outfit, stable measures | Validated world state and previous episode |
| Code-defined interior geography, props, scene camera/location mapping | Real aggregate metrics and cutoff |
| Original licensed source, font files, colors, visual grammar | Decision outcome, new event and next options |
| Permanent distinct fictional voice slots, stable narrator direction, editorial rules, fixed Google brief | Speaker-labeled storyboard/action/camera instructions, Persian dialogue/narration, subtitles and caption |
| Engine, schema, privacy rules | Content hashes, immutable source revision |

The deterministic state engine owns canon, replay protection, population and votes. The coding agent performs only canonical transitions and reference preparation. The owner-operated Google workflow consumes these immutable inputs and generates actual code-based per-frame footage, distinct original Persian character speech, stable narrator, synchronized sound effects and appropriate original/authorized music without changing canon. The owner's actual Google interface must prove it can consume the references and generate usable output. Direct Git URL does not imply live repository sync or provider execution. Use verified ZIP or supported selected public-safe references when needed.

Reference lab views: `room`, `cinematic`, `front`, `three-quarter`, `profile`, `back`, `avatar`, `key`, `door`. Reserved expansion views: `neighborhood`, `neighborhood-cinematic`; supporting-character views are `mina` and `farhad` in the actual world camera map. Previewing a reserved model/location has no canonical effect. A view is an inspectable camera preset, not a shot recording or generated Reel. From the repository root use `npm run preview` (loopback only) and `/web/?view=VIEW`. See [the exact camera and view contract](../web/world/README.md). The scene code and identity record define model measures, relative geometry and pose/expression choices. Verify against actual source; if a camera/prop is missing, identify that gap rather than hallucinating an output.

Visual, sound and language policy:

- Maintain the original stylized code-defined character, warmth of fictional Iranian everyday interiors, consistent environment and real action in Google-produced footage. No real-person likeness, photorealistic redesign by accident or old raster art as reference.
- Brand palette: deep petroleum `#092C35`, warm gold `#F0AB58`, cream `#F4E6D0`, muted teal `#429C99`, charcoal `#172226`. Character material values and world code are authoritative; do not arbitrarily recolor identity or filter every location.
- Persian RTL typography: bundled original-license-preserving Noto Sans Arabic font files; [Vazirmatn](https://github.com/rastikerdar/vazirmatn) is an optional OFL alternative. Check glyphs, joiners, digits, fallback and redistribution terms.
- Google-output target: 9:16 vertical 1080 × 1920, preferably 30 fps, H.264 MP4 and compatible audio, typically 20–35 seconds where supported. Cover should survive portrait/grid crop. Desired output is not a guarantee of available duration or format.
- Consult `brand/voice/VOICE_BIBLE.md` and `brand/voice/voices.json` for one distinct permanent voice per fictional character, plus a separate recurring narrator. Voice direction records are not assigned or verified Google voice IDs. Spoken Persian dialogue/narration must actually be present and checked for natural speech and speaker continuity. Keep appropriate audio levels, timing, sound effects and original/authorized music aligned with story action. Do not impersonate a real voice, claim a script is spoken if audio is missing or use protected music. The owner may need a supported multi-shot route within the actual Google interface; no silent service substitution or local video fallback.
- Each Reel opens with an event or question, establishes the true prior outcome (not for episode one), shows a new visible event, then closes with a genuine next choice.
- Keep generated MP4s, raw logs, credentials and bulky temporary exports outside Git. Store reproducible coded reference and production inputs. If Google cannot execute or understand sources, use approved code-derived reference views plus text/ZIP, or stop and disclose the limitation.

See [EDITORIAL.md](EDITORIAL.md), [reference handoff](../PORTABLE_RENDER.md) and [vertical video skill](../skills/vertical-video/SKILL.md).

## 6. Fourteen-day pilot

These are possible narrative beats, not a locked schedule. Actual choices decide the next event.

| Day | Beat | Possible fork |
| --- | --- | --- |
| 1 | Empty apartment and key | Tidy the room / discover the neighborhood |
| 2 | Consequence of choice one | Find an essential object / meet a neighbor |
| 3 | First work day | Workshop / bookshop |
| 4 | Small fictional resource trade-off | Save / buy a useful tool |
| 5 | Surprise outside | Help someone / investigate a clue |
| 6 | New fictional friend | Trust / be patient |
| 7 | Visual recap | Next weekly goal |
| 8 | Home or work | Restore / learn |
| 9 | Make something | Repair / build |
| 10 | A simple Iranian gathering | Hospitality / game |
| 11 | A clue emerges | Open / follow |
| 12 | Small genuine setback | Cautious / creative remedy |
| 13 | A larger decision | Two explicitly offered outcomes |
| 14 | Pilot finale and recap | Next-season direction |

The pilot should work with zero to ten followers. At days 7 and 14, assess non-follower reach, average watch time relative to length, valid votes per 1,000 reach, saves/share rate when available, follower conversion if attributable, and production time/cost. Do not treat unavailable metrics as zero or promise a follower target. Adjust hooks and pacing, never retroactively alter a declared vote rule.

## 7. Revenue and trust

After a genuine pilot and sufficient evidence of a sustainable workflow, prepare a media kit based on actual aggregate Insights and consider integrated sponsorship (e.g. bookstore, cafe, homeware). A sponsor cannot buy votes or rewrite canonical outcomes. Disclose paid placements clearly in Persian and use the platform's partnership label when applicable. Do not promise platform monetization eligibility or income. Sensitive sponsor categories require independent policy/legal assessment before acceptance.

## 8. Acceptance gates

**Stage zero — reference ready:**

- English technical content; natural Persian audience content. No dependency on other brands, sites or repos.
- Original, inspectable, complete fictional Sefr character coded in 3D and identity record matching actual geometry, colors, stable wardrobe, silhouette, scale, poses and expressions. Support models and the reserved neighborhood remain explicitly inactive until progression.
- Persistent code-defined apartment with key and box and inspectable reference views for character, room, objects and avatar. Test actual browser startup, mobile UI and camera controls; inspect real source-derived screenshots.
- Strict aggregate input schema and synthetic duplicate/late/invalid/tie/no-vote/missing metrics/falling population/replay engine tests. No fabricated live inputs.
- Fixed reference and changing episode files, stable Google-only code/frame prompt, permanent distinct character and narrator voices (provider mapping status explicit), exact immutable source/input/state hashes, clean ZIP and source/asset/license verification. No unsupported voice-ID or audio claim.
- No secrets or raw comments in Git; least permissions; safe CI only when configured and verified. Previous raster/Foley material excluded from active canon.

**Episode delivery — separate owner-controlled gate:** the owner supplies the exact current reference to Google, receives real HTML/code-based frame animation and original Persian voices/audio, and reviews actual motion, identity, scene geography, distinct voice continuity, narrator stability, sound/music rights and synchronization, subtitles, cover crop, choice/cutoff and AI disclosure. No synthetic tests or developer previews published. No source-only claim of completed media. No publishing without explicit owner permission.

Every gate is pending until demonstrated. No claim of activated account configuration, Google capability, published episode or future financial outcome is made by this specification alone.
