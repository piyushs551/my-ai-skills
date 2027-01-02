---
name: "video-script"
description: "Write a long-form faceless voiceover video script for any topic: hook, chapters, TTS-clean voiceover, scene list, fact table, background prompts. Use before storyboarding or voiceover."
---

# Video script (any topic)

Writes the script for a faceless, voiceover-driven explainer or story video (8 to 25 minutes) on any subject: business, history, science, tech, trading, survival fiction. Output feeds the storyboard and render step and a TTS voice. Packaging (title, thumbnail, description) is the separate video-packaging skill. Style research from a reference channel is the separate video-style skill.

## Formats (borrow structure and pacing only; never copy another channel's wording, titles, jokes or story)

* **A. Entire History:** contrast hook, roadmap line by 0:30, chronological eras, each ends on a one-line takeaway, a callback word, humor, visual metaphors, recap, comment question. Fast (15 to 20 visual changes a minute), witty.
* **B. POV narrative:** second-person or close-third story, exact growing numbers, named chapters, same scene at open and close, fairness beats. Slower (10 to 12 changes a minute), calm. Use a fictional or composite person and frame numbers as "suppose".
* **C. Problem by problem:** hook flips calm to crisis in seconds, stakes as running numbers on screen, "first problem, second problem", each teaches one real fact, open loops, strong ending. Mid pace, tense.
* **D. Curiosity question:** the whole video answers one open question ("Why did X happen / survive / fail?"). Story-first cold open with one specific anecdote or number, then the question, then 4 to 8 chaptered sections, each answering part of it, a re-hook every 60 to 90 seconds, a payoff that ties back to the opening, a recap, a comment question and a next-video teaser.

Pick one as the spine, borrow at most one device from another. If unsure, ask.

## Step 1: Setup (ask once, at most 3 short questions, skip what is known)

1. Topic and the one-sentence promise.
2. Target length and format (A, B, C or D). Before scripting, settle the title and thumbnail idea with video-packaging (concept mode): its "Thumbnail step" has the style gallery, the Gemini prompt and the review checklist. Skip this if the user already has them. The hook must then pay off the thumbnail: say its number or claim within the first 15 seconds, using exactly the same figure.
3. Facts, numbers or sources the user already has.

If unattended, take the most reasonable reading, say which, continue.

## Step 2: Facts first

* Research tools: vidIQ (channel voice, outliers, length check) is optional. If a vidIQ call fails or credits are short, do not stop and do not ask: switch to web search of YouTube and the open web (top videos on the topic, titles, descriptions, transcripts or captions where reachable) and carry on. Say once in the hand-over that vidIQ data was replaced by web search.
* Verify every date, number, name and event before drafting, using web search or the user's sources. Never write a figure or quote from memory; mark it [VERIFY] and list it.
* Any math (payoffs, compounding, statistics) is computed with code, not by hand.
* Fact table: claim, number, source (with URL), status. It also becomes the public sources list.
* Status key: VERIFIED only when two independent sources agree or one primary source (company filing or press release, exchange or government notice) supports the claim. A single blog or news summary is CHECK. A claim whose cited source does not contain it is wrong until fixed.
* For every named person, confirm their current role and employer with a dated source before writing it. Never rely on a past title.
* Science, health, finance and history claims must match their sources; say "researchers suggest" where evidence is a hypothesis.
* Cast and stickman traits: every stickman character in the video and thumbnail gets a distinct visual trait so viewers can tell them apart. Use only the traits listed under cast.md in Step 5, one or two per character; the pipeline stops on any other. For named public figures (never anyone under 18), check reputable sources (news and company pages) for a well-known hairstyle, glasses, facial hair, hat or clothing trait, respect any previously confirmed trait for that character (for example, keeping a confirmed trait such as `hair:messy:black` unless explicitly changed), and record each proposal in a "Cast traits" section of fact-table.md with its source URL and status "proposed, owner to confirm" (or "confirmed"). Keep descriptions concise and engine-compatible without detailed facial features or photo tracing. For unnamed or non-famous stickman characters, assign one or two supported traits and a role color so every stickman looks distinct.

## Step 3: Structure and voice

Word budget: runtime in minutes times about 150 words (for example, a 10-minute runtime requires roughly 1,500 spoken words; match word count to the claimed runtime so chapters are full rather than sparse).

* Hook (0:00 to 0:30): a specific story, number or contrast, no greeting, no slow intro; payoff stated in one or two sentences; one-line roadmap. Build sequential curiosity loops ("open loops" answered one after another) so viewers stay to get each answer. Do not name public figures in the hook unless they have sourced facts in the script and will not create clickbait or ad-suitability risk.
* Body: 4 to 8 chapters, each one idea, one number or visual metaphor, one takeaway line. Chapter titles are short and usable as YouTube chapter names.
* Callback word or motif used at least three times. Humor beat every 30 to 60 seconds, never at the viewer's expense.
* A visual metaphor for every hard concept; plant a few Easter eggs that can reuse in the thumbnail.
* Subscribe ask at about 40 percent, one sentence tied to the story.
* Ending: recap 3 to 5 points, return to the opening image, one specific comment question, next-video cards line.
* Narration style: conversational, concrete, blunt, light humor; short sentences; open each chapter with a specific scene or fact rather than a statement of topic.
* Pacing: mark deliberate pauses with [PAUSE short] or [PAUSE long] in script.md so the voice step can vary gaps instead of uniform sentence gaps.

## Step 4: Honesty

* Default: no disclaimers, warnings or compliance lines inside the video; one disclaimer line in the description only, where the niche needs one (finance, health, legal).
* No promised outcomes; invented examples are framed as invented. Real people and companies: factual and sourced, no invented quotes or endorsements. Real people appear as labeled stylized stand-ins, never real faces, photos or logos, unless the owner approves. A real person the video covers factually may get one or two supported stickman traits (the list under cast.md in Step 5, never traced from a photo) so viewers can tell figures apart. Honor confirmed traits across revisions, include a source URL for each proposed trait in fact-table.md, and get owner confirmation before rendering. If the owner supplies a custom head image (a sprite) for a named person, that person uses it instead of any other trait; the owner makes the image, the skill never generates or sources one, and the script only records the person as `sprite:<file name>`. Unnamed or generic roles get one or two supported traits and role colors. Every named person always carries an on-screen name label. Do not name figures (such as political or high-risk figures) solely for clickbait or where they add ad-monetization risk without sourced role facts in the script. Avoid overused reference title patterns (such as "Explained Like You Are 5").
* Niche modules (apply only when the topic fits): trading and investing, show how it goes wrong and keep all math computed; science and health, cite studies and avoid medical advice; history, note hindsight bias once.

## Step 5: Output files

Generate and deliver the output files at the end (packaged in a `.zip` archive when file generation is available, alongside clear section previews in chat, with exactly the file names below and only the latest version of each), ensuring a single canonical spoken voiceover text across `script.md` and `voiceover.txt`:

1. **script.md:** starts with a Cast table (same as cast.md below), then the full script with chapters and time targets. Spoken voiceover text must match `voiceover.txt` word-for-word (no divergent phrasing, and spell out spoken numbers/symbols cleanly without raw digits or dashes inside spoken lines). Lay it out so the pipeline can read it: a `## Chapter title` heading before the first scene of each chapter, then one block per scene that opens with its own line `[SHOT 1 | 0:00 - 0:06]`, `[SHOT 2 | 0:06 - 0:13]` and so on (numbered from 1 with no gaps), then the spoken paragraph as plain text. Write `[PAUSE short]` or `[PAUSE long]` on its own line right after a sentence end or comma. Use no other headings between scenes, because a heading ends the block. Visual cues on their own bracketed lines: [SCENE: ...], [CHARACTER: ...], [CHART: ...], [ON-SCREEN TEXT: ...], [SFX: ...], [PAUSE short|long], [RETENTION HOOK], [SUBSCRIBE ASK]. Shorts cuts: [SHORTS CLIP n START | length | hook | on-screen text] and [SHORTS CLIP n END | CTA]; 2 to 4 clips of 30 to 60 seconds that stand alone.
2. **voiceover.txt:** spoken text only, matching `script.md` word-for-word, no brackets or symbols, numbers spelled as said, sentences under about 25 words, one paragraph per scene with a blank line between scenes.
3. **scene-list.md:** Use a Markdown table with exactly this header, one row per voiceover paragraph, numbered from 1 with no gaps: `| # | Time Window | First Words | Visual | On-Screen | SFX | Background ID |`.
   - **Visual** names every character in the shot by cast `id`, for example `jensen and banker_1 at the counter`. If the owner supplies PNG figures, write `id:pose` with a pose from their manifest.
   - **On-Screen** is only what the viewer reads, never a note to the editor: plain text, or one of `card: TEXT`, `counter: $500`, `split-screen: LEFT | RIGHT`, `pill-tag: TEXT`, `stamp: TEXT`, `title-card: TEXT`, `ticker: TEXT`, `chart-bar: LABEL 10 | LABEL 20`, or `-` for nothing. Add `@"spoken words"` to show it when those exact words of that scene are said, and `; second beat @"spoken words": TEXT` for a second item. Avoid `grid`, `chart-line`, `typed-receipt` and `pointer-label` (each needs hand planning) and never use `speech-bubble` or `montage-flip`.
   - **SFX** is `-` or a sound from the library, spelled as here with spaces. Numbers and charts: counter, count up short, count up long, count down, number land, bar grow, chart reveal, progress fill, tick. Money: register, coins, clink, coin stack, coin spin, cash drawer, cash count, card tap, calculator. Desk and paper: keyboard typing, key press, enter key, click, paper, page turn, page rip, paper crumple, book close, flip, scribble, pen write, pen tick, highlighter, stamp, gavel. Doors and phone: door open, door close, door knock, door slam, doorbell, key lock, creak, phone ring, phone buzz, phone dial, message in. People: applause, crowd cheer, laugh, laugh awkward, ooh, ouch, cough, grunt, why, footsteps. Moves and hits: whoosh, whoosh short, pop, thud, chapter hit, riser, rise, low note, drumroll. Mood: ding, chime, sparkle, fanfare, sad, sad trombone, buzzer, beep, boing, squish, record scratch, glass crack, shutter, crickets, clock tick, hum, wind, power up, power down.
   - **Background ID** starts with `bg_` and is spelled the same in scene-prompts.md.

   Scenes must run 3 to 8 seconds (format A) or 5 to 12 seconds (B, C, D) so a 10-minute video has roughly 60 or more scenes without long multi-minute holds. Every scene's characters must match the "characters present" list in `scene-prompts.md` for its background id.
4. **scene-prompts.md:** one block per unique background. Start each block with the heading `### bg_name` and a `Location:` line. Where the story allows, use the exact words of one ready-made drawn location in the id or the Location line so the scene needs no hand planning: lemonade stand, kitchen, studio stage, classroom, neighbourhood street, data centre outside, server hall, chip showroom, power station, trench, construction site, railway, glass office, trading floor, rocket pad, government mansion, town hall, bank front, vault, shop front, cafe, living room, closed shop. Each block covers location and time of day, mood and colors, key props (3 to 5), camera, characters present. The "characters present" list must match the characters appearing in `scene-list.md` for that background id. Written so it can be pasted into an image generator or used as a spec for a code-drawn scene. No text in the image, no real people, no logos. Keep the bottom 20 percent quiet for captions.
5. **fact-table.md:** the fact table (including source URLs for claims and cast traits), the Cast traits section and any math appendix.
6. **cast.md:** a Markdown table with the columns `id | on-screen name | role color | trait`, one row per real or recurring character, exactly these four columns. `id` is the short key scenes use: lowercase letters, digits, `-` or `_`, no backticks, and not a word that turns up in other scene text (use `banker_1`, not `bank`); `on-screen name` is the label drawn on the character; `role color` is a six-digit hex or words ending in one of purple, gray, navy, blue, orange, brown, charcoal, teal, yellow, white, cream (never green or red for people). `trait` is one or two of the traits below separated by `;` (hair counts as one), for example `hair:messy:black; glasses`. It may not be empty: a plain character gets `hair:side`. The engine draws only these and stops on anything else, so never invent a style, color word or trait name:

   | Trait | Form | Allowed values |
   | --- | --- | --- |
   | Hair | `hair:<style>[:<colour>]` | styles: messy, side, bun, cap, long, bald. Colours: black, brown, gray, blonde, white or a six-digit hex, for a cap too |
   | Face | `glasses`, `sunglasses`, `beard`, `mustache` | no colour may be added; beard and mustache take the hair colour |
   | Clothing | `tie`, `bowtie`, `hat`, `jacket`, `vest`, each with an optional `:<colour>` | black, brown, gray, blonde, white, purple, navy, blue, orange, charcoal, teal, yellow, cream or a six-digit hex; never green or red |
   | Head picture | `sprite:<file name>` | a head-only transparent `.png` the owner supplies in `sprites/`; always alone in the cell, and only when the file exists |

   Not allowed together: more than two traits, the same kind twice, glasses with sunglasses, tie with bowtie, jacket with vest, hat with `hair:cap` or `hair:bun`, a sprite with anything else. Two members may not have the same color and the same traits. Map a look the engine lacks to the nearest allowed one (short, curly, spiky or buzz cut hair: `hair:messy` or `hair:side`; dark: black or brown; suit: `jacket` or `tie`) and say so in the hand-over.

   Fill trait with the proposal or confirmed value from cast research; sources live in fact-table.md. The render step reads cast.md and fills each scene character's color, name label and trait; a scene's own values override the cast.

## Step 6: Checks

* Hook states the payoff inside 15 seconds; roadmap present.
* Every number is in the fact table with a source or marked VERIFY; math computed by code.
* Callback at least three times; subscribe ask near 40 percent; specific ending question.
* voiceover.txt matches script.md word-for-word, reads cleanly aloud, has no digits or dashes in spoken text, and its word count matches the claimed runtime budget (~150 words per minute).
* Scene count and durations match the runtime and format rules (3 to 8 seconds for format A; 5 to 12 seconds for B, C, D; ~60+ scenes for a 10-minute video), each scene window is sized from its own word count (words divided by 2.5 per second, plus about half a second), and scene-prompts.md "characters present" matches scene-list.md.
* Cast table present in script.md and cast.md; every real person shown has an id, a name label, at most two supported traits with a source in fact-table.md, nothing outside the Step 5 trait list and no clashing pair, previously confirmed traits preserved, and no real face, photo or logo.
* Pipeline fit: script.md scene blocks, voiceover.txt paragraphs and scene-list.md rows are the same count in the same order; every id in a Visual cell is in cast.md; every trait, on-screen device and sound is on the lists in Step 5; every time cue is spoken in its own scene; every background id has a block in scene-prompts.md. If the trading-channel-videos repo is in this session, prove it with `python pipeline/run_video.py <slug> --from <folder or zip>` (plans only, makes no voice or video) and fix what it reports. If it is not, say the plan check has not been run.
* No clickbait named figures without sourced facts or ad-risk hooks; no recycled title patterns like "Explained Like You Are 5"; no lines or structure copied from a reference channel.

Summarize in three lines: format, runtime estimate, open [VERIFY] items. List the proposed cast traits for the owner to confirm or change before rendering.

## Step 7: Humanize (required, a full pass, before any zip or delivery)

Run the humanizer skill (https://github.com/blader/humanizer, invoked as /humanizer) on the spoken text so it reads like a person wrote it. It removes common AI-writing tells without changing what the text says.

A light pass does not count. Writing the draft with the rules in mind does not count either. Do all of this, in order:

1. Finish the draft and pass the Step 6 checks first.
2. Load the humanizer skill in this session, even if it was used earlier for something else.
3. Print voiceover.txt with scene numbers and read every line, first to last. Do not edit from memory of the draft.
4. Test each line: would a person say this out loud to a friend? Look hardest for staged run-ups ("Here's what..."), "It isn't X. It's Y.", one-line morals after a number or scene, groups of three added for rhythm, several short sentences in a row, repeated openings, and sentences that are hard to follow by ear.
5. Rewrite the lines that fail. Leave good lines alone, and never change a line just to raise the count.
6. Print the full text again and read it once more from the top, because edits can add new problems. Repeat until a full read finds nothing to fix.
7. Only then build the zip.

In the hand-over, say how many lines were read, how many changed and how many full reads it took, and show the changed lines in a before and after table. If the full read was not done, say so plainly and do not call the script humanized.

Rules for the pass:

* Run it on the voiceover text only, in the one canonical version. Do not touch bracketed cue lines, the cast table, the fact table or scene-list rows.
* It must keep every claim, number, name and source exactly as they are. If a rewrite changes a fact, reject that line and keep the original.
* Apply the result to script.md and voiceover.txt together so they still match word for word, scene for scene.
* Re-run the Step 6 checks afterwards: no digits or dashes in spoken lines, sentences under about 25 words, scene windows still match the word counts, callback word still used three times, every `@"spoken words"` time cue in scene-list.md still spoken word for word in its scene, hook payoff and subscribe ask still in place.
* If humanizer is not available in this session, say so in one line, skip the step and leave the script as written. Do not imitate it by hand.

## Handoff

Next: owner confirms cast traits, then voice (voiceover.txt), visual assets (scene-prompts.md), storyboard and render (scene-list.md, cast.md), packaging with video-packaging. The package goes in as one folder or zip: `python pipeline/run_video.py <slug> --from <folder or zip>` in the trading-channel-videos repo takes it in, plans the scenes and stops at each approval. Never publish or upload.
