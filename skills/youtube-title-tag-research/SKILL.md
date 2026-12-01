---
name: youtube-title-tag-research
description: "Research which YouTube titles and tags fit a video idea, for any channel or niche: find competing and outlier videos with the official YouTube Data API (or from titles the user pastes), measure title and tag patterns, then draft and lint original title candidates and a tag list. Read-only: never uploads or posts. Use for 'what title should I use', 'find tags', 'what is working in this niche', or before writing upload metadata for long-form videos and Shorts."
---

# YouTube title and tag research

Works for any channel, niche or video idea. It reads public data, reports real numbers, and helps write original metadata. It never uploads, comments or changes a channel. Read [policy and honesty rules](references/policy-and-honesty.md) first; they are not optional.

## Pick the mode

| Situation | Mode |
| --- | --- |
| User has (or will create) a free YouTube Data API key and the host is allowed | **API mode**: `search`, then `analyze` |
| No key, no network, or user just has a list of competitor titles | **Manual mode**: user pastes titles, views and tags; `manual` |
| Only a title needs checking | `check-title` |

Never ask the user to paste a key into chat. The key goes in the `YT_API_KEY` environment variable. See [quota and limits](references/quota-and-limits.md) for setup and unit costs. Do not scrape YouTube pages.

## Workflow

1. **Frame the idea.** Get: topic or script, audience, language/region, format (long-form or Shorts), and anything to avoid. Optionally save it as a profile (copy `profiles/example-profile.json`). Reuse an existing profile instead of re-asking.
2. **Plan the queries.** 3 to 5 phrases a viewer would type: the main topic, a problem phrasing ("why my option lost value"), and a comparison ("calls vs puts"). Do not put the user's channel name or private details into queries.
3. **Check cost before any call.** `node scripts/ytresearch.mjs quota --queries 3` or `search ... --dry-run`. Tell the user the plan and that the API key is free within quota. Do not run with a paid or unknown account without saying so.
4. **Collect.**
   - API: `node scripts/ytresearch.mjs search --query "options trading for beginners" --query "calls vs puts" --region US --lang en --max 25 --out results.json`. Needs `YT_API_KEY`. Without it the command makes no calls and exits 2.
   - Manual: user pastes CSV, TSV or JSON with columns `title, views, channel, tags, url` (views like `1.2M` are fine). Save it and use `manual`.
5. **Analyse.** `analyze --input results.json` (or `manual --input pasted.csv`). Add `--json` for machine-readable output. It reports title length and structure shares, repeated words and phrases, repeated tags, duration mix, outliers (views divided by the channel's recent median) and top videos.
6. **Write original candidates.** Draft 5 titles that use the patterns the data supports, in the user's tone. Do not reuse a competitor's exact title. Then lint each: `check-title "Title" --keyword "options" --competitors results.json`. Fix every issue it lists. Keep titles at 60 characters or less when possible.
7. **Tags.** Build 10 to 15: the primary keyword, 3 to 5 phrases that repeat across competitor tags, long-tail variants of the video's own questions, and 2 to 3 terms from the script. Say clearly that tags have a small effect; the title, thumbnail and description matter more.
8. **Report** using [the report template](references/report-template.md). Save the raw results file next to the report so the numbers can be checked.

## Commands

```
node scripts/ytresearch.mjs quota [--queries 3] [--max 25] [--channels 15] [--no-outliers]
node scripts/ytresearch.mjs search --query "q" [--query "q2"] [--max 25] [--order viewCount|relevance|date]
      [--region US] [--lang en] [--after 2026-01-01T00:00:00Z] [--channels 15] [--no-outliers]
      [--max-units 600] [--dry-run] [--out results.json]
node scripts/ytresearch.mjs analyze --input results.json [--json]
node scripts/ytresearch.mjs manual  --input pasted.csv [--json]
node scripts/ytresearch.mjs check-title "Title" [--keyword k] [--avoid "a,b"] [--competitors results.json]
```

`check-title` exits 3 when it finds issues. Tests: `npm test` in this folder (mocked API; no network, no key).

## Rules of use

- Every number in a report comes from a response or from pasted data. If it is missing (hidden subscriber count, no public tags), write that it is missing.
- Outlier multiples compare a video to its own channel's recent uploads. They show what beat a channel's normal; they do not prove why.
- Different formats behave differently: do not apply Shorts patterns to a 10-minute video or the reverse. Filter by duration when it matters.
- Finance, health and similar topics: no guaranteed-result wording, keep the disclaimer, add topic-specific `avoidWords`.
- Hand final metadata to the user to paste themselves. Do not publish.

## Troubleshooting

- `YT_API_KEY is not set`: set it in the environment (not in the command line). No calls were made.
- HTTP 403 `quotaExceeded`: the day's units are used. Wait for the reset, narrow the search, or use manual mode.
- HTTP 403 `API key not valid` or `accessNotConfigured`: the key is wrong, restricted to another API, or the YouTube Data API v3 is not enabled for its project.
- In a cloud sandbox with an outbound proxy, allow `www.googleapis.com` and, if Node does not use the proxy, run with `NODE_USE_ENV_PROXY=1` (Node 22.21 or newer; not tested here).
- Few or no tags in results: normal. Many uploaders do not expose tags; report only what exists.
