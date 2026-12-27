# Privacy and security

This is a public production repository. Treat every committed asset, state snapshot, test, log, issue and archive as visible to anyone forever.

## Data minimization

Allowed: fictional character/citizen IDs independent of people; episode and source identifiers required for aggregate provenance; verified option totals, total followers, likes and available aggregate Insights; non-identifying story state and licensed media.

Never publish: real audience usernames, account IDs, profile photos or likenesses, raw comments, private messages, contact information, raw Insights screenshots, private communication, session cookies, API tokens, passwords, recovery codes, authentication URLs, or logs containing any of these. Do not use real private information even as a fixture. A follower count is not evidence of a list of people.

For comment voting, privately deduplicate using the minimum necessary information, then pass only sanitized aggregate evidence to the coding agent. Do not export the private deduplication table, hashed usernames or stable identifiers to the public repository. Avoid any unnecessary retention of raw data; collect only the authorized episode's inputs.

No direct messages, private relationship analysis or access to personal accounts is required by the production loop. No scraping or bypassing rate limits, human verification, privacy settings or access controls. Publicly visible does not automatically mean reusable.

## Credentials and workflows

No credentials in v0. No automatic social publishing. No API connection or paid external provider without independent owner authorization and demonstrated access/eligibility. For future authorized integrations, use least-privilege scopes, private secret storage, separate account access, revocation capability and redacted logs. Do not run secrets on untrusted PRs or arbitrary code. Never publish untrusted PR artifacts automatically.

When reviewing an archive, include only explicitly intended source/assets and verify for secrets/PII. Do not automatically archive a working directory containing hidden configuration or neighboring repositories. Avoid shipping raw media exports.

## Audience trust

Clearly disclose the fictional premise and AI-assisted content. Use applicable AI labels, and disclose commercial relationships. Do not simulate actual users, buy engagement, invent metrics or make follow/like requirements for real-world rewards. A synthetic test is never a live audience result.

Official references for future review: [Meta community guidelines](https://srt.facebook.com/help/instagram/477434105621119/), [recommendations](https://srt.facebook.com/help/instagram/313829416281232), [AI labels](https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/), [branded content](https://srt.facebook.com/help/instagram/1123581461537025/). Recheck current policy before any launch or integration.
