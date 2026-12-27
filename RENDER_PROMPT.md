# Render-only agent prompt

Use this prompt when giving an independent video agent an immutable public repository revision or a portable archive. Replace the bracketed fields with verified values. Do not provide Instagram access, credentials, audience identities or unrelated repositories.

```text
Render exactly Nafar Sefr episode [EPISODE_ID] from the attached public
repository at immutable commit [COMMIT_SHA], or the portable source ZIP
of that same revision. Work read-only with respect to the repository.
Place generated output in a separate local directory.

Before rendering, read AGENTS.md, PORTABLE_RENDER.md, docs/RULES.md,
docs/EDITORIAL.md, docs/PRIVACY.md, skills/story-continuity/SKILL.md,
skills/vertical-video/SKILL.md, skills/persian-copy/SKILL.md and the
specified episode's inputs and fixed character/world/font references.
Verify the actual revision, input hashes, episode number and state
provenance. Stop if files, assets, evidence or hashes conflict.

Run the included renderer according to PORTABLE_RENDER.md; do not
substitute a paid service, invent new media, rewrite the story,
change numerical outcomes, expose personal information, install
unapproved software, or publish anything. If this environment cannot
execute the renderer, an explicitly reported storyboard fallback is
acceptable as a review artifact only, not as a completed MP4.

Produce (using what the included renderer actually supports):
- episode-[EPISODE_ID].mp4, vertical 1080 x 1920, 30 fps, H.264
  and AAC 48 kHz when audio is present;
- episode-[EPISODE_ID]-cover.jpg;
- exact caption.fa.txt;
- render-result.json, preview keyframes, and concise verification evidence.

All audience-visible text is natural Persian in correct RTL layout.
Use the approved fictional protagonist, consistent environment and
licensed assets. Review actual playback, motion, timing, crop,
typography, story continuity, vote/count accuracy and audio rights.
If narration is absent, mark it as absent. Do not call ambient effects
or text a spoken narration. Clearly label synthetic fixtures and never
treat them as a published episode.

Return downloadable output files and truthful verification results to
the owner. If the requested output cannot be created or checked,
state what is missing. Do NOT push code, modify canonical state,
schedule posts or publish to Instagram.
```

The owner is the final reviewer and publisher. A source link alone is not evidence that the video was rendered.
