# Daily update handoff template

The feedback analyst fills this template using the latest **actual** authorized Instagram episode and the last immutable canonical revision. If data or authorization is insufficient, report the limitation; do not invent values.

## Part A — feedback analyst

- Episode reviewed: [EPISODE_ID / PERMALINK]
- Immutable source commit and prior state hash: [COMMIT_SHA] / [STATE_HASH]
- Published voting method, accepted options, tie/no-vote default: [RULE]
- Published cutoff and observed-at time with time zone: [TIMESTAMPS]
- Total follower count: [VERIFIED INTEGER OR NULL]
- Likes: [VERIFIED INTEGER OR NULL]
- Shares / reposts / saves: [VERIFIED INTEGER OR NULL EACH]
- Valid votes per declared option: [AGGREGATE COUNTS ONLY; MARK UNAVAILABLE IF UNKNOWN]
- Data quality: [COMPLETE / DELAYED / UNAVAILABLE / CONFLICT; DESCRIBE]
- Decision under the published rule: [WINNER OR STOP; EXPLAIN TIE/NO VOTE HONESTLY]
- Sanitized editorial signals: [NON-IDENTIFYING SUMMARY; NOT NEW VOTES]

Count only eligible votes before the published cutoff. For comments, deduplicate privately and apply the last valid choice; omit raw comments, usernames, profile data and identifiers from this handoff. Do not merge native-poll and comment totals when overlap cannot be determined. Do not infer metrics, silently convert unavailable data to zero or masquerade a fixture as genuine feedback.

## Part B — copyable English coding-agent prompt

```text
Update Nafar Sefr from immutable commit [COMMIT_SHA] and prior state
hash [STATE_HASH] to episode [NEXT_EPISODE]. Work only in this project.

Read AGENTS.md, docs/MASTERPLAN.md, docs/RULES.md, docs/EDITORIAL.md,
docs/PRIVACY.md, the episode rules and current engine schema. The
sanitized owner-verified aggregate evidence is below:
[PASTE COMPLETED PART A, NO PERSONAL INFORMATION]

Validate the prior canonical state and declared cutoff/choices, including
vote counts, observation time, metric availability and source provenance.
If the evidence is stale, incomplete for the declared decision,
contradictory or invalid, stop and describe the blocker. Never invent
or reinterpret results. Apply only the predeclared rule and maintain
an immutable audit trail and deterministic state/hash progression.
Do not treat synthetic data as live evidence.

Prepare the next episode inputs, visible consequences, storyboard,
Persian RTL subtitles, original/licensed scene assets, narrative/voice
script, cover specification and exact Persian caption. Maintain fixed
brand and character continuity; expose only a genuine next choice.
Incorporate audience editorial ideas only within the validated story.

Run the engine and renderer tests and demonstrate actual rendered
keyframes/media as appropriate. Verify that alternative fixture paths
are visibly distinct and marked synthetic. Do not modify previous
canonical outcomes or allow the renderer to change the vote.

Record exact file and input hashes. Prepare a portable, reproducible
source bundle that includes all necessary approved assets, prompts,
font notices and renderer instructions; exclude secrets, raw audience
data, generated MP4s, caches and bulky temporary files. Provide the
exact immutable source commit URL, episode path, portable source
archive and verification limitations.

Technical docs/code/commit descriptions are English; every
audience-facing string is natural Persian. Do not access social
accounts, call paid services, scrape, auto-publish, deploy, schedule a
task or change any other repository. Owner handles real publication.
```

## Acceptance

The daily updater must not relabel an unverified outcome as no votes. Missing a required decision is a blocker. A successful engine run without visible consequences or a render-ready handoff is not a completed production episode.

Retain only aggregate, public-safe evidence and exact episode provenance. Do not post private analyst working notes to issues or PRs.
