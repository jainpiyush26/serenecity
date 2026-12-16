# Serene City

A calm low-poly cityscape in three.js that follows the real time and weather where you are.

## Run it

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. It needs an internet connection for live weather only. three.js is bundled in `vendor/`.

Drag to look around, scroll or pinch to zoom. Click a landmark's name (or use **Fly to**) to see it up close.

## Cities

Indore, Montreal, Mumbai, Milton Keynes, San Jose, London, Bangalore, Nagpur, Pune,
Vancouver, Toronto, Chennai. If you are more than 80 km from all of them you get a generic town
with your own sun and weather.

## Preview options

`?city=london&time=18.5&weather=rain`

`weather` is one of `clear`, `cloudy`, `fog`, `rain`, `snow`, `storm`.
Add `&focus=0` to start at a city's first landmark.

## Files

| File | What it does |
|---|---|
| `css/style.css` | Page and control panel styles |
| `src/data/cities.js` | City profiles and nearest-city lookup |
| `src/landmarks/` | Landmark models for each city |
| `src/world/kit.js` | Modelling helpers: arches, domes, spires, windows |
| `src/world/city.js` | Generates buildings, water, hills, roads and traffic |
| `src/world/props.js` | Trees, vehicles and boats |
| `src/environment/sky.js` | Sun position, sky colours, lighting, stars |
| `src/environment/weather.js` | Live weather and rain, snow, cloud effects |
| `src/core/shared.js` | Shared uniforms, materials and seeded random |
| `src/main.js` | Camera, controls and the render loop |
| `vendor/three/` | three.js r170 (MIT), vendored; see Updating three.js |

## Privacy

Your location stays in the browser, except that coordinates rounded to about 1 km are sent to
[Open-Meteo](https://open-meteo.com/) to get the weather.

## Updating three.js

three.js is vendored in `vendor/three/` (currently r170). To upgrade, set `V` to the new version and
re-download the three files the app uses, then check the app in a browser:

```bash
V=0.170.0; B=https://cdn.jsdelivr.net/npm/three@$V
curl -fsSL $B/build/three.module.js -o vendor/three/build/three.module.js
curl -fsSL $B/examples/jsm/controls/OrbitControls.js -o vendor/three/examples/jsm/controls/OrbitControls.js
curl -fsSL $B/examples/jsm/utils/BufferGeometryUtils.js -o vendor/three/examples/jsm/utils/BufferGeometryUtils.js
curl -fsSL $B/LICENSE -o vendor/three/LICENSE
```

Newer releases split the core into extra files (such as `three.core.js`), so fetch any that
`three.module.js` imports.
