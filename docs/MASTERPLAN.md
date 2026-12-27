# Nafar Sefr — product and production masterplan

**Version:** 0.2 product baseline. This is a specification, not a claim that every feature, provider or release gate is implemented.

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

## 3. Manual v0 loop

1. The owner creates and maintains the independent public Creator profile; account details must be verified, not assumed.
2. The owner publishes an episode manually and announces one voting method, accepted choices, default and cutoff.
3. The feedback analyst reads only authorized actual Instagram Insights and public votes after the declared cutoff, deduplicates privately when voter identity is needed, and supplies sanitized aggregate evidence and an English update prompt.
4. The coding agent validates the previous state, incorporates the exact recorded decision, creates the next episode and tests it. It commits only approved project files.
5. A separate read-only renderer receives an exact immutable public revision or portable ZIP of that revision, with the episode specification, fixed brand references, licensed fonts, assets, prompts, and runtime instructions. No account session is needed.
6. The renderer returns a real vertical MP4, cover, exact Persian caption, evidence/manifest and any limitations. The owner inspects and approves the actual media, then publishes manually.
7. Repeat when ready. A daily cadence is a target, never a justification to publish a failed render or fabricated feedback.

There is no scheduled API poller, Instagram publisher, public app, required Gemini Task, or new paid provider in version zero.

## 4. Architecture

Separate stable and changing inputs:

| Stable reference pack | Per-episode input |
| --- | --- |
| Character appearance, clothing and world layout | Validated world state and previous episode |
| Brand colors, typography, visual grammar | Real aggregate metrics and cutoff |
| Editorial rules and Persian voice | Decision outcome, new event and next options |
| Original/licensed media and font files | Storyboard, narration, subtitles and caption |
| Engine and renderer source/version; prompts | Content hashes, immutable source revision |

The deterministic state engine owns canon, replay protection, population and votes. A renderer consumes validated immutable inputs and stages the story. A model may assist with editorial choices or rendering individual shots, never with vote adjudication or invented metrics.

Keep generated MP4s, raw logs, credentials and bulky temporary exports outside Git. Store reproducible inputs, source, small approved reference images, and provenance manifests. An exact commit/tag URL or self-contained portable bundle is the handoff contract. If a render provider cannot execute the project, a storyboard is an honest fallback but not successful MP4 creation.

## 5. Visual, sound and language design

- A consistent stylized fictional character, warm Iranian everyday interiors, cinematic lighting and real object motion.
- Brand palette: deep petroleum `#092C35`, warm gold `#F0AB58`, cream `#F4E6D0`, muted teal `#429C99`, charcoal `#172226`. Do not filter every location to brand colors.
- Persian RTL typography using the bundled, original-license-preserving Noto Sans Arabic font files for v0; [Vazirmatn](https://github.com/rastikerdar/vazirmatn) is an optional OFL alternative. Verify glyph shaping, joiners, digits, fallback and redistribution terms.
- 9:16 vertical 1080 × 1920, 30 fps, H.264 MP4, AAC 48 kHz when audio is present, typically 25–35 seconds; minimum 20 seconds for v0 acceptance. A centered cover must survive preview/grid crops.
- Persian narration when available: original, warm, natural and clear. No imitation of a real person, unverified claim of voice quality, or unlicensed music. A silent/ambient-audio prototype must explicitly report missing narration.
- Each Reel opens with an event or question, establishes the outcome of yesterday (except episode one), shows a new visible event, then closes with a genuine next choice.

See [EDITORIAL.md](EDITORIAL.md) and the [vertical video skill](../skills/vertical-video/SKILL.md).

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

## 8. Acceptance gates for v0

- English technical content; natural Persian audience content. No dependency on other brands, sites or repos.
- Manual synthetic/aggregate input validation, strict schema, duplicate/late/invalid/tie/no-vote/missing metrics/falling population/replay tests.
- Persistent apartment and fictional character; at least three test branches or distinct outcome conditions with visible consequences. Fixture outcomes marked clearly as synthetic.
- A genuinely animated MP4 of at least 20 seconds with visually checked RTL subtitles and licensed audio or an explicit prototype narration limitation.
- Exact state/input hashes, source revision provenance, idempotent rerun, inspectable render manifest, and an independently reproducible local command from an immutable checkout/portable bundle.
- No secrets or raw comments in Git; least permissions; safe CI only when configured and verified.
- An actual review of rendered frames, media metadata, voice/captions, cover crop and intended Instagram publication destination. No external publication from tests.

A gate is pending until demonstrated. No claim of an active connector, released account configuration or provider integration is made by this specification alone.
