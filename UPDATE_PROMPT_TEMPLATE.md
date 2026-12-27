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

Prepare the next canonical episode inputs and visible consequence,
storyboard/camera/pose/prop mapping, original Persian speaker dialogue,
narration and subtitles, cover specification and exact Persian caption.
Use the fixed voice bible and slot IDs in brand/voice; never invent
provider voice IDs or change one character's voice into another's.
Introduce supporting models or reserved neighborhood only if the
validated story explicitly authorizes them.
The original coded character and scene are the stable visual authority.
Do not replace them with generated raster images or previous prototype
artwork. Update persistent props or geometry only when canon changes.

Run the engine and current 3D-reference checks. Verify alternative
synthetic paths and clearly label fixture evidence. Inspect the actual
HTML/3D character and world; code-derived reference views are for
continuity review, not completed media. Do not produce a final video.

Record exact file and input hashes. Prepare a portable verified source
bundle or immutable public commit URL with the stable Google brief,
fixed identity/world sources, font/license files, and changing episode
inputs, including permanent distinct voice slots and narrator guide.
Exclude secrets, raw audience data, generated MP4s, caches and
the superseded raster/Foley prototype. The owner gives that package to
Google AI to generate HTML/code-based frame-by-frame animation,
synchronized Persian voices, narrator, sound effects, original/authorized
music and final media.
Report verification limitations honestly.

Technical docs/code/commit descriptions are English; every
audience-facing string is natural Persian. Do not access social
accounts, call paid services, scrape, auto-publish, deploy, schedule a
task or change any other repository. No publishing without separate explicit owner permission;
owner handles manual publication.
```

## Acceptance

The daily updater must not relabel an unverified outcome as no votes. Missing a required decision is a blocker. A successful engine run without a visible consequence or Google-ready handoff is not a completed update. Google-produced media and actual publication are separate owner-controlled gates.

Retain only aggregate, public-safe evidence and exact episode provenance. Do not post private analyst working notes to issues or PRs.

For live transitions include the approved announcement commit described in docs/ENGINE.md. Pass it with --published to both CLI checks. Stop if unavailable. Record opening and cutoff with time zone. The inclusive voting window includes the exact cutoff.


## Refresh the Google entry after review

For the next episode preserve the previous release commit. Take only sanitized totals with the confirmed announcement, opening, cutoff, method, observed time, option totals and nullable metrics. Keep real people, raw text and credentials out. Validate the live transition against the published state. Do not populate a new story from test fixtures.

Create the new episode folder with approved input, production, storyboard, direction, narration, caption, cover specification and episode brief. Update the index, active IDs, scene and validator for that approved transition. Preserve historical validators and tests. The current validator intentionally admits only the pilot. Review fixed prompts for any pilot-specific restrictions before supporting a new episode. Update README links, then run node scripts/google-entry.mjs --write and inspect the resulting GOOGLE.md and GOOGLE_INPUTS.json. Never hand-edit their generated text. Run npm run validate, npm test, browser proofs and both archive checks before promoting the new main snapshot.
