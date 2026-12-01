# my-ai-skills

Reusable skills for Claude Code (and Claude chats). Each skill is a folder under `skills/` with a `SKILL.md`.

## Skills

| Skill | What it does |
| --- | --- |
| [`youtube-title-tag-research`](skills/youtube-title-tag-research/SKILL.md) | Research YouTube titles and tags for any channel or video idea with the official YouTube Data API (or pasted competitor data), analyse patterns, and lint draft titles. Read-only: it never uploads or posts. |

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
