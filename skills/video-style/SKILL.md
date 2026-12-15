---
name: "video-style"
description: "Analyze a reference YouTube channel or video from screenshots, a clip or vidIQ data and write a style guide mapped to our render engine presets. Use when we want a look similar to another channel."
---

# Video style analysis

Turns a reference channel or video into a style guide for our own videos. Reference FORMAT, look and pacing only. Never reuse the channel's scripts, titles, wording, footage, art, characters, mascot or voice, and never redraw one of its frames or characters.

## Inputs (use what is available, say what was not seen)
1. Channel data: vidiq_channel_search, vidiq_channel_stats, vidiq_channel_videos (popular and recent), vidiq_video_transcript. Say the credit cost first; videos cost more to watch (vidiq_video_watch). If credits are short or a call fails, do not stop: use web search of YouTube and the open web instead (channel page, popular and recent video titles, descriptions, any reachable captions or articles) and say what was not seen. Screenshots from the user remain the best source for the visual look.
2. Screenshots or a short clip supplied by the user (6 to 10 frames: opening, mid scenes, text overlays, ending). Free and enough for a first pass.
3. Optional: the user can run yt-dlp on their own PC for a low-quality copy, frames (ffmpeg fps=1/5) or auto captions. The workspace cannot reach YouTube.
Stills do not show motion, audio or cut rate; list these as not observed and verify locally.

## What to extract
- Channel snapshot: subscribers, views, video count, typical length, upload rate, top videos and title formula (vidIQ numbers are estimates).
- Character design: head, outline, eyes, mouth, body, how personality is shown (hair, props).
- Presenter or mascot use, intro and outro structure.
- Scenes: full-frame backgrounds vs flat, rendering (ink outlines, coloring, texture), palette and how it shifts with mood, set dressing, infographic moments (labels, arrows, charts).
- Captions: font, color, box, lines, position, phrase-by-phrase or word-by-word.
- Structure: chapters, hook, re-hooks, ending, end-screen cards, how they ask for subscribe or support.
- Thumbnail pattern (text, scene, character, colors) and title pattern, description structure (sources, chapters, AI disclosure).

## Output: style-reference.md (save to the project docs)
Sections: Purpose and legal note; Channel snapshot; Visual style; Thumbnail and title patterns; Description pattern; Mapping to our engine (which preset, which parts code-drawn vs generated backgrounds, what to animate, caption style); What we will NOT copy; Open items (motion, audio, cut rate to verify).

## Mapping notes
- Our engine presets: Character Explainer plus Colorful Hand-Drawn cover most story-led stickman styles.
- Code-drawn scenes (layered SVG or canvas) are free and animate well but look flatter than painted frames; generated backgrounds give the painted look and cost credits, so say the cost first.
- Prototype one 20 to 30 second opening in the new style and get approval before building a full video.
- Our mascot and cast are our own designs; real people appear only as labeled stand-ins.