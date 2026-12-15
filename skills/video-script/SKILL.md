---
name: "video-script"
description: "Write a long-form faceless voiceover video script for any topic: hook, chapters, TTS-clean voiceover, scene list, fact table, background prompts. Use before storyboarding or voiceover."
---

# Video script (any topic)

Writes the script for a faceless, voiceover-driven explainer or story video (8 to 25 minutes) on any subject: business, history, science, tech, trading, survival fiction. Output feeds the storyboard and render step and a TTS voice. Packaging (title, thumbnail, description) is the separate video-packaging skill. Style research from a reference channel is the separate video-style skill.

## Formats (borrow structure and pacing only; never copy another channel's wording, titles, jokes or story)
- **A. Entire History:** contrast hook, roadmap line by 0:30, chronological eras, each ends on a one-line takeaway, a callback word, humor, visual metaphors, recap, comment question. Fast (15 to 20 visual changes a minute), witty.
- **B. POV narrative:** second-person or close-third story, exact growing numbers, named chapters, same scene at open and close, fairness beats. Slower (10 to 12 changes a minute), calm. Use a fictional or composite person and frame numbers as "suppose".
- **C. Problem by problem:** hook flips calm to crisis in seconds, stakes as running numbers on screen, "first problem, second problem", each teaches one real fact, open loops, strong ending. Mid pace, tense.
- **D. Curiosity question:** the whole video answers one open question ("Why did X happen / survive / fail?"). Story-first cold open with one specific anecdote or number, then the question, then 4 to 8 chaptered sections, each answering part of it, a re-hook every 60 to 90 seconds, a payoff that ties back to the opening, a recap, a comment question and a next-video teaser.
Pick one as the spine, borrow at most one device from another. If unsure, ask.

## Step 1: Setup (ask once, at most 3 short questions, skip what is known)
1. Topic and the one-sentence promise.
2. Target length and format (A, B, C or D). A working title and thumbnail idea from video-packaging (concept mode) is the best target for the hook.
3. Facts, numbers or sources the user already has.
If unattended, take the most reasonable reading, say which, continue.

## Step 2: Facts first
- Research tools: vidIQ (channel voice, outliers, length check) is optional. If a vidIQ call fails or credits are short, do not stop and do not ask: switch to web search of YouTube and the open web (top videos on the topic, titles, descriptions, transcripts or captions where reachable) and carry on. Say once in the hand-over that vidIQ data was replaced by web search.
- Verify every date, number, name and event before drafting, using web search or the user's sources. Never write a figure or quote from memory; mark it [VERIFY] and list it.
- Any math (payoffs, compounding, statistics) is computed with code, not by hand.
- Fact table: claim, number, source (with URL), status. It also becomes the public sources list.
- Science, health, finance and history claims must match their sources; say "researchers suggest" where evidence is a hypothesis.
- Cast research: for each real person the video will show, find their widely known look from reputable sources (news and company pages) and, where image search is available, a few recent press photos of that named public figure (never anyone under 18). Pick ONE simple, distinctive trait they are consistently known for, a hairstyle or glasses, and match it to the styles the render engine supports. If nothing is distinctive, or the sources disagree, leave the trait blank. Record each proposal in a "Cast traits" section of fact-table.md with its source URL and status "proposed, owner to confirm". Do not describe faces, features or anything beyond that one trait.

## Step 3: Structure and voice
Word budget: runtime in minutes times about 150 words.
- Hook (0:00 to 0:30): a specific story, number or contrast, no greeting, no slow intro; payoff stated in one or two sentences; one-line roadmap.
- Body: 4 to 8 chapters, each one idea, one number or visual metaphor, one takeaway line. Chapter titles are short and usable as YouTube chapter names.
- Callback word or motif used at least three times. Humor beat every 30 to 60 seconds, never at the viewer's expense.
- A visual metaphor for every hard concept; plant a few Easter eggs that can reuse in the thumbnail.
- Subscribe ask at about 40 percent, one sentence tied to the story.
- Ending: recap 3 to 5 points, return to the opening image, one specific comment question, next-video cards line.
- Narration style: conversational, concrete, blunt, light humor; short sentences; open each chapter with a specific scene or fact rather than a statement of topic.
- Pacing: mark deliberate pauses with [PAUSE short] or [PAUSE long] in script.md so the voice step can vary gaps instead of uniform sentence gaps.

## Step 4: Honesty
- Default: no disclaimers, warnings or compliance lines inside the video; one disclaimer line in the description only, where the niche needs one (finance, health, legal).
- No promised outcomes; invented examples are framed as invented. Real people and companies: factual and sourced, no invented quotes or endorsements. Real people appear as labeled stylized stand-ins, never real faces, photos or logos, unless the owner approves. A real person the video covers factually may get ONE light caricature trait (a hairstyle OR glasses, simple stickman-style shape, never traced from a photo) so viewers can tell figures apart. The skill proposes the trait from the cast research in Step 2 and the owner confirms it before rendering. If the owner supplies a custom head image (a sprite) for a named person, that person uses it instead of a trait; the owner makes the image, the skill never generates or sources one, and the script only records the person as `sprite`. Unnamed or generic roles stay plain role-colored stand-ins. Every named person always carries an on-screen name label.
- Niche modules (apply only when the topic fits): trading and investing, show how it goes wrong and keep all math computed; science and health, cite studies and avoid medical advice; history, note hindsight bias once.

## Step 5: Output files
1. **script.md:** starts with a Cast table (same as cast.md below), then the full script with chapters and time targets. Voiceover as plain paragraphs. Visual cues on their own bracketed lines: [SCENE: ...], [CHARACTER: ...], [CHART: ...], [ON-SCREEN TEXT: ...], [SFX: ...], [PAUSE short|long], [RETENTION HOOK], [SUBSCRIBE ASK]. Shorts cuts: [SHORTS CLIP n START | length | hook | on-screen text] and [SHORTS CLIP n END | CTA]; 2 to 4 clips of 30 to 60 seconds that stand alone.
2. **voiceover.txt:** spoken text only, no brackets or symbols, numbers spelled as said, sentences under about 25 words, one paragraph per scene with a blank line between scenes.
3. **scene-list.md:** one row per scene: number, time window, first words, visual, on-screen number or text, sound effect, background id. Scenes 3 to 8 seconds (format A) or 5 to 12 (B, C, D).
4. **scene-prompts.md:** one block per unique background: id, location and time of day, mood and colors, key props (3 to 5), camera, characters present. Written so it can be pasted into an image generator or used as a spec for a code-drawn scene. No text in the image, no real people, no logos. Keep the bottom 20 percent quiet for captions.
5. **fact-table.md:** the fact table, the Cast traits section and any math appendix.
6. **cast.md:** a Markdown table with the columns `id | on-screen name | role color | trait`, one row per real or recurring character, exactly these four columns. `id` is the short key a scene uses for that character; `on-screen name` is the label drawn on the character; `role color` is a hex or palette color name (never green or red for people); `trait` is blank or one of `hair:<style>`, `glasses`, or `sprite:<file name>` (a head-only transparent PNG the owner supplies in the cast assets folder; it replaces the head on the standard body in every scene where the person appears, and the on-screen name label stays), using only styles the render engine supports. Fill trait with the proposal from the cast research; sources live in fact-table.md. The render step reads cast.md and fills each scene character's color, name label and trait; a scene's own values override the cast.

## Step 6: Checks
- Hook states the payoff inside 15 seconds; roadmap present.
- Every number is in the fact table with a source or marked VERIFY; math computed by code.
- Callback at least three times; subscribe ask near 40 percent; specific ending question.
- voiceover.txt reads cleanly aloud; word count matches the runtime budget.
- Cast table present in script.md and cast.md; every real person shown has an id, a name label, at most one trait with a source in fact-table.md, and no real face, photo or logo.
- No lines or structure copied from a reference channel.
Summarize in three lines: format, runtime estimate, open [VERIFY] items. List the proposed cast traits for the owner to confirm or change before rendering.

## Handoff
Next: owner confirms cast traits, then voice (voiceover.txt), visual assets (scene-prompts.md), storyboard and render (scene-list.md, cast.md), packaging with video-packaging. Never publish or upload.