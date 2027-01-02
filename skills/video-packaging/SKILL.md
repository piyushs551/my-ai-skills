---
name: "video-packaging"
description: "Make title options, description, tags, chapters and a thumbnail brief for any faceless explainer video, from its topic or finished script. Use when choosing an angle or before publishing."
---

# Video packaging (any topic)

Packaging earns the click; the first 30 seconds and the ending earn the watch. Makes the title, thumbnail, description, tags and chapters for a faceless explainer or story video on any subject. Never uploads or publishes.

## Two modes
- **Mode 1, Concept (before or while scripting):** input topic and angle; output 3 to 5 working titles and one thumbnail concept. This is the promise the hook must pay off; pass it to video-script.
- **Mode 2, Final (after the script or video exists):** inputs script.md, scene-list.md, fact-table.md and, if rendered, real duration and transcript. Output final titles, description, tags, chapters, thumbnail brief. Titles must match what the video delivers.
If the mode is not stated, use Mode 2 when script files or a video exist, otherwise Mode 1.

## Research (when vidIQ tools are available)
Look at 5 to 10 recent outliers in the niche (vidiq_outliers) and the channel's own past titles; use vidiq_generate_titles and vidiq_score_title for candidates; vidiq_score_thumbnail and vidiq_youtube_preview to compare a draft beside competitors; vidiq_generate_video_chapters when a transcript exists. View thumbnails as pictures (vidiq_get_images) before critiquing. If vidIQ is missing, a call fails or credits are short, do not stop or ask: use web search of YouTube and the open web instead (recent top videos in the niche, their titles and thumbnails, the reference channels, search suggestions) and say once in the hand-over that web search replaced vidIQ. Do not spend paid credits without saying the cost.

## Titles
Write 5 variants, mark the one to use, one line on why. Front-load the click-deciding words. About 40 to 70 characters, hard cap 100. Honest curiosity only. No ALL CAPS beyond one emphasized word, at most one emoji.
- **A, Entire History:** "The ENTIRE History of [Subject] in [N] Minutes" (N = real runtime rounded). Needs a famous subject.
- **B, POV narrative:** "POV: You Quietly [did something surprising] and [result]". Plausible outcome, framed as a story.
- **C, Problem by problem:** a concrete situation or number, optional series name and episode code. Specific stakes beat generic ones.
- **D, Curiosity question:** "Why Did [Thing] [Happen or Survive]?" / "Why Didn't [Thing] Just Die?" / "How Did [Subject] Go From [A] to [B]?". One open question, concrete subject, no hype words. In reference-channel data this shape produced the biggest hits; the topic still does most of the work.
Vary the subject, not the shape, to avoid sameness.

## Thumbnails (brief, one per title)
General: one focal subject, 3 words or fewer, readable at phone size, high contrast, one idea, 16:9; thumbnail text does not repeat the title word for word. Check against competitors in a preview.
- **A:** fixed series template: character left, big serif title, date range, scene filling the right with 4 to 6 echoing props, small logo, bright background; keep the layout every video.
- **B:** 2 to 3 yellow words top left, red arrow to a simple character at a dark lamp-lit desk, a screen with one big number.
- **C:** huge 2 to 3 word line, alarmed close-up character, scale behind it (crowd, chart, countdown), badge such as DAY 60.
- **D:** full-scene illustration filling the frame (dramatic setting with a clear focal prop), ONE expressive character reacting, 1 to 3 giant hand-lettered ALL CAPS words in yellow with a thick dark outline at the top, usually the subject plus a question mark. Teaser text, not the full title. Saturated colors, same lettering family across the series, vary scene and prop.
Real people and brands: no look-alikes; use stand-ins and symbolic props; logos small or omitted. Plant story Easter eggs as props.
### Thumbnail step: pick a style, generate, review
**1. Pick from the style gallery.** Browse https://doorlessai.github.io/explainer-video/#thumbnails (133 styles). The page loads with scripts, so open it in a browser, or clone github.com/doorlessai/explainer-video and look at `docs/thumbnails/covers/NNN-slug.jpg`, with names and sample hooks in `docs/thumbnails/cases.js`. View the covers as pictures. Shortlist 2 or 3 whose idea fits the video's one main fact, and name them by number. Borrow the idea and layout only; never copy their artwork, characters or wording. Skip a style the channel used in its last video.

**2. Give the user a Gemini prompt.** By default describe the video, not the finished picture, so Gemini can surprise us. Do not attach a draft, or it will copy it. Fill in this template:
```
I need a YouTube thumbnail for a video about [subject].
TITLE: [title]
VIDEO IDEA: [4 to 6 plain sentences with the most surprising real facts and the one lesson]
AUDIENCE: [who they are and what they are not]
FEELING: [for example shock, then curiosity]
Give me 4 very different thumbnail concepts, each with its own visual idea and no more than 5 words of text. Don't repeat the title in the thumbnail. Each one must be easy to understand at phone size. Make them 16:9, bold and high contrast.
```
Write an exact-layout prompt only when the user asks for one.

**3. Review what comes back.** When the user sends pictures, rank them in a short table: what works, what doesn't. Shrink each to 336x189 and 168x94 and look at it. Check:
- Is it understood in one second without the title?
- Is every number spelled right, in fact-table.md, and next to the thing it describes?
- One main idea, no clutter, nothing touching the text, bottom right corner clear for the video length.
- Strong contrast at small size (red text on a red glow fades).
- No real logos, no copied characters.
- Different from the channel's last thumbnail.

**4. Fix and test.** Pick one winner and one A/B version that tests a different idea, not just a different color. For each, give a short Gemini edit prompt that says what to change and to keep everything else the same.

Thumbnail text may be up to 5 words when it includes a number. This is the one exception to the 3-word rule. Do not use vidIQ for this step unless the user asks.

Output per thumbnail: layout, exact text, palette, 4 to 6 props, what to avoid, plus a ready-to-paste image-generator prompt for the background (no text in the image). If an image tool is available, offer to generate and say the cost first.

## Description
In order:
1. Hook (first 150 characters): the promise in one or two lines.
2. What you'll see: 3 to 5 short lines or a one-paragraph summary.
3. RESEARCH & SOURCES: each source as author or publisher, year, title, link, taken from fact-table.md. Skip if there are none.
4. Chapters: timestamps from scene-list.md or vidiq_generate_video_chapters, starting 0:00, named, 5 to 18 entries.
5. Disclaimer (one line) where the niche needs one (finance, health, legal), e.g. educational use, not advice. It is the only disclaimer; none goes in the video.
6. AI disclosure: one honest line that visuals and voice are AI-generated or AI-assisted; turn on YouTube's altered or synthetic content label where it applies.
7. Subscribe line and one-line channel promise.
8. Hashtags: 3 to 6, first three most relevant.
First line and chapters must match the final cut. Never invent numbers or claims the video does not support.

## Tags
12 to 25: the subject, "history of [subject]" or "[subject] explained", key people and events, concept terms, 3 to 5 niche tags; most to least specific.

## Checks
- Title promise matches the first 30 seconds and real content; any N-minutes number matches runtime.
- Thumbnail text 3 words or fewer, or up to 5 with a number; it passed the Thumbnail step review; layout matches the pattern; no real-person look-alikes; text does not duplicate the title.
- Description has hook, sources, chapters, disclaimer where needed, AI line, hashtags; every number is in fact-table.md.
Then hand over: 5 titles (one marked), thumbnail brief with generator prompt, description, tags, chapters, anything unverified.

## Evidence note
Patterns come from reference channels studied in vidIQ data. Views show what worked for them, not a guarantee; re-check against fresh outliers.
