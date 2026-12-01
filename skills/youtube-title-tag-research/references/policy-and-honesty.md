# Policy and honesty rules for this skill

1. Official API only. Do not scrape YouTube pages, drive a logged-in browser against YouTube, or work around quota or consent screens. If the user has no key, use manual mode.
2. Read-only. This skill never uploads, comments, likes, subscribes or changes any channel.
3. Real numbers only. Every view count, multiple or tag count in a report comes from a response or from data the user pasted. Never fill gaps with plausible numbers. When data is missing (hidden subscribers, no tags), say so.
4. Say what the data can and cannot show. Public stats show what existed, not what will rank or why a video succeeded. Do not promise views, ranking or revenue.
5. Do not copy competitors. Learn patterns (length, structure, vocabulary, format) and write original titles. Do not reuse another creator's exact title, thumbnail text or description.
6. Platform claims. For finance, health and similar topics, keep titles and descriptions free of guaranteed-result language and keep the video's disclaimer in the description. The `check-title` command flags a default list of risky phrases; add topic-specific ones in the profile.
7. Disclosure. If narration is synthetic or the video is AI-assisted, answer YouTube's disclosure questions as they are worded at upload time, and consider a plain line in the description. Wording changes, so read the current upload screen.
8. Privacy. Keep the user's channel name, project names and personal details out of search queries unless they asked for that. Queries go to Google.
9. Cloud sandboxes. A new outbound host (`www.googleapis.com`) needs the user's approval, and the key must be supplied as an environment variable, not in a command line that is logged.
