# High-quality engine

The owner asked for a bigger-budget look on 26 Dec 2026. Start every new video from this folder, not from the skill's template.
It is a complete working example ("no chair is safe", starring Eli). Copy it, then change the story, cast, shots and sounds.
Never reuse its characters: they are in VIDEOS.md.

## Start
1. Copy this folder to a new working folder. Copy the skill's `template/sfx` folder into it (the owner's huss sound is not kept here).
2. Run `bash setup.sh`.
3. `mk.py` holds the script. Give each line a `gap` (story seconds of silence after it). Run `python3 mk.py && python3 tts.py && python3 mk.py`: it works out every start time from the real voice lengths, so lines never overlap. Set `trips` (huss) there too.

## What gives the quality
- `look.js`: sky, clouds, hills, fences, grass, lamps, flowers, glossy car paint, metal, soft shading, bloom, colour grade, slow handheld camera. `main.js` calls `makeLook` once after everything is built, then `look.render(t, {space, night})`. `space: true` hides the sky, for interiors, space and other sets away from the town. `night` from 0 to 1 darkens the sky (set `window.night` in a shot).
- `master.py`: stereo, room echo, bass, birds and loudness. `mix.py` ends by calling it. Set `out` to 0 wherever birds shouldn't be heard.
- Characters blink by themselves. Anyone built with `person()` or added to `folk` with `q.cur` set gets this.

## Aim for in every video
- At least two sets besides the street (a shop, a tunnel, space). Build them at z=600, where the town is hidden.
- Characters with their own silhouette and small details: hair made of many pieces, hats, glasses, props. Not the plain `person()` with new colours.
- Objects with faces, things that break into pieces (`smash`), crowds, dust, camera shake, squash and stretch (`jig`).
- Show the thing on its own first, then the gag, then a beat of deadpan.

## Rules that save re-renders
- Work out every position from `u` only, because frames render out of order. Reset anything you change in the reset block of `window.frame`.
- Captions sit at y=1400 of 1920. Aim the camera lower (smaller target y) to lift signs above them.
- Dust: `boomS` and `puff`. Keep it as small clumps; big see-through balls look cheap.
- `actors` must list everything that should be hidden between shots.
- Shots are keyed by line id in `order`, so they follow the voice timing.

## Rendering
About 1.6 seconds a frame for stills, and about 15 to 25 minutes for a full video. Check stills first (`python3 render.py s 1 2.5 ...`, times in finished-video seconds).
Run `nohup setsid bash build.sh name.mp4 > b.log 2>&1 &` and check on it with foreground sleeps under 10 minutes. It renders in 3-second parts in `seg/`; to fix a part, delete that file and run it again. If it stops, run it again and it carries on.

`examples/` has the script, scenes and sounds of the numbers video (cars, engines, space, a snail kart) to borrow building methods from.

## Dark indoor sets
Pass `dim` (0 to 1, set `window.dim` in a shot) to `look.render` to turn the daylight down. Add your own `SpotLight` or `PointLight` once, at the start, and keep intensities low (about 5 to 30 for a spot 15 units away): far too bright breaks the colours.
