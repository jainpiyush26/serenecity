# Serene City

A calm low-poly cityscape in three.js that follows the real time and weather where you are.

**Live demo:** <https://jainpiyush26.github.io/serenecity/>

![Montreal at dusk](docs/images/hero.png)

## Run it

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. It needs an internet connection for live weather only. three.js is bundled in `vendor/`.

Drag to look around, scroll or pinch to zoom. Click a landmark's name (or use **Fly to**) to see it up close.

## A quick tour

<img src="docs/images/controls.png" alt="The control panel" align="right" width="200">

The panel at the top left controls the scene:

- **Fly to** jumps the camera to a landmark. Choose *Whole city* to come back out.
- **City** switches between the twelve cities. **Use my location** goes back to the city nearest you.
- **Weather** is *Live* by default. Pick a preset to see clear, cloudy, fog, rain, snow or storm anywhere.
- **Time of day** scrubs the sun and sky. **Back to now** returns to the real local time.
- **Show names** toggles the landmark labels. **Hide controls** collapses the panel.

Drag to look around, scroll or pinch to zoom.

<br clear="right">

| | |
|---|---|
| ![London in the rain](docs/images/london-rain.png) | ![Montreal in snow](docs/images/montreal-snow.png) |
| London on a rainy evening | Montreal in snow at night |
| ![Mumbai in a storm](docs/images/mumbai-storm.png) | ![London landmarks](docs/images/landmark.png) |
| Mumbai in a storm | London landmarks at 3 pm |

### In motion

![A day in Montreal](docs/gifs/day-cycle.gif)

*Time of day: drag the slider to scrub from midnight to midnight.*

![Weather presets in London](docs/gifs/weather.gif)

*Weather: clear, cloudy, fog, rain, snow and storm.*

![Switching city](docs/gifs/cities.gif)

*City: the same view in Montreal, London, Mumbai, Vancouver, Chennai and San Jose.*

![London landmarks up close](docs/gifs/landmarks.gif)

*Landmarks: choose one under **Fly to** to move the camera next to it.*

## On phones

The app picks a lighter rendering tier on touch screens under about 820 px: a smaller shadow map,
no antialiasing, a lower pixel ratio, half the rain and snow, and at most 8 landmark names at a time.
Use `?quality=high` or `?quality=low` to override it. Rendering pauses while the tab is hidden.

The controls become a bottom sheet. Tick **Hide controls after changing city** to tuck them away
whenever you switch city (on by default on touch screens, off on desktop, and remembered).

## Cities

Bangalore, Bareilly, Bolzano, Chennai, Indore, London, Melbourne, Milton Keynes, Montreal, Mumbai,
Nagpur, New Delhi, New York, Paris, Pune, San Jose, Toronto, Vancouver. If you are more than 80 km from all of them you get a generic town
with your own sun and weather.

## Preview options

`?city=london&time=18.5&weather=rain`

`weather` is one of `clear`, `cloudy`, `fog`, `rain`, `snow`, `storm`.
Add `&focus=0` to start at a city's first landmark.
Add `&quality=low` or `&quality=high` to force a rendering tier.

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
| `src/core/quality.js` | Picks the rendering tier (phone or desktop) |
| `src/main.js` | Camera, controls and the render loop |
| `vendor/three/` | three.js r170 (MIT), vendored |
| `docs/` | README screenshots, GIFs and the script that regenerates them |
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

## Regenerating the screenshots

The images in `docs/images/` and `docs/gifs/` are captured with Playwright. This is only needed when the look changes.

```bash
cd docs
npm install
npx playwright install chromium
npm run screenshots
```

It renders in software, so expect it to take a few minutes. The GIFs are cuts between fixed views
rather than filmed camera flights, because software rendering is too slow to film those smoothly.
