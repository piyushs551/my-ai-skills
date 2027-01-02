---
name: make-video
description: "Run the full video pipeline for this repo: set up the environment, then script, voice, render, QA, Shorts and packaging for one video, resuming from status.md. Use for \"make a video\" or \"run the pipeline\"."
---

# Make a video (pipeline orchestrator)

Runs the repo's video pipeline from start to finish, or resumes it. The pipeline is defined in `docs/VIDEO_PIPELINE.md`; the working rules are in `CLAUDE.md`. Read both first, every time.

## Start
1. Read `CLAUDE.md` and `docs/VIDEO_PIPELINE.md`.
2. Ask for the video slug and topic if not given. If `videos/<slug>/status.md` exists, read it and resume at the first unchecked stage. Otherwise run `pipeline/tools/new_video.sh <slug> "topic"`, which scaffolds `videos/<slug>/` (config.json with optional keys left null, status.md checklist, empty script files, specs, thumbnail.json). Where this skill and the repo's own `.claude/skills/make-video/SKILL.md` differ, follow the repo's.
3. Say in one line which stage you are starting at and what you will do.

## When the owner hands over material (the usual case)
The owner gives a folder or zip: `script.md` and/or `voiceover.txt`, `scene-list.md`, and optionally `scene-prompts.md`, `cast.md`, `fact-table.md`, `backgrounds/`, `characters/` (with `manifest.json`), `sprites/`. Uploaded files have no extension; pass them as they are. Work on it with one command and never write a per-video generator script:
1. `python pipeline/run_video.py <slug> --from <folder or zip> --topic "..."` takes it in, plans every scene and checks the plan. The owner's wording is final: if the import stops because files disagree, or the cast has a trait that cannot be drawn, ask or map it with the owner; do not reword the script.
2. Default look (`papercut3d`): read `specs/papercut-report.md` and improve `specs/papercut.json` by hand (second shots, props, close-ups, camera; `docs/PAPERCUT.md`): the first plan is one plain shot per scene. For `engine2`: read `specs/draft-report.md`. Finish the scenes under "Needs a hand" in `specs/scene-specs.json` (values only from the material and the fact table) and delete each line when it is done. Wrong location: set `config.json` `"locations": {"bg_id": "<name from pipeline/library/locations.json>"}` and run `python pipeline/tools/draft_specs.py <slug> --force` before hand edits (it plans again from scratch).
3. `--to stills`, look at the sheets yourself, fix what is wrong, show them. **Gate.**
4. `--to sample` (first 30 s). **Gate.** Then `--to full`. Do not render any mp4 until the owner has said to make the video.
Stages 1 to 4 below (concept, facts, script, script check) still apply to what is missing from the material: run `check_fact_urls.py` and the monetization check on a supplied script too. Then Shorts and packaging (12, 13).
A device, part or location the engine lacks is added to the shared pipeline (`pipeline/engine2/`, `library-parts.json`, `pipeline/library/locations.json`), not to the video's folder, unless only that video can use it.

## Run the stages in order
Follow the stage table in the pipeline doc. For each stage:
- Do the work with the named skill or tool (`video-script`, `video-packaging`, `video-style`, `directing-stickman-videos`, the scripts in `pipeline/`).
- Update `status.md` (tick the stage, record decisions and what was checked) before moving on.
- Stop at every gate and ask the owner. Gates: brief, title promise and look (1), facts (2), script and hook (3), voice choice (5), look stills (6), the 20 to 30 second sample with audio (8), each Short (12), title and thumbnail (13). Do not skip a gate and do not ask again for something already approved.

## Stage notes
Stage numbers are the V3 numbers 0 to 14 in `docs/VIDEO_PIPELINE.md` (it has an old-to-new mapping for older `status.md` files).
- **0 Environment:** run `pipeline/tools/setup_env.sh` and the checklist in the pipeline doc. Reuse what exists. Install only what is missing. Stop if the OS is Windows without WSL or bash.
- **1 Brief and concept:** use `video-packaging` in concept mode (and `video-style` when copying a look: follow `docs/STYLE_REFERENCE.md`, fill `style-reference.md`, run `pipeline/tools/apply_style.py <slug>`). Look: `papercut3d` (3D paper-cut, three.js, `docs/PAPERCUT.md`) unless the owner asks for another; record it in `config.json`. Set the title promise and thumbnail idea before the script and write `concept.md`. Format A history, B POV, C problem, D curiosity question; the title pattern and thumbnail pattern carry the same letter (D goes with D).
- **2 Facts:** verified figures with sources into `fact-table.md`; niche data scripts only if the topic needs them.
- **3 Script:** read `docs/RULES_URL_AND_MONETIZATION.md` and `docs/skill-notes/video-script.md` and follow them with `video-script`. After the draft run the **monetization check** (seven items, Low/Medium/High each into `status.md`; High blocks the gate unless fixed or the owner accepts it). Use `video-script`. Ask it for `[PAUSE short]` and `[PAUSE long]` markers in `script.md` and for background prompts (`scene-prompts.md`, one per unique background). Save the marked voiceover as `voiceover.marked.txt` and run `python pipeline/tools/split_pauses.py <slug>` to get the clean `voiceover.txt` and `pauses.json`. Keep disclaimers out of the video.
- **4 Script check:** numbers are computed by code against the data; write `fact-check.md`. **URL rule:** run `python pipeline/tools/check_fact_urls.py <slug> --write`; every fact-table row with a number, date, quote or named claim needs an http(s) URL in its Source cell. Flagged rows block the script gate until a URL is added or the row is cut. Never invent URLs. Whether links open and support the claims is the owner's manual spot-check.
- **5 Voice:** use the voice in `config.json`. The channel's chosen voice is `en-US-AndrewMultilingualNeural`, rate `-4%`, pitch `+0Hz` (owner's choice from audition clips). It is the code default in `pipeline/tools/paths.py`, so do not put a `voice` field in `config.json` unless the owner asks. It is an edge-tts draft voice with no commercial licence (open decision for the owner before monetising). Pause markers: `docs/VIDEO_PIPELINE_V2.md` sections 11 and 13. edge-tts can fail with `ConnectionClosedBeforeAudio`; retry a few times, then report the host that must be reachable. The voice provider is a config setting (`config.json` `voice.provider`, default `edge-tts`; `pipeline/tools/voice_providers.py` has the interface for adding one). `synth_scenes.py` prints the provider's licence note; any paid provider needs the cost said to the owner first.
- **6 Visual assets and scene planning:** read `docs/SCENE_SPEC.md`. Write `specs/scene-specs.json` (one spec per voiceover paragraph, planned from `script.md`, `scene-list.md`, `scene-prompts.md`), draw any missing part as data in `specs/custom-parts.json` (never edit the engine for a scene), run `node pipeline/tools/validate_specs.mjs <slug>`, then `specs_to_scenes.py`, `build_scenes.mjs --engine engine2` and `make_stills.mjs`. Show the stills and `specs/route-report.md` (library / code-drawn / generated per scene) and wait for approval. Say the cost before any paid image API and wait for a yes.
- **7 Scene specs to scenes:** `specs_to_scenes.py` (composed videos) or `make_scenes.py` and the template map (older finance videos).
- **8 Build, draft and sample:** the default look is `papercut3d`: use `python pipeline/run_video.py <slug> --to stills|sample|full`; its plan is `specs/papercut.json`. Among the older engines the default is `engine` (svg-b5). `engine2` becomes the default when a full 13-minute video renders in at most 90 minutes on 4 cores (the owner approved its look on 2026-12-07); until then use it only when the owner asks or the video's `config.json` says so. Build, validate, preview the first 20 to 30 seconds with audio and wait for approval (approving a look preset approves its effects and animation), then render the full video.
- **9 Full render:** use parallel shards when more than one core is available.
- **10 QA:** run only checks that tools can do (`pipeline/tools/qa_mp4.py`, ffprobe, silence and loudness, sampled frames you look at, SRT limits). List what the owner must still watch or listen to. Never claim to have watched or listened.
- **11 Captions:** SRT and VTT from the word timings.
- **12 Shorts:** recut scenes to 9:16 and get each Short approved.
- **13 Final packaging:** read `docs/skill-notes/video-packaging.md`, run the **monetization check again** (title and thumbnail match the video, rights, long-form and series identity, TV-legible text; High blocks the gate), then use `video-packaging` in final mode with the real runtime and `concept.md`. The description has the sources block built by `python pipeline/tools/sources_block.py <slug>` from `fact-table.md` (every fact-table row needs its URL in the Source cell to be listed), the one disclaimer line (every video in this repo) and an AI-disclosure line, never anything inside the video.
- **14 Handoff:** list the final files with paths and the manual steps (end screen elements, upload). Commit source, specs, captions and docs only, never media.

## Rules
- Paths stay inside `videos/<slug>/`. Do not hard-code session paths.
- No paid API calls without stating the cost first and getting a yes.
- Never upload or publish.
- Report only what was checked. If a tool failed or a step was skipped, say so.
- If a script or command in `pipeline/` does not match the docs, trust the code, tell the owner, and note it in the backlog section of the pipeline doc.

## Finish
Give a short summary: what was produced and where, what was checked, what the owner still needs to do, and the next stage if the run stopped at a gate.
