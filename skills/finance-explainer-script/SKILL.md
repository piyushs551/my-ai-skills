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
Write these as separate files with exactly these names, so the video pipeline can take them in as one folder or zip:
1. **script.md**: the full script with chapters and timecode targets. Lay it out so the pipeline can read it: a `## Chapter title` heading before the first scene of each chapter, then one block per scene that opens with its own line `[SHOT 1 | 0:00 - 0:06]`, `[SHOT 2 | 0:06 - 0:13]` and so on (numbered from 1 with no gaps), then the spoken paragraph as plain text. Write `[PAUSE short]` or `[PAUSE long]` on its own line right after a sentence end or comma. Use no other headings between scenes, because a heading ends the block. Visual cues go in square brackets on their own line, using this vocabulary: [SCENE: ...], [CHARACTER: ...], [CHART: ...], [MATH OVERLAY: ...], [ON-SCREEN TEXT: ...], [SFX: ...], [RETENTION HOOK], [SUBSCRIBE ASK]. Mark Shorts cuts with [SHORTS CLIP n START | length | hook line | on-screen text] and [SHORTS CLIP n END | CTA]. Aim for 2 to 4 clips of 30 to 60 seconds that stand alone.
2. **voiceover.txt**: the spoken text only, no brackets, word for word the same as script.md. Write it for text-to-speech: spell numbers the way they are said ("one sixty-five oh five", "two thousand dollars"), no symbols or emoji, short sentences (under about 25 words), no parentheses, spell out unusual abbreviations on first use. One paragraph per scene, a blank line between scenes, so audio can be split per scene.
3. **scene-list.md**: Use a Markdown table with exactly this header, one row per voiceover paragraph, numbered from 1 with no gaps: `| # | Time Window | First Words | Visual | On-Screen | SFX | Background ID |`.
   - **Visual** names every character in the shot by cast `id`, for example `jensen and banker_1 at the counter`. If the owner supplies PNG figures, write `id:pose` with a pose from their manifest.
   - **On-Screen** is only what the viewer reads, never a note to the editor: plain text, or one of `card: TEXT`, `counter: $500`, `split-screen: LEFT | RIGHT`, `pill-tag: TEXT`, `stamp: TEXT`, `title-card: TEXT`, `ticker: TEXT`, `chart-bar: LABEL 10 | LABEL 20`, or `-` for nothing. Add `@"spoken words"` to show it when those exact words of that scene are said, and `; second beat @"spoken words": TEXT` for a second item. Avoid `grid`, `chart-line`, `typed-receipt` and `pointer-label` (each needs hand planning) and never use `speech-bubble` or `montage-flip`.
   - **SFX** is `-` or a sound from the library, spelled as here with spaces. Numbers and charts: counter, count up short, count up long, count down, number land, bar grow, chart reveal, progress fill, tick. Money: register, coins, clink, coin stack, coin spin, cash drawer, cash count, card tap, calculator. Desk and paper: keyboard typing, key press, enter key, click, paper, page turn, page rip, paper crumple, book close, flip, scribble, pen write, pen tick, highlighter, stamp, gavel. Doors and phone: door open, door close, door knock, door slam, doorbell, key lock, creak, phone ring, phone buzz, phone dial, message in. People: applause, crowd cheer, laugh, laugh awkward, ooh, ouch, cough, grunt, why, footsteps. Moves and hits: whoosh, whoosh short, pop, thud, chapter hit, riser, rise, low note, drumroll. Mood: ding, chime, sparkle, fanfare, sad, sad trombone, buzzer, beep, boing, squish, record scratch, glass crack, shutter, crickets, clock tick, hum, wind, power up, power down.
   - **Background ID** starts with `bg_` and is spelled the same in scene-prompts.md.

   This is the handoff to storyboard and render. Keep scenes to about 3 to 8 seconds for format A, 5 to 12 for B and C.
4. **scene-prompts.md**: one block per unique background. Start each block with the heading `### bg_name` and a `Location:` line. Where the story allows, use the exact words of one ready-made drawn location in the id or the Location line so the scene needs no hand planning: lemonade stand, kitchen, studio stage, classroom, neighbourhood street, data centre outside, server hall, chip showroom, power station, trench, construction site, railway, glass office, trading floor, rocket pad, government mansion, town hall, bank front, vault, shop front, cafe, living room, closed shop. Each block covers location and time of day, mood, 3 to 5 key props and who is there. No text in the picture, no real people, no logos.
5. **fact-table.md**: the fact table with an http(s) source URL in every row that has a number, date or quote, the source of each cast trait, and any math appendix.
6. **cast.md**: a Markdown table with exactly the columns `id | on-screen name | role color | trait`, one row per recurring character. `id` is the short key scenes use: lowercase letters, digits, `-` or `_`, no backticks, and not a word that turns up in other scene text (use `banker_1`, not `bank`); `on-screen name` is the label drawn on the character; `role color` is a six-digit hex or words ending in one of purple, gray, navy, blue, orange, brown, charcoal, teal, yellow, white, cream (never green or red for people). `trait` is one or two of the traits below separated by `;` (hair counts as one), for example `hair:messy:black; glasses`. It may not be empty: a plain character gets `hair:side`. The engine draws only these and stops on anything else, so never invent a style, color word or trait name:

   | Trait | Form | Allowed values |
   | --- | --- | --- |
   | Hair | `hair:<style>[:<colour>]` | styles: messy, side, bun, cap, long, bald. Colours: black, brown, gray, blonde, white or a six-digit hex, for a cap too |
   | Face | `glasses`, `sunglasses`, `beard`, `mustache` | no colour may be added; beard and mustache take the hair colour |
   | Clothing | `tie`, `bowtie`, `hat`, `jacket`, `vest`, each with an optional `:<colour>` | black, brown, gray, blonde, white, purple, navy, blue, orange, charcoal, teal, yellow, cream or a six-digit hex; never green or red |
   | Head picture | `sprite:<file name>` | a head-only transparent `.png` the owner supplies in `sprites/`; always alone in the cell, and only when the file exists |

   Not allowed together: more than two traits, the same kind twice, glasses with sunglasses, tie with bowtie, jacket with vest, hat with `hair:cap` or `hair:bun`, a sprite with anything else. Two members may not have the same color and the same traits. Map a look the engine lacks to the nearest allowed one (short, curly, spiky or buzz cut hair: `hair:messy` or `hair:side`; dark: black or brown; suit: `jacket` or `tie`) and say so in the hand-over.

   List the traits for the owner to confirm before rendering.

## Step 6: Checks before handing over
- Hook states the payoff inside 15 seconds; roadmap line present (format A).
- Every number is in the fact table with a source or marked VERIFY. Math was computed by code.
- Callback word appears at least three times. Subscribe ask near 40 percent. Ending question is specific.
- No promises of returns; no disclaimer lines in the video text.
- voiceover.txt has no brackets or symbols and reads cleanly aloud; word count matches the runtime budget.
- Pipeline fit: script.md scene blocks, voiceover.txt paragraphs and scene-list.md rows are the same count in the same order; every id in a Visual cell is in cast.md; every trait, on-screen device and sound is on the lists in Step 5; every time cue is spoken in its own scene; every background id has a block in scene-prompts.md. If the trading-channel-videos repo is in this session, prove it with `python pipeline/run_video.py <slug> --from <folder or zip>` (plans only, makes no voice or video) and fix what it reports. If it is not, say the plan check has not been run.
- No lines or structure copied from a reference channel.
Then summarize in three lines: format used, runtime estimate, and any [VERIFY] items left.

## Handoff
Tell the user the next steps: storyboard and render (scene-list.md), voice (voiceover.txt), then packaging with finance-video-packaging (script.md, scene-list.md and fact-table.md are its inputs). The package goes in as one folder or zip: `python pipeline/run_video.py <slug> --from <folder or zip>` in the trading-channel-videos repo takes it in, plans the scenes and stops at each approval. Do not publish or upload anything.
