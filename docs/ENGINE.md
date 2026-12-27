# State engine — v0

The dependency-free Node ES module engine models aggregate interactions and deterministic fictional state. It is not connected to Instagram or an external data source. It does not independently verify the truth of an operator's input.

## Validate and inspect

Run from the root:

```sh
node src/engine-cli.mjs validate
node src/engine-cli.mjs hash
node --test tests/engine.test.mjs
```

The first command validates the checked-in initial episode/state pair. The hash command calculates the current canonical SHA-256 digest; no state file changes.

## Safe synthetic example

The fixtures in `tests/engine-fixtures/` are explicit demonstrations, not observed audience activity. A fresh output path is required. The CLI refuses to overwrite an existing output or the input/state source.

```sh
node src/engine-cli.mjs validate --input tests/engine-fixtures/room.json --state state/world.json
node src/engine-cli.mjs advance --input tests/engine-fixtures/room.json \
  --state state/world.json --out out/fixture-room.json
node src/engine-cli.mjs citizen 1 --state out/fixture-room.json
```

Use a new output name when rerunning. The engine is deterministic; a replay does not grant permission to mutate a prior file or publish a fixture. The `outside` and `tie` fixture files exercise other decision outcomes. Inspect tests and fixture output documents for exact behavior.

## Transition contract

Use the versioned schema in `state/schema.json` and validation code as the authoritative machine-readable contract. A new transition maps the immutable previous state to the next versioned state based on sanitized aggregate evidence. An initial episode is not an observational input.

- `schemaVersion`, `episode`, `previousEpisode`: version and sequence, checked before advancing.
- `mode`: initial (only episode one), fixture (synthetic) or live (operator-verified aggregate).
- `cutoff`: RFC 3339 with explicit offset, where relevant.
- `previousStateHash`: SHA-256 of exact canonical state for a transition.
- `metrics`: followers, likes, shares, reposts and saves, each nullable, verified count where available.
- `vote`: one method (`comments` or `native-poll`) with exact option totals. Live missing counts stop; verified all-zero totals resolve the announced default.
- `evidence`: explicitly declared manual owner verification and observed-at timestamp for live data, not a verification claim by the software.

Use `aggregatePrivateVotes` only with privately normalized opaque per-episode keys, in memory. It accepts latest eligible valid choices in the inclusive time window, rejects malformed/late/before-open records and rejects conflicting choices at the same latest timestamp. Do not retain, log, commit, or package voter keys—even pseudonymous ones—or real raw comments. Its outputs are aggregate counts and diagnostic totals only. See [privacy](PRIVACY.md).

A language or video model cannot determine the vote outcome independently of the validated rules. Advancing the story requires reviewed canonical evidence and the updater role. Rendering is read-only and does not advance state.

## Limitations

Automated API ingestion, actor identity mapping, actual Instagram verification, paid integration, story publication and deployment are deliberately out of scope. The tests validate engine behavior against synthetic inputs only; they are not evidence of live audience activity.

## Publication boundary

Before a live advance, pin the owner-confirmed public announcement in a separate immutable commit at `episodes/NNNN/announcement.json` for the **previous** episode. The exact keys are `episode` (integer), `stateHash` (canonical digest), `choices` (ordered IDs), `defaultChoice`, `method`, `openedAt` and `cutoff` (zoned timestamps). Record only confirmed times. For the pilot the caption specifies 18:00 Tehran on the following local day and comment votes. Keep the approved commit SHA in the release log. No publication is assumed for episode one.

Supply that full commit via `--published SHA` to both CLI validate and advance commands for live inputs. Use the exact previous state file and an unused output path. The commit must be in the local Git history. Check it against the owner's publication record before use. The CLI enforces agreement with the declared window, vote and prior digest. It cannot authenticate who posted the announcement or establish truth of counts. The lower-level advanceState API remains a pure simulation primitive. Do not use it to bypass the publication check.
