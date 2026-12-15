---
name: "finance-explainer-script"
description: "Write a long-form faceless finance or business video script: voiceover text, visual cues, Shorts markers and TTS-clean copy. Use before storyboarding or voiceover."
---

# Finance explainer script

Writes the script for a faceless, voiceover-driven finance, options, investing or business video (8 to 20 minutes). Output feeds a storyboard and render step (for example stickman-video-director) and a free TTS voice (edge-tts). Packaging (title, description, thumbnail) is a separate skill: finance-video-packaging.

## Reference formats (borrow structure and pacing only)
Never copy another channel's wording, titles, jokes or story. Use the shape, then write original content.
- **A. Entire History** (business-history style): contrast hook, roadmap line by 0:30, chronological eras, each era ends on a one-line takeaway, a callback word, humor, visual metaphors, principles recap, comment question that sources the next topic. Fast: about 15 to 20 visual changes a minute. Witty tone.
- **B. POV narrative** (quiet-wealth story style): second-person or close-third story, exact growing numbers, named chapters, same scene at open and close, fairness beats so it stays credible. Slower: about 10 to 12 changes a minute. Calm tone.
- **C. Problem by problem** (survival-story style): hook flips calm to crisis in seconds, stakes as running numbers on screen, "first problem, second problem" structure where each problem teaches one real fact, open loops, strong ending beat. Mid pace, tense tone.
Pick one as the spine, borrow at most one device from another. If unsure, ask.

## Choosing the format
Start from the video's one-sentence promise:
- "Here's the story of [company, person or event]" -> **A (Entire History).** Best for search traffic and reach. Needs a known subject with a start-to-now timeline and heavy fact research. Fast and funny.
- "Here's what happens to someone who does [habit or decision]" -> **B (POV narrative).** Best for retention and emotional pull, longest runtime (15 to 22 minutes). Uses a fictional or composite person, so frame numbers as "suppose" or "let's say" and never present the story as a real person's.
- "Here's how [strategy] goes wrong and how to handle it" -> **C (Problem by problem).** Best for teaching risk and mechanics (options, trading mistakes). Numbers run on screen like a counter. Mid pace, tense tone.
Quick tie-breakers: a famous name with built-in search demand -> A. A mindset or habit lesson -> B. A strategy with several failure points -> C. Mixing is fine: for example A as the spine with one recurring character (a B device) holding shares through each era.

## Step 1: Setup (ask once, at most 3 short questions, skip what the user already said)
1. Topic and angle (the one-sentence promise of the video).
2. Target length and format (A, B or C).
3. Any facts, numbers or sources the user already has.
If unattended, choose the most reasonable reading, say which at the top, and continue. If finance-video-packaging is available, a working title and thumbnail idea set before scripting is a useful target for the hook.

## Step 2: Facts first
- Gather and verify every date, price, percentage and event before drafting. Use web search or the user's sources. If vidIQ tools are available, call vidiq_before_scripts_outlines_and_edits first for channel voice and a word budget.
- Never write a price, return, date or quote from memory. If unverified, mark it [VERIFY] and list it in the fact table.
- Option or investing math (payoffs, breakevens, compounding) is computed with code, not by hand. Put the working in the appendix.
- Keep a fact table: claim, number, source (with URL), status (verified or VERIFY). It also becomes the sources list linked in the video description.
- Historical success stories are hindsight; say so once where it matters.

## Step 3: Structure
Target runtime in minutes times about 150 spoken words per minute for the voiceover word budget. If vidIQ's length-check tool is available, use it on the finished voiceover before stating the length.
- **Hook (0:00 to 0:30):** a contrast or surprise that states the payoff in one or two sentences. No greeting, no logo, no slow intro. Then a one-line roadmap.
- **Body:** 4 to 8 sections. Each section: one idea, one number or visual metaphor, one takeaway line. A re-hook line every 60 to 90 seconds ("here's the funny part", "but here's the catch").
- **Callback:** choose one word or motif early and return to it at least three times.
- **Humor:** a light beat every 30 to 60 seconds. Self-deprecating or situational, never at the viewer's expense.
- **Visual metaphor for every hard concept** (time decay as a melting ice cube, compounding as a snowball). Name it in the visual cue.
- **Easter eggs:** plant a few small visual details (a prop, a number, a detail from the story) that can also appear in the thumbnail.
- **Subscribe ask** at about 40 percent of runtime, one sentence, tied to the story.
- **Ending:** recap the 3 to 5 principles, return to the opening image or word, one specific comment question that lets viewers pick the next topic.

## Step 4: Honesty basics (nothing legal in the video)
- No disclaimers, warnings or compliance lines inside the video, spoken or on screen. The only disclaimer lives in the video description, which finance-video-packaging drafts.
- Do not promise returns or guaranteed outcomes; frame made-up numbers naturally ("suppose", "let's say") and do not imply a real trade was placed.
- Real people and companies: factual and sourced. No invented quotes or private details.
- Options videos: show how it goes wrong (time decay, volatility crush, timing) as part of the lesson.

## Step 5: Output files
Write these as separate files:
1. **script.md**: the full script with sections and timecode targets. Voiceover lines are plain paragraphs. Visual cues go in square brackets on their own line, using this vocabulary: [SCENE: ...], [CHARACTER: ...], [CHART: ...], [MATH OVERLAY: ...], [ON-SCREEN TEXT: ...], [SFX: ...], [RETENTION HOOK], [SUBSCRIBE ASK]. Mark Shorts cuts with [SHORTS CLIP n START | length | hook line | on-screen text] and [SHORTS CLIP n END | CTA]. Aim for 2 to 4 clips of 30 to 60 seconds that stand alone.
2. **voiceover.txt**: the spoken text only, no brackets. Write it for text-to-speech: spell numbers the way they are said ("one sixty-five oh five", "two thousand dollars"), no symbols or emoji, short sentences (under about 25 words), no parentheses, spell out unusual abbreviations on first use. One paragraph per scene, a blank line between scenes, so audio can be split per scene.
3. **scene-list.md**: one row per scene: number, time window, voiceover first words, visual, number or text on screen, sound effect. This is the handoff to storyboard and render. Keep scenes to about 3 to 8 seconds for format A, 5 to 12 for B and C.
4. **fact-table.md**: the fact table with source URLs and any math appendix.

## Step 6: Checks before handing over
- Hook states the payoff inside 15 seconds; roadmap line present (format A).
- Every number is in the fact table with a source or marked VERIFY. Math was computed by code.
- Callback word appears at least three times. Subscribe ask near 40 percent. Ending question is specific.
- No promises of returns; no disclaimer lines in the video text.
- voiceover.txt has no brackets or symbols and reads cleanly aloud; word count matches the runtime budget.
- No lines or structure copied from a reference channel.
Then summarize in three lines: format used, runtime estimate, and any [VERIFY] items left.

## Handoff
Tell the user the next steps: storyboard and render (scene-list.md), voice (voiceover.txt), then packaging with finance-video-packaging (script.md, scene-list.md and fact-table.md are its inputs). Do not publish or upload anything.