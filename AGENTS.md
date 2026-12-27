# Agent instructions

## Mission

Build the independent Nafar Sefr Persian interactive microdrama. Git is the canonical record of the fictional world and reproducible production inputs; Instagram is the only audience-interaction surface.

Read `docs/MASTERPLAN.md`, `docs/RULES.md`, `docs/EDITORIAL.md`, `docs/PRIVACY.md`, and the appropriate `skills/*/SKILL.md` before making a change.

## Scope and permissions

- Work in this repository only. Do not change unrelated accounts, repositories, sites, services, production databases or deployments.
- No credentials, account changes, scraping, direct messages, automated engagement, paid providers, cloud charges or publication.
- The owner reviews the actual MP4 and publishes manually. A render, PR, merge or successful test is never permission to publish.
- The feedback analyst supplies aggregate evidence. Do not connect third-party services merely because documentation describes a possible future integration.
- Keep all personal information, real participant identifiers and raw comments out of version control, test data, screenshots, logs and bundles.
- Audience-facing Persian may appear in data, subtitles and examples. Documentation, identifiers, commit messages, test names and developer-facing UI are English.

## Production invariants

1. Read the previous immutable state, vote rules and cutoff before applying feedback; reject missing, stale, inconsistent or replayed evidence.
2. Keep null (unavailable/delayed) distinct from verified zero. Never fabricate counts, comments, consensus or engagement.
3. Apply only the declared decision mechanism for the episode. Never combine native-poll and comment totals when overlap cannot be determined. Dedupe private votes transiently before aggregate export.
4. The engine is authoritative about outcome, counts, population and state. A language/video model can propose editorial ideas but cannot override canon.
5. The same validated inputs must produce equivalent state deterministically. Record input hashes and source revision; treat canonical transitions as immutable.
6. Only approved original or demonstrably licensed character, font, visual and audio assets. Keep Sefr fictional and visually consistent; no real-person impersonation or protected music.
7. Do not silently relax validation, skip media QA or replace an actual MP4 with a storyboard while claiming it rendered.
8. Keep the final render contract and available commands current. An optional provider is not a demonstrated integration.

## Daily change checklist

- Confirm episode sequence and previous snapshot/hash.
- Validate sanitized aggregate evidence and its time/cutoff.
- Apply exact transition or fail closed; document tie/no-vote/missing-data behavior.
- Prepare a fresh storyboard, Persian narration/subtitles, choices and caption that reflect the new world.
- Run the engine and renderer tests, test alternative decisions using clearly marked fixtures, and inspect actual frames and delivered audio.
- Review files for accidental secrets or personal data; do not retain generated MP4s/logs in Git.
- Provide immutable commit and portable-source references, input hashes, test results, and honest limitations.
- Hand actual deliverables to the owner; never upload them to Instagram automatically.

See `RENDER_PROMPT.md` for render-only jobs and `UPDATE_PROMPT_TEMPLATE.md` for the daily mutation handoff.
