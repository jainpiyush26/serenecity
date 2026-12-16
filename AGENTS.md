# Serene City

A calm low-poly cityscape in three.js that follows the real time and weather for the browser's location.
See `README.md` for features and the file layout.

## Working notes

- Plain ES modules, no build step. three.js is vendored in `vendor/three/` (see README to update).
- Run with `python3 -m http.server 8000` and open <http://localhost:8000>.
- Preview a scene with `?city=london&time=18.5&weather=rain` (add `&focus=0` to start at a landmark).
- Hard refresh (Cmd+Shift+R) after changes, as the browser can cache old modules.

## Prompts

The prompts that built this project, verbatim and in order.

### 1. Initial idea (2026-12-10)

> I want to create a city scape on three.js, which shows a calm deptiction of the time and the climate using the browser location. Can the look of the city add some features from the city you are in? This will be dynamic and should show movements with ability to look around. How will you go about doing this?

### 2. Scope and cities (2026-12-10)

> 1. Let's keep it simple for now.
> 2. Cities that matter are - Indore, Montreal, Mumbai, Milton Keynes, San Jose, London, Bangalore, Nagpur, Pune, Vancouver, Toronto, Chennai

### 3. More detail (2026-12-10)

> Let's increase the polycount, this looks way to low poly at the moment. It's hard to identify the objects. For cities like Montreal, London etc add more defining features. We can add details.

### 4. More landmarks (2026-12-10)

> Can we add more landmarks to all the cities?
