---
name: "finance-video-packaging"
description: "Make title options, description, tags, chapters and a thumbnail brief for a faceless finance or business video, from its script or finished video. Use when choosing an angle or before publishing."
---

# Finance video packaging

Packaging earns the click; the first 30 seconds and the ending earn the watch. This skill makes the title, thumbnail, description, tags and chapters for a faceless finance, options, investing or business-history video. It never uploads or publishes anything.

## Two modes
- **Mode 1: Concept (before or while scripting).** Input: the topic and angle. Output: 3 to 5 working titles and one thumbnail concept. This is the promise the hook must pay off. Pass the chosen title and thumbnail idea to finance-explainer-script.
- **Mode 2: Final (after the script or finished video exists).** Inputs: script.md, scene-list.md, fact-table.md and, if the video is rendered, its real duration and transcript. Output: final title options, description, tags, chapters and thumbnail brief. Final titles must match what the video really delivers.
If the user does not say which mode, use Mode 2 when script files or a video exist, otherwise Mode 1.

## Research (when vidIQ tools are available)
- Look at 5 to 10 recent outliers in the same niche (vidiq_outliers) and the channel's own past titles before drafting.
- vidiq_generate_titles and vidiq_score_title for candidates; vidiq_score_thumbnail and vidiq_youtube_preview to check a draft beside real competitors; vidiq_generate_video_chapters when a transcript exists.
- Look at thumbnails as pictures (vidiq_get_images) before describing or critiquing them.
Without vidIQ, use web search and the user's reference channels.

## Titles
Write 5 variants, mark the one to use, give one line on why. Front-load the click-deciding words. About 40 to 70 characters, hard cap 100. Honest curiosity only: promise only what the video delivers. No ALL CAPS beyond one emphasized word, at most one emoji.
Patterns by format:
- **A, Entire History:** "The ENTIRE History of [Subject] in [N] Minutes". Make N the real runtime rounded to the nearest minute (an 11:01 video says 11; a 13:34 video says 14). A famous subject with search demand carries it.
- **B, POV narrative:** "POV: You Quietly [did something surprising] and [result]". A secret-win promise, one concrete outcome. Keep the outcome plausible and framed as a story.
- **C, Problem by problem:** a concrete situation or number, optionally a series name and an episode code, for example "[Series]: [Specific situation with a number] | S1E1". Specific stakes beat generic ones.
- **D, Curiosity question (best fit for story-led explainers):** "Why Did [Thing] [Happen or Survive]?" or "Why Didn't [Thing] Just Die?" or "How Did [Subject] Go From [A] to [B]?" One open question the viewer must have answered, a concrete subject, no hype words. Examples of the shape: "Why Did NVIDIA Almost Die Before It Won?", "Why Did Bitcoin Survive Every Crash?". Reference channel data (vidIQ, Dec 2026): this shape produced its 1.3M to 1.65M view videos. Pair it with a story-first cold open in the script.
Template caution: a repeatable template builds a series, but sameness can fade. Vary the subject, not the shape.

## Thumbnails (brief, one per title)
General rules: one focal subject, 3 words or fewer, readable at phone size, high contrast, one idea. Check against competitors in a preview.
- **A, Entire History:** the winning pattern in the reference channel is a fixed template: a cartoon figure on the left (arms crossed, light outline), a big serif title top right, the date range on the second line (for example "1886 to 2026"), a scene of the company's world filling the right side with 4 to 6 props that echo story details, a small logo top right, bright sky-blue background. Same layout every video. Their one off-template "it's over" crash thumbnail did far worse, so keep the template unless there is a reason.
- **B, POV narrative:** 2 to 3 words in yellow top left, a red arrow pointing to a simple character at a dark, lamp-lit desk, a screen showing one big number.
- **C, Problem by problem:** huge 2 to 3 word line in white or yellow, an alarmed character close up, scale behind it (a crowd, a chart, a countdown), a badge such as DAY 60 or an episode number.
- **D, Curiosity question:** a full-scene illustration filling the frame (a campfire-lit or dramatic setting with a clear focal prop), ONE expressive stickman or mascot reacting (shock, confusion, panic), and 1 to 3 giant hand-lettered ALL CAPS words in yellow with a thick dark outline at the top, usually the subject plus a question mark (for example "NVIDIA?", "WHY AI?", "CRASH?"). The thumbnail text is a short teaser and does NOT repeat the title; the title carries the full question. Saturated colors, high contrast, 16:9, readable at phone size. Use our own mascot and stylized stand-ins, never real faces or look-alikes. Keep the same lettering style and layout family across the series, vary the scene and prop.
Real people and brands: do not draw look-alikes of real people. Use symbolic props from the story and the topic name instead. Keep logos small or leave them out. Plant story Easter eggs from the script as props.
Output per thumbnail: layout description, exact text, color palette, the 4 to 6 props, and what to avoid. If an image tool is available, offer to generate; otherwise hand the brief to the image step.

## Description
Structure, in order:
1. **Hook (first 150 characters):** the video's promise in one or two lines, written for search and for the preview.
2. **What you'll see:** 3 to 5 short lines (what is covered) or a one-paragraph story summary.
3. **Sources:** a line linking the published sources list built from fact-table.md (document link). Skip if no sources list exists yet. For research-heavy videos also add a "RESEARCH & SOURCES" block listing each source as author or publisher, year, title and link (taken from fact-table.md); the reference channel does this and it builds trust.
4. **Chapters:** timestamps from scene-list.md or vidiq_generate_video_chapters, starting at 0:00, one line each, 5 to 18 entries.
5. **Disclaimer (one line):** "This content is for educational purposes only and is not financial advice." This is the only disclaimer the video carries. Add one honest line that the visuals and voice are AI-generated or AI-assisted, and turn on YouTube's altered or synthetic content label where it applies.
6. **Subscribe and about:** one subscribe line and a one-line channel promise.
7. **Hashtags:** 3 to 6, the first three most relevant, include the subject and the series or format name.
Make the first line and the chapters accurate to the final cut. Never invent numbers or claims that the video does not support.

## Tags
12 to 25 tags: the subject name, "history of [subject]", "[subject] documentary" or "[subject] explained", key people and events from the video, the strategy or concept terms, and 3 to 5 niche tags. Order from most to least specific.

## Checks before handing over
- Title promise matches the first 30 seconds and the real content; N-minutes number matches the real runtime.
- Thumbnail text 3 words or fewer; layout matches the format pattern; no real-person look-alikes.
- Description has hook line, chapters (if cut exists), disclaimer line and hashtags; every number appears in fact-table.md.
- Titles and thumbnail do not duplicate each other word for word; the thumbnail adds a different angle.
Then hand over: 5 titles (one marked), the thumbnail brief, the description, tags, chapters and anything still unverified.

## Notes on evidence
Patterns above come from three reference channels studied in vidIQ data (titles, thumbnails, descriptions and tags). View counts show what worked for them, not a guarantee. Re-check against fresh outliers in the niche before relying on a pattern.