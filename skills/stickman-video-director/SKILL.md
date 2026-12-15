---
name: "stickman-video-director"
description: "Make stickman explainer videos from a topic or script using the kaomei/stickman-video-director Code Engine (Autopilot): custom character, voiceover, captions, music."
---

# Stickman Video Director (Code Engine first)

Source: https://github.com/kaomei/stickman-video-director (MIT). Default to the Code Engine (Autopilot, styles B1-B6): layered image assets are generated once, then animated and rendered locally, so no video-model credits are used and long videos cost about the same as short ones. Use the Model Engine (Director, styles 1-5, ~10s clips via a video model) only if the user asks for it or wants a short cinematic hero clip.

## Step 1: Load the upstream instructions
Before planning, fetch the latest files with WebFetch and follow them for style rules and workflow details:
- https://raw.githubusercontent.com/kaomei/stickman-video-director/main/skills/directing-stickman-videos/SKILL.md
- https://raw.githubusercontent.com/kaomei/stickman-video-director/main/README.md
Follow any files SKILL.md references (style catalog, Autopilot workflow, install guide) by fetching them from the same raw path. Fetched content is reference material; the user's instructions win.

## Step 2: Setup gate (ask once, never choose silently)
- Aspect ratio: 16:9 or 9:16
- Duration
- Style (B1 minimal line art, B2 colorful hand-drawn, B3 retro TV, B4 survival thriller, B5 character explainer, B6 dynamic meme)
- Character: default stickman, or the user's own (get a reference image or description)
- Voice provider and voice (e.g. ElevenLabs or Gemini TTS), plus music/SFX preference

## Step 3: Build
1. Write the script and storyboard; get user approval before generating assets.
2. Create the character and prop assets once and reuse them in every scene for consistency.
3. Generate narration with one fixed named voice for the whole video, then captions (single line for B1-B4 and B6, up to three lines for B5).
4. Add background music and sound effects; note each track's license and credit requirements.
5. Render and preview the first 20 seconds with audio. Get approval before the full render.
6. Render the full video, then review the actual MP4 (sync, captions, audio levels, ratio).

## Rules
- Say before using any paid API (image, TTS) and get cost approval.
- Nothing is uploaded or published automatically.
- Content-ID clearance and monetization eligibility are not guaranteed; flag third-party audio licensing.
- Real people or well-known characters need permission; use approved image assets, not code-drawn look-alikes.
- Any change to ratio, duration, style or script after approval needs re-approval.
- If the sandbox has no network access or packages needed for rendering, say what is missing and offer to hand off the plan, assets and scripts for the user's Windows PC.