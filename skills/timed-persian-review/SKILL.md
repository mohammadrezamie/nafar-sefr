# Review timed Persian delivery

Original v1, MIT. Trigger after Google returns actual authorized audio and timing files or when changing typography.

1. Verify the approved fictional speaker and line ID against production.json. Keep narrator and silent actors at rest. Align each actual spoken phoneme to the delivered recording. Preserve half-open intervals. At 30 Hz round shared boundaries once, reject overlap or cues outside the track, and inspect closures in slow motion. Flag drift over two frames and review at playback speed with a fluent listener.
2. Derive UTF-8 WebVTT timings from delivered speech. Preserve Persian half-spaces, digits, direction and line order. Split at phrase boundaries without changing copy. Confirm readable duration, joined letters and at most two lines within the safe rectangle from brand/fonts/styles.json. Check the actual overlay against the platform chrome and cover crop.
3. Require at least 4.5:1 subtitle contrast on an opaque plate. Check the browser font report for fallback and inspect punctuation at phone scale. Compare the delivered subtitle text with the six script lines. Reject missing words, false metrics or another speaker's mouth motion.
4. Log failures with frame, cue and slot only. Silent test frames cannot establish audio sync.

Link-only primary references: [W3C WebVTT 1](https://www.w3.org/TR/webvtt1/), [Arabic Script Resources](https://www.w3.org/TR/arab-lreq/) and [WCAG 2.2](https://www.w3.org/TR/WCAG22/). No standards text, recordings or third-party skills copied.
