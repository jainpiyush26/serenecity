# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

`AGENTS.md` has the run instructions and the verbatim prompt history; `README.md` has features, preview options and the file table. Don't duplicate them here.

**Never commit or push directly to `main`.** Create a branch, push it and open a pull request (see `CONTRIBUTING.md`). Don't merge it yourself unless asked.

## Commands

There is no build, lint or test setup. Plain ES modules served statically.

- Run: `python3 -m http.server 8000`, then open <http://localhost:8000> (hard refresh with Cmd+Shift+R, as modules get cached).
- Preview a state: `?city=london&time=18.5&weather=rain&focus=0&quality=low`. `focus` is an index into that city's landmark list.
- three.js is vendored in `vendor/three/` and resolved through the import map in `index.html` (`three`, `three/addons/`). Update it with `./update-three.sh [--update [version]]`.
- Screenshots/GIFs in `docs/` use Playwright (`cd docs && npm install && npm run screenshots`); only needed when the look changes.
- There's no browser test harness, so verify visual changes by loading the app. To inspect landmark data from Node, the modules import bare `three`, which Node can't resolve without a `node_modules/three` shim.

## Architecture

`src/main.js` owns the renderer, camera, OrbitControls, the control panel, the HTML landmark labels and the render loop. Everything else is data or generators it calls:

- **`data/cities.js`**: one profile per city (coords, tz, water, hills, heights, tree mix, density). `cityForCoords` picks the nearest city within a radius, otherwise a generic `'here'` town. City ids (e.g. `newdelhi`, `miltonkeynes`, `sanjose`) are the keys used everywhere else.
- **`world/city.js`**: `buildCity(city)` procedurally generates the whole scene (road grid, instanced buildings with a night-window shader, water, hills, traffic) from the profile with seeded randomness, and returns `{ root, landmarks, dispose }`. Rebuilt wholesale on each city change.
- **`landmarks/`**: per-city landmark builders. `index.js` `landmarksFor(id)` merges three registries (`MAIN`, `MORE`, `EXTRA`), so a city's landmarks can be spread across several files (e.g. London is in `london.js` and `more-uk.js`). Each entry is `landmark(name, object, x, z, opts)` from `common.js`; `opts.clear` reserves a footprint free of ordinary buildings, `opts.onHill` seats it on the hill, `opts.update(time, night)` animates it. Scene coordinates: -z is the back, +z the front where water is (river near z=25, sea from z=40, lake at (34, 36)).
- **`world/kit.js`, `world/props.js`, `landmarks/shapes.js`**: modelling helpers (arches, domes, spires, `bake` to merge geometry) and trees/vehicles/boats that landmarks and the city share.
- **`environment/`**: `sky.js` (sun position, sky colour, lighting, stars) and `weather.js` (Open-Meteo fetch, presets, rain/snow/cloud effects). `core/shared.js` holds shared uniforms (`uNight` etc.), materials and the seeded RNG; `core/quality.js` picks the phone/desktop rendering tier.

### Landmark links

`data/landmark-links.js` maps city id → landmark name → target for the "Read on Wikipedia" card that `main.js` shows in `viewLandmark`. Keys must match the landmark `name` strings exactly. A value is a Wikipedia article title, a full `http(s)` URL (used as is), or `''` (falls back to a Wikipedia search for the name plus city). `// TODO` marks entries still to fill in. When adding or renaming a landmark, add or update its entry here.
