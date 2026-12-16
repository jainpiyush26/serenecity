# Serene City

A calm low-poly cityscape in three.js that follows the real time and weather where you are.

**Live demo:** <https://jainpiyush26.github.io/serenecity/>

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
| `vendor/three/` | three.js r170 (MIT), vendored |
| `update-three.sh` | Checks for and installs a newer three.js |

## Privacy

Your location stays in the browser, except that coordinates rounded to about 1 km are sent to
[Open-Meteo](https://open-meteo.com/) to get the weather.

## Updating three.js

three.js is vendored in `vendor/three/` (currently r170).

```bash
./update-three.sh                  # compare vendored vs latest release
./update-three.sh --update         # update to the latest
./update-three.sh --update 0.171.0 # or to a specific version
```

The script re-downloads the files the app imports (plus any they import, such as `three.core.js`
in newer releases), refreshes the license, and updates the version note above. Open the app in a
browser to check it still works, then commit.
