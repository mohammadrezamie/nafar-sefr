# Interaction rules and canonical state

## Principle

A decision must matter. Do not solicit repetitive or artificial engagement, make a purchase/follow a condition of voting, or reward engagement with real currency or financial rights. All resources, citizens, locations and events are fictional.

## Follows: active population

Use the verified total follower count at the snapshot cutoff as active fictional population. This is aggregate modeling, not person-to-person matching. A fictional citizen ID is stable and independent of real usernames or identities. On growth, allocate deterministic numbered slots; on a decrease, the active count changes without deleting unlocked story locations or rewriting previous history. An inactive slot is not evidence that a specific person unfollowed.

Milestones for the pilot are 10, 25, 50, 100, 250, 500 and 1,000. Unlocks persist. A zero-follow account must still have a viable story. At larger counts, represent people in data or visually sampled crowds rather than showing every slot in every shot.

## Likes: story energy

| Verified likes on previous episode | Fictional energy level |
| --- | --- |
| 0–9 | 0 / baseline |
| 10–24 | 1 |
| 25–49 | 2 |
| 50 or more | 3 |

Energy is a narrative modifier, not money. Every accepted path remains viable at baseline. If the count is unavailable/delayed, use baseline for the next episode only when allowed by the published rules, mark the value unavailable, and do not claim zero likes. Do not change thresholds after an episode opens voting.

## Decisions: declared voting method

- Declare a single method (comment votes or a supported native poll), episode identity, accepted options, cutoff and tie/no-vote default before audience voting opens.
- Comment voting: only explicit recognized options count. One effective vote per participant. The latest valid vote within the declared inclusive poll window (opening through cutoff, when an opening time is available) supersedes their earlier valid vote. Invalid or late records do not supersede an earlier valid vote. Conflicting valid choices at the same latest timestamp are ambiguous and produce no effective vote; identical duplicates count once.
- The analyst may privately deduplicate only the information necessary to count; public Git stores option totals and provenance, never identities or raw comments.
- For native polls with aggregate results, record that poll separately. Do not combine unidentified participants across methods.
- Highest valid count wins. Ties or verified zero valid votes use the previously announced default. Say honestly when a default was used rather than claiming an audience result.
- Unknown vote outcomes are not zero votes: if the result cannot be established, stop the transition and ask the owner to resolve it. A known zero on episode one is not evidence of an audience survey; episode one has no previous vote.
- Suggestions are optional editorial input, not unannounced extra votes. Never infer intent from a username or profile.

Episode one offers room vs. neighborhood discovery; room is the announced tie/no-vote default.

## Other metrics and uncertainty

Verified shares, reposts and saves may guide future editorial planning or predeclared side-story unlocks. They must not gate the primary vote. A missing metric is null, not 0; a delayed, unavailable, unattributable or conflicting measurement is explicitly marked.

Record the observed source, episode identifier, timestamp with time zone, cutoff and evidence status for aggregates. No personal identifiers or proprietary Insights screenshots belong in the repository. Never invent follower counts, vote totals or participant names to make a scene look convincing.

## Canon and replay

Only a validated engine transition can extend the official story. Require correct episode sequence and previous state hash; record the exact input hash and source revision. Same input is deterministic. Duplicate, stale or conflicting transitions must be rejected or handled idempotently; no late evidence rewrites a result after the cutoff. Historical episodes remain immutable; corrections require an explicit, reviewed record rather than a silent history edit.

Test fixtures are synthetic, local and visibly labeled if rendered. No fixture may be mistaken for real engagement evidence.
