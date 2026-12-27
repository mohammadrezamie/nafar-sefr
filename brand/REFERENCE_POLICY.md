# Canonical visual reference policy

The visual source of truth is the **code-defined 3D character and room** in `web/`, with its validated identity and state. Scene images, avatar exports, screenshots, and provider-generated video are derivative outputs for a specific immutable revision. They must never silently become independent character references.

- Identity and appearance: use the geometry and dimensions in `web/character/zero.mjs`, `brand/character/identity.json` and `brand/character/IDENTITY.md`.
- Environment: use the authored 3D reference lab. Do not copy real addresses or real people.
- Typography: bundled Noto Sans Arabic under its retained Open Font License. Every audience-visible label is Persian.
- Episode-specific differences: take only the validated current input, state and storyboard under `episodes/`.
- The first video is produced externally by the owner's Google AI workflow. This repository does not publish or generate video; no Google/Instagram account credentials are present.
- The historic raster/foley technical prototype at commit `2cb66caa8ddc6f7c97acf9f02c496b642af0ac26` is superseded, retained in Git history, and not a reference for the current model or launch.
