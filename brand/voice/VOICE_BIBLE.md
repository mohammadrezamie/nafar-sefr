# Voice Bible — stable Persian voice casting, revision `fa-cast-v1`

This is the casting and continuity contract for Google-generated future episode production, not an audio-generation implementation, verified provider integration, or voice-cloning request. No audio has been generated and no Google voice ID has been assigned as of this source revision. `voices.json` stores explicit null values for provider, providerVoiceId, referenceAudio and referenceAudioSha256 until the owner validates a real original/synthetic voice and optionally a lawful reference sample.

## Fixed voice slots

| Voice slot | Speaker | Register, texture, timing | Voice direction |
| --- | --- | --- | --- |
| `narrator.fa.v1` | Narrator (راوی) | Adult mid-low; rounded warmth; 125–145 wpm | Intimate third-person narration, unobtrusive pauses. Remains the **same narrator across the series**, regardless of cast, location, or plot. |
| `sefr.fa.v1` | Sefr (صفر) | Young adult mid-register; friendly brightness; 145–160 wpm | Candid first-person speech, natural small hesitations, gentle comic curiosity. |
| `mina.fa.v1` | Mina (مینا), planned | Adult mid-high; clear, warm, practical; 130–145 wpm | Steady, subtly witty, natural rising questions. |
| `farhad.fa.v1` | Farhad (فرهاد), planned | Middle-aged adult low-register; lightly grainy resonance; 105–120 wpm | Thoughtful measured phrasing, dry humor, welcoming delivery. |

Paces are direction targets, not a reason to unnaturally time-compress speech. The four voice slots represent four distinct permanent identities. Do not have the narrator speak as Sefr, swap voices between characters, or reuse the same provider voice for multiple slots. Express mood without changing the underlying vocal identity.

## Casting script for an owner-run Google audition

Use `fa-IR`, natural everyday Iranian Persian, clear pronunciation, emotional restraint and original voices. Read exactly each line in the corresponding separate voice slot. The sample is solely to compare casting; it is **not episode-one dialogue** and must not introduce the planned cast into canon.

- **راوی**: «امروز، صفر کلیدِ خانهٔ تازه‌اش را پیدا کرد. هنوز نمی‌داند فردا چه اتفاقی می‌افتد.»
- **صفر**: «خب، این هم کلید! راستش هنوز نمی‌دونم از کجا شروع کنم. به نظرتون اول اتاق رو مرتب کنم؟»
- **مینا**: «سلام، من مینام، همسایهٔ روبه‌رویی. اگر چیزی لازم داشتی بگو؛ اینجا همه‌چیز رو کم‌کم پیدا می‌کنی.»
- **فرهاد**: «خوش اومدی! دنبال کتاب خاصی می‌گردی یا بذار چندتا پیشنهاد بهت بدم؟ عجله‌ای نیست.»

Persian pronunciation: Sefr (`صفر`) is pronounced /sefr/ in Persian. Names, Persian numbers, joining, pauses, and colloquial contractions must sound natural rather than machine-translated. The narrator is distinct from the colloquial characters. Keep age-appropriate voices but avoid stereotyped dialect, gender, region, religion, or ethnicity performance cues. Do not mimic public figures, actors, owners, relatives, or other real people's voices.

## Locking a validated voice (owner-controlled)

1. Compare provider auditions against the slots. Evaluate actual understandable Persian, stable register/timbre and differentiation. Confirm that each audition uses a unique provider voice where the provider exposes such identity.
2. The owner chooses and confirms the real supported original/synthetic provider voice ID for each cast slot. No guessed IDs, scraped audio, or imitation references. Preserve the stable slot names and map a distinct fixed provider ID to each; if a provider does not expose stable ID or cannot reproduce a voice, record that limitation and do not claim a lock.
3. Where explicitly authorized and rights permit, attach an original lawful reference filename, provenance/license, SHA-256, locale and casting version; retain only intended source/reference media. Without approved audio keep reference fields null. Do not commit provider credentials, tokens, private sessions or identifying recordings to Git.
4. Check later generated output by ear before publication: match the prior approved reference, natural Persian, speaker attribution, pronunciation, pacing, sync, loudness, noise, and clearly distinguishable voices. A failed voice match is a production blocker, not permission to silently vary casting.
5. A necessary provider change requires owner review, a documented new mapping/reference revision, and a consistent subsequent production choice. Never claim speech exists in an asset that has no speech. Disclosure and media labeling are owner-controlled.

Mina and Farhad remain unused until the accepted story explicitly introduces them. Including their casting references in the repository does not mean they appear in episode one or are actual neighbors or business owners. No part of this document triggers publishing or external tasks.
