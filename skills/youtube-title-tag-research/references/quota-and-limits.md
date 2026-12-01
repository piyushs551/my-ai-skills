# YouTube Data API: quota and limits

These figures are from memory of Google's documentation. Check the current numbers in Google's YouTube Data API quota documentation before depending on them.

- A Google Cloud project gets a default daily quota of 10,000 units, reset daily.
- `search.list` costs 100 units per call and returns at most 50 results.
- `videos.list`, `channels.list` and `playlistItems.list` cost 1 unit per call (up to 50 ids per call for videos and channels).
- Public tags (`snippet.tags`) are returned only when the uploader set them and left them public. Many videos have none, so tag statistics describe only the videos that expose tags.
- Subscriber counts can be hidden by the channel; the script records `null` rather than guessing.
- Titles are limited to 100 characters by YouTube. Search and suggested surfaces may show fewer.

A typical run (3 queries, 25 results each, outlier check on 15 channels) is about 350 units, so about 3 such runs a day on the default quota. Run `node scripts/ytresearch.mjs quota` for an estimate and `--dry-run` on `search` to see the plan before any call is made. The script stops at `--max-units` (default 600).

How to get a key: Google Cloud console, create a project, enable YouTube Data API v3, create an API key, restrict it to that API. Put it in the `YT_API_KEY` environment variable. Never paste a key into chat, a file in the repo, or a prompt.
