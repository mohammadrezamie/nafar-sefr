# Google production entry · Nafar Sefr · episode 0001

Owner-operated Google only. Produce the requested downloadable Reel and companion files in this session if supported. Never post, schedule, modify GitHub or access private accounts.

## 1. Lock this source once

For a GitHub main link, resolve HEAD of main to its full commit SHA before reading files. Use the same revision throughout. If your interface cannot import it, ask for the ordinary GitHub Code → Download ZIP. For that ZIP, use the 40-character Git commit in the archive comment (Python zipfile.ZipFile.comment), then enter the single top-level folder. For a custom portable archive use PORTABLE_MANIFEST.json → sourceCommit. Never mix revisions.

Check GOOGLE_INPUTS.json against the supplied files (SHA-256 of raw bytes). Its fixed and episodeInputs lists are the complete production checklist. Offline check from the extracted root with Node 22+ after source review: node scripts/google-entry.mjs. Record the resolved SHA as sourceCommit in delivery.json. If the origin, inputs, 3D execution, Persian speech, alignment or export cannot be verified, identify the exact limitation. Do not invent results.

## 2. Read the production inputs

- state/world.json
- episodes/0001/input.json
- episodes/0001/production.json
- episodes/0001/storyboard.json
- episodes/0001/direction.json
- episodes/0001/narration.fa.txt
- episodes/0001/caption.fa.txt
- episodes/0001/cover-spec.json
- episodes/0001/GOOGLE_PROMPT.md

Read brand/reference-index.json and the fixed files in GOOGLE_INPUTS.json. Use the following guides in order. Other development tools, test fixtures and vendor examples are outside the creative brief.

- skills/scene-audit/SKILL.md
- skills/cinematic-storyboarding/SKILL.md
- skills/shot-continuity/SKILL.md
- skills/frame-by-frame-html/SKILL.md
- skills/character-performance/SKILL.md
- skills/voice-continuity/SKILL.md
- skills/dialogue-mix/SKILL.md
- skills/original-score/SKILL.md
- skills/persian-copy/SKILL.md
- skills/persian-typography/SKILL.md
- skills/timed-persian-review/SKILL.md
- skills/vertical-video/SKILL.md
- skills/story-continuity/SKILL.md

## 3. Locked direction

PROJECT: Nafar Sefr, an original fictional Iranian Persian microdrama.
EPISODE: 0001
EXACT SOURCE REVISION: Use the source commit resolved in step 1 above
VALIDATED STATE HASH: 7a9c9e85f7c67f8b31e49b7032aebd507053cb8909b60afb4018edf33e2b1818
EPISODE INPUT HASH: 67bf9d9f1e7f08f4919a69340b91d3a439ac4d73eb79c42b41932974f675ff4e
EPISODE REFERENCE DIRECTORY: episodes/0001/

Read the supplied immutable public source as reference only. If the
revision, episode, input/state hashes or reference files cannot be
verified, stop and name the limitation. Do not silently load a
different branch, infer missing facts, or mutate the source. Use
brand/reference-index.json to discover the fixed and changing pack.

Fixed visual identity (same for every episode):
- Read brand/character/IDENTITY.md, brand/character/identity.json and
  web/character/zero.mjs as Sefr's primary identity/geometry reference.
- Read or inspect the code-defined 3D world and camera/prop maps in
  web/, including web/world/apartment.mjs. Use supplied code-derived
  model and scene views for spatial and visual guidance where supported.
- Preserve the original scripted character's recognizable silhouette,
  face, dark hair, color palette, clothing, scale and attitude. Keep
  established geography, lighting and prop positions consistent except
  for events explicitly reflected in canonical episode data.
- Supporting Mina/Farhad models in web/character/supporting.mjs and
  planned neighborhood in web/world/neighborhood.mjs are reserved
  future reference assets only. Do not show or speak for either new
  character or reveal reserved locations before authorized by the
  episode's canonical state. The first episode is Sefr's alone.
- No new face/outfit by stylistic accident; no real person, unrelated
  style, photorealistic transformation or historical raster/Foley
  prototype as reference. Original generated images can be auxiliary
  art only; never substitute them for authored character/world geometry.

Fixed voice identity:
- Read brand/voice/VOICE_BIBLE.md, brand/voice/voices.json and
  skills/voice-continuity/SKILL.md.
  Preserve the distinct permanent fictional voice direction/slot for
  each character, plus a separate consistent narrator. A production
  slot is not a verified Google voice identifier.
- Voice only the script's designated active speakers, not planned
  future cast. Episode one uses Sefr's designated voice; only use the
  distinct narrator on lines explicitly assigned to that narrator.
  Keep each timbre, register, delivery, Persian dialect
  and personality consistent across episodes. Never reuse another
  character's voice, mimic a real person, or invent an assigned
  provider voice ID. If persistent voice control is unavailable,
  disclose it to the owner rather than claim continuity.

Changing episode inputs and actual Google production:
- Read the specified validated inputs, scene/action storyboard,
  narration.fa.txt, caption.fa.txt and cover spec. Canonical state,
  data availability and vote outcomes are immutable facts. Never
  invent engagement, audience identities, choices or events. Episode
  one has no previous vote. Show actual consequence in later episodes.
- Generate the final Reel in Google as HTML/code-based, frame-by-frame
  animation with genuine continuous character/object movement and
  spatial/camera continuity, following the 3D geometry, pose/expression
  and camera/action references. Do not treat views as a slideshow,
  raster-only animation, or disconnected image-to-image montage.
- Generate actual original Persian speech from the approved script;
  synchronize character dialogue, narrator where designated, mouth
  timing from the actual delivered Persian speech and phoneme/viseme cues, cinematic sound effects and appropriate
  original/authorized music. No protected music or unauthorized voice.
  Do not add a speaking character or alter canon based on an aesthetic
  choice. Keep voice and meaningful sound intelligible over music.
- Animate the speaking actor's actual jaw, lips and viseme controls in sync with the real speech; blend expression and articulation, preserve silence for non-speakers. Use actual timed cues and the code-defined rig. If the rig or real audio alignment is unavailable, state the blocker; do not claim lip-sync from a script or generic jaw motion alone.
- Return the actual timed speaker/viseme and subtitle cues along with media when supported. Use bundled licensed font assets and the project typography skill.
- All spoken words, on-screen text, labels, subtitles and caption must
  be fluent Iranian Persian. Use Persian digits, readable RTL shaping
  and AI/fiction disclosure. No English hashes or technical identifiers
  in audience content.

Frame and delivery contract:
- Read the indexed production.json. Use 0-based integer frame ranges
  [start,end), sampling frame i at i/fps seconds. Each speechTargets
  line refers to a 1-based line in narration.fa.txt. These are directing
  windows only. First obtain owner-approved speech, then align real
  subtitle and phoneme cues to the delivered waveform. Keep the cue ID,
  speaker and slot on each record. Report timing conflicts to the owner.
- Use brand/fonts/styles.json. Split long spoken lines into timed
  phrases. Storyboard captions are emphasis copy, never replacement
  dialogue. Preserve the spoken words. Check a phone-sized crop.
- Return delivery.json with sourceCommit, episode, inputHash, stateHash,
  actual fps, frameCount, durationSeconds, width, height, videoCodec,
  audioCodec, files (role, filename, bytes, SHA-256 for MP4, cover,
  caption, subtitle VTT, cue JSON and executable HTML/3D source),
  verified voice binding and audition evidence, music and SFX rights,
  measured sync error in frames, manual QA results and limitations.
  Keep provider-specific private evidence with the owner. Never include
  secrets. Report missing items as blocked. Inspect articulation at
  normal speed and close up, targeting at most two frames at 30 fps.

Output goal:
- One genuine finished vertical Reel (9:16, preferably 1080 x 1920
  at 30 fps, around 20–35s where supported) created through the Google
  HTML/code-based animation-and-audio workflow, with actual animated
  movement, spoken Persian dialogue/narration and readable subtitles.
- One clear portrait cover consistent with the code-defined character.
- Exact approved Persian caption and declared voting options, default
  and cutoff. Never invent a deadline; ask the owner if missing.
- Return actual downloadable media. Disclose real limitations,
  including duration, resolution, code/voice control, audio mismatch,
  missing narration, timing drift or unsupported output. A written
  description, still image or local slideshow is not a finished Reel.

No posting, account access, arbitrary data uploads, source mutation,
paid charges without authorization, protected music or fabricated
results. Do not publish without separate explicit owner permission.
The owner reviews the real media and handles manual publication.

Produce episode one of Nafar Sefr as an original vertical, frame-by-frame **HTML/code-generated 3D microdrama** from the attached public repository revision or verified source ZIP. Read the fixed RENDER_PROMPT.md, brand/reference-index.json, character identity and model, apartment model and all episode-one files. Use the actual coded geometry as primary reference, not historical raster prototypes or a new character/image-generation style. The curated skill catalog and frame-by-frame, voice, story and Persian skills describe the production workflow. Image synthesis may be auxiliary only. Never fetch unrelated source, run unreviewed external scripts, imitate existing media or mutate the source of truth.

Animate the established 3D Sefr naturally with camera motion, full-body gesture and expression: he looks at us in his modest Iranian apartment, notices the key/trunk, considers the room and the doorway. Center the narrative on this first decision; **do not show the reserved neighborhood, Mina or Farhad as active story events yet.** Use the exact Persian first-person narration in narration.fa.txt. Keep Sefr's selected voice fixed for future episodes; audition the fictional voice with the owner and record the real verified provider ID or reference if supported. Do not invent a voice ID. Animate Sefr's actual speaking mouth using time-aligned Persian phoneme/viseme cues from the actual delivered voice, not a generic flapping jaw. Respect silence and emotion; if the code rig or alignment is unavailable, stop and disclose it. Use the bundled licensed Persian fonts and verify RTL subtitle shaping. Generate appropriate original or licensed music, natural room effects, voice and synchronized Persian RTL subtitles in Google. The audio and motion are part of the final video, not a local still montage. Preserve the final voting choice, deadline, and default from caption.fa.txt; the owner must establish the actual posting date before release.

**Deliver:** a real downloadable MP4 (9:16, preferably 1080×1920, 30 fps, roughly 25–35 s), original voice, sound and music at intelligible levels; matching portrait cover; exact Persian caption. State the actual codec, length, size and known limits. If you cannot read/execute code or preserve continuity, say so and stop instead of substituting a generic generated clip. No Instagram upload, no external messages, no paid charge without separate authorization.

Both public caption and all visible/voiced content must be Persian. The owner reviews and manually publishes. There is no authorization to publish or schedule any post, even a test.

## Episode timing

Use production.json and storyboard.json together. Target 960 frames at 30 fps. Keep the brass key on the closed trunk. Cut briefly to the key during the room reveal if needed for clarity. Keep the doorway open. Return to Sefr for the decision, allowing time to read both options. Use the apartment three-quarter composition for the cover with the title inside the safe rectangle.

For each frame i, sample web/world/camera.mjs with sampleCamera(shot.camera, i - shot.start, shot.end - shot.start). Use createZeroCharacter(THREE, {performance:true}) from web/character/zero.mjs. Sample actor.seek(i, {action:shot.gesture, expression:shot.face, cues}) with actual global audio timings. Blend the outgoing and incoming poses over the cut and preserve the planted stance. Feed ordered, non-overlapping integer {start,end,viseme,speaker} records for Sefr from the delivered track, using the approximate classes in web/character/performance.mjs after Persian review. Preserve the parent cue ID on delivery. Silence returns to REST. Do not use the silent lab demonstration as speech timing.

For the world and decision cuts, pass transition:{from:previousShot.gesture,start:shot.start,end:shot.start+12} to seek alongside the global cues. Check hands during the blend. The studio lift, seat and grip tests are isolated rehearsals. Do not introduce their props or move the canonical key in this episode.

## 4. Shot and sound direction

### opening · frames 0–149

Start in eye contact with a hint of surprise. A small smile lands on his name. Glance toward the trunk only when the key is mentioned.

Intimate dry greeting over soft continuous room air. Leave the first words exposed.

Persian emphasis copy

اسمم صفره.

### room · frames 150–359

Reveal the closed trunk and key in place. Follow the gaze back to Sefr. Keep the rug and doorway legible. Let the invitation feel personal.

Ease in a restrained original plucked texture. No invented footsteps or key handling.

Persian emphasis copy

این زندگی رو با هم می‌سازیم.

### world · frames 360–599

Let the eyes find the open doorway before the hand points. Return attention to the viewer. Keep the camera inside the apartment.

Add a light pulse under the invitation. Keep the consonants clear. No crowd or additional voices.

Persian emphasis copy

هر دنبال‌کننده، یه جایگاه توی دنیای صفر.

### decision · frames 600–959

Look across the room, then to the threshold. Give both options equal weight. Resolve on eye contact with the two labels still readable.

Reduce the backing before the question. Leave a breath between options and a short clean tail after the last word.

Persian emphasis copy

الف: اتاقو مرتب کنم؟ | ب: برم بیرون؟

## 5. Exact spoken lines · sefr.fa.v1

These half-open frame ranges are targets. Align to actual approved audio. Speak only the Persian lines below. The caption and direction notes are silent.

**sefr-01 · [5, 164)**

سلام، اسمم صفره. امروز از یه اتاق کوچیک و یه کلید شروع می‌کنم.

**sefr-02 · [170, 327)**

ولی این زندگی فقط مال من نیست؛ شما قراره باهام بسازینش.

**sefr-03 · [337, 458)**

هر دنبال‌کننده یه جایگاه توی دنیای من داره.

**sefr-04 · [466, 580)**

و شما انتخاب می‌کنین فردا چه اتفاقی بیفته.

**sefr-05 · [601, 812)**

خب، اول اتاقو مرتب کنم، یا از خونه بزنم بیرون و محله رو کشف کنم؟

**sefr-06 · [828, 932)**

الف یا ب؟ فردا رو شما می‌سازین.

## 6. Return this exact caption separately

من صفرم؛ زندگی‌م از یه اتاق کوچیک شروع می‌شه. 🗝️
هر دنبال‌کننده یه جایگاه توی دنیای خیالی من داره، ولی برای رأی دادن لازم نیست فالو کنی.

الف: اول اتاقو مرتب کنم؟
ب: بزنم بیرون و محله رو کشف کنم؟

تا ساعت ۱۸ فردا به وقت تهران، آخرین رأی معتبر هر نفر حساب می‌شه. اگه رأی مساوی بود یا هیچ رأیی نرسید، از اتاق شروع می‌کنم.

داستان خیالی، ساخته‌شده با کمک هوش مصنوعی.
#نفر_صفر #داستان_تعاملی
