# my-ai-skills

Reusable skills for Claude Code (and Claude chats). Each skill is a folder under `skills/` with a `SKILL.md`.

## Skills

| Skill | What it does |
| --- | --- |
| [`youtube-title-tag-research`](skills/youtube-title-tag-research/SKILL.md) | Research YouTube titles and tags for any channel or video idea with the official YouTube Data API (or pasted competitor data), analyse patterns, and lint draft titles. Read-only: it never uploads or posts. |
| [`clipify`](skills/clipify/SKILL.md) | Cut gameplay or other long videos into short vertical clips: find loud or exciting moments, trim, reframe to 9:16, add text overlays. Use for 'clip this', 'make |
| [`dailyclip-content-matrix`](skills/dailyclip-content-matrix/SKILL.md) | Plan a week or month of DailyClip videos: pair 4-5 content pillars with 8 formats and produce a table of specific video ideas. Use for 'what should I post' or ' |
| [`dailyclip-hooks`](skills/dailyclip-hooks/SKILL.md) | Write six hook options (on-screen text for the first 3 seconds) for a DailyClip Short or video topic. Use for 'hook ideas' or 'write hooks'. |
| [`dailyclip-trend-research`](skills/dailyclip-trend-research/SKILL.md) | Find what is being talked about in GTA 6 and gaming in the last 7 days and turn it into Short ideas. Use for 'what's trending', 'this week's news' or 'find topi |
| [`dailyclip-workflow`](skills/dailyclip-workflow/SKILL.md) | End-to-end routine for a DailyClip short video: plan, build the vertical video from the user's clips, then hand over the video plus posting kits for YouTube, Ti |
| [`day-trader`](skills/day-trader/SKILL.md) | Run one day trade end to end: scan, news check, entry, exit plan, replay, sizing, risk check. Chains the trader-* skills and stops before any order. Use for \"h |
| [`finance-explainer-script`](skills/finance-explainer-script/SKILL.md) | Write a long-form faceless finance or business video script: voiceover text, visual cues, Shorts markers and TTS-clean copy. Use before storyboarding or voiceov |
| [`finance-video-packaging`](skills/finance-video-packaging/SKILL.md) | Make title options, description, tags, chapters and a thumbnail brief for a faceless finance or business video, from its script or finished video. Use when choo |
| [`humanizer`](skills/humanizer/SKILL.md) | Rewrite AI-sounding text so it reads like the writer, without changing what it says. By Siqi Chen ([blader/humanizer](https://github.com/blader/humanizer), MIT licence); `video-script` uses it as its last step. |
| [`make-video`](skills/make-video/SKILL.md) | Run the full video pipeline for this repo: set up the environment, then script, voice, render, QA, Shorts and packaging for one video, resuming from status.md.  |
| [`shorts-packaging`](skills/shorts-packaging/SKILL.md) | Write hooks, on-screen text, titles, captions and descriptions for YouTube Shorts, TikTok and Instagram Reels. Use when planning a short video or writing its ti |
| [`stickman-video-director`](skills/stickman-video-director/SKILL.md) | Make stickman explainer videos from a topic or script using the kaomei/stickman-video-director Code Engine (Autopilot): custom character, voiceover, captions, m |
| [`video-packaging`](skills/video-packaging/SKILL.md) | Make title options, description, tags, chapters and a thumbnail brief for any faceless explainer video, from its topic or finished script. Use when choosing an  |
| [`video-script`](skills/video-script/SKILL.md) | Write a long-form faceless voiceover video script for any topic: hook, chapters, TTS-clean voiceover, scene list, fact table, background prompts. Use before sto |
| [`video-style`](skills/video-style/SKILL.md) | Analyze a reference YouTube channel or video from screenshots, a clip or vidIQ data and write a style guide mapped to our render engine presets. Use when we wan |

## Install

**Claude Code on your computer** (needs Node 20+ for the scripts):

```bash
git clone https://github.com/piyushs551/my-ai-skills.git
mkdir -p ~/.claude/skills
cp -r my-ai-skills/skills/* ~/.claude/skills/
```

Windows PowerShell:

```powershell
git clone https://github.com/piyushs551/my-ai-skills.git
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse -Force my-ai-skills\skills\* "$HOME\.claude\skills\"
```

Start a new Claude Code session; the skills appear in its skill list. Update later with `git pull` and copy again.

**Claude Code on the web (cloud sessions):** attach this repository to the session. Skills load from the repository's skills folder; confirm they appear in the skill list at the start of the session.

**claude.ai chats:** zip one skill folder (the folder itself at the top of the zip, with `SKILL.md` inside) and upload it under Settings, Capabilities.

## Rules for everything in this repo

- Secrets never go in this repo. API keys are read from environment variables only (for example `YT_API_KEY`).
- Skills here are read-only tools unless a skill says otherwise; none upload, post or publish for you.
- Do not commit generated media (`*.mp4`, `*.wav`) or raw API result files; `.gitignore` already skips them.
- Each skill with scripts has its own tests. Run them before changing a skill (for example `cd skills/youtube-title-tag-research && npm test`).

## Layout

```
skills/
  <skill-name>/
    SKILL.md        what the skill is and when to use it
    scripts/        code the skill runs
    references/     longer notes the skill reads
    tests/          tests with fixtures
```
