// One profile per city. To add a city, add an entry here and (optionally)
// a landmark builder in landmarks/.
//
// water:   'sea' (along the front) | 'river' | 'lake' | null
// hills:   'low' | 'mountains' | 'mount' (a single hill) | null
// height:  [typical, tallest downtown] in scene units
// roofs:   share of buildings with a pitched roof (the rest are flat)
// trees:   'round' | 'pine' | 'palm' (mix)
// density: chance that a building plot is filled (the rest become greenery)

export const CITIES = {
  bangalore: {
    name: 'Bangalore', lat: 12.97, lon: 77.59, tz: 'Asia/Kolkata',
    colors: [0xf0e3c6, 0xcfe0cf, 0xe7b9a3, 0xb7cfe0, 0xe9d28f],
    ground: 0x8aab6c, height: [5, 24], roofs: 0.08, tanks: true,
    water: 'lake', hills: null, trees: ['round', 'round', 'round', 'palm'], density: 0.68,
    blossom: 0xb48ad1,
  },
  bareilly: {
    name: 'Bareilly', lat: 28.37, lon: 79.43, tz: 'Asia/Kolkata',
    colors: [0xe8d3b0, 0xd9a58c, 0xf0e2c4, 0xc9d3b4, 0xe5b87a],
    ground: 0xb9b283, height: [3, 13], roofs: 0.05, tanks: true,
    water: 'river', hills: null, trees: ['round', 'round', 'palm'], density: 0.8,
  },
  bolzano: {
    name: 'Bolzano', lat: 46.5, lon: 11.35, tz: 'Europe/Rome',
    colors: [0xe8c6a0, 0xe6b58f, 0xf0e2b0, 0xc9d8b0, 0xd9a58c],
    ground: 0x8fae78, height: [4, 16], roofs: 0.7,
    water: 'river', hills: 'mountains', hillColor: 0x6f8a68, trees: ['pine', 'pine', 'round'], density: 0.7,
  },
  chennai: {
    name: 'Chennai', lat: 13.08, lon: 80.27, tz: 'Asia/Kolkata',
    colors: [0xf5ecd7, 0xa8d1d1, 0xf2b8a2, 0xf3d78a, 0xd7e3c0],
    ground: 0xd1bd8b, height: [4, 17], roofs: 0.08, tanks: true,
    water: 'sea', beach: true, hills: null, trees: ['palm', 'palm', 'round'], density: 0.8,
  },
  indore: {
    name: 'Indore', lat: 22.72, lon: 75.86, tz: 'Asia/Kolkata',
    colors: [0xf2d0a9, 0xe8a598, 0xf6e7cb, 0xc9dcc4, 0xe9b872],
    ground: 0xc9b98f, height: [5, 16], roofs: 0.05, tanks: true,
    water: 'lake', hills: null, trees: ['round', 'round', 'palm'], density: 0.85,
  },
  london: {
    name: 'London', lat: 51.51, lon: -0.13, tz: 'Europe/London',
    colors: [0xa65d47, 0xd8cbb0, 0xc2a27c, 0xe8e3d8, 0x8d7468],
    ground: 0x94a67f, height: [5, 26], roofs: 0.4,
    water: 'river', hills: null, trees: ['round'], density: 0.85,
  },
  melbourne: {
    name: 'Melbourne', lat: -37.81, lon: 144.96, tz: 'Australia/Melbourne',
    colors: [0xb9a58c, 0xc9c4b8, 0x8fa2ab, 0xb5654a, 0xe3ddd0],
    ground: 0x9fae7c, height: [5, 34], roofs: 0.3,
    water: 'river', hills: null, trees: ['round', 'round', 'pine'], density: 0.8,
  },
  miltonkeynes: {
    name: 'Milton Keynes', lat: 52.04, lon: -0.76, tz: 'Europe/London',
    colors: [0xb5654a, 0xd9d2c3, 0xa9bcc4, 0xc98d6b, 0xe6e2d8],
    ground: 0x8fb374, height: [3, 12], roofs: 0.65,
    water: 'lake', hills: null, trees: ['round', 'round', 'pine'], density: 0.5,
  },
  montreal: {
    name: 'Montreal', lat: 45.5, lon: -73.57, tz: 'America/Toronto',
    colors: [0xa8583f, 0xc07a5a, 0xb9b4a8, 0x8e6f64, 0xd9cdb8],
    ground: 0x9caf88, height: [5, 30], roofs: 0.3,
    water: 'river', hills: 'mount', trees: ['round', 'pine'], density: 0.78,
  },
  mumbai: {
    name: 'Mumbai', lat: 19.08, lon: 72.88, tz: 'Asia/Kolkata',
    colors: [0xe9dfc9, 0xd8c3a5, 0xa9c5c9, 0xe3b7a0, 0xc7ccd1],
    ground: 0xb7b095, height: [9, 42], roofs: 0.05, tanks: true,
    water: 'sea', hills: null, trees: ['palm', 'palm', 'round'], density: 0.92,
  },
  nagpur: {
    name: 'Nagpur', lat: 21.15, lon: 79.09, tz: 'Asia/Kolkata',
    colors: [0xf4c98b, 0xf0e0c0, 0xe59a6f, 0xdfd3bd, 0xc8d5b9],
    ground: 0xbfae7e, height: [4, 14], roofs: 0.05, tanks: true,
    water: 'lake', hills: null, trees: ['round'], density: 0.75,
    blossom: 0xf08c2e,
  },
  newdelhi: {
    name: 'New Delhi', lat: 28.61, lon: 77.21, tz: 'Asia/Kolkata',
    colors: [0xe6c9a0, 0xd9a27a, 0xf0e2c4, 0xcfd8c0, 0xe3b98b],
    ground: 0xb5ae7c, height: [4, 18], roofs: 0.03, tanks: true,
    water: 'river', hills: null, trees: ['round', 'round', 'palm'], density: 0.7,
    blossom: 0xe8602a,
  },
  newyork: {
    name: 'New York', lat: 40.71, lon: -74.01, tz: 'America/New_York',
    colors: [0xb5654a, 0xc9bfae, 0x9aa5ad, 0xd8d3c8, 0x8d7468],
    ground: 0x8fa27e, height: [10, 60], roofs: 0.05,
    water: 'sea', hills: null, trees: ['round'], density: 0.97,
  },
  paris: {
    name: 'Paris', lat: 48.86, lon: 2.35, tz: 'Europe/Paris',
    colors: [0xe6dcc3, 0xd9cdb0, 0xc9bfa8, 0xeee6d4, 0xb8b2a2],
    ground: 0x9fb083, height: [6, 24], roofs: 0.5,
    water: 'river', hills: null, trees: ['round'], density: 0.92,
  },
  pune: {
    name: 'Pune', lat: 18.52, lon: 73.86, tz: 'Asia/Kolkata',
    colors: [0xead7b7, 0xc98f6f, 0xe5c185, 0xd5ddd0, 0xb9896a],
    ground: 0xa3ab74, height: [4, 18], roofs: 0.15, tanks: true,
    water: 'river', hills: 'low', hillColor: 0x7e9a5c, trees: ['round', 'round', 'palm'], density: 0.75,
  },
  sanjose: {
    name: 'San Jose', lat: 37.34, lon: -121.89, tz: 'America/Los_Angeles',
    colors: [0xf1e6d2, 0xe6c9a8, 0xd9a27e, 0xc9d3d6, 0xf4efe6],
    ground: 0xc2b280, height: [3, 20], roofs: 0.5,
    water: null, hills: 'low', hillColor: 0xc4a862, trees: ['palm', 'round'], density: 0.65,
  },
  toronto: {
    name: 'Toronto', lat: 43.65, lon: -79.38, tz: 'America/Toronto',
    colors: [0xaebfcb, 0xd6d3cb, 0x8fa6b8, 0xb86f55, 0xe5e2da],
    ground: 0x96a883, height: [7, 44], roofs: 0.15,
    water: 'sea', hills: null, trees: ['round', 'pine'], density: 0.82,
  },
  vancouver: {
    name: 'Vancouver', lat: 49.28, lon: -123.12, tz: 'America/Vancouver',
    colors: [0x9fc3cf, 0xc5d8dc, 0x7fa8b8, 0xe4e8e6, 0xa8b8b0],
    ground: 0x7f9f78, height: [7, 38], roofs: 0.1,
    water: 'sea', hills: 'mountains', hillColor: 0x4f7064, trees: ['pine', 'pine', 'round'], density: 0.72,
  },
};

const GENERIC = {
  name: 'Your town',
  colors: [0xeadfca, 0xd9a58c, 0xb8ccd1, 0xcfd8c0, 0xe8c98f],
  ground: 0x95ad7c, height: [4, 18], roofs: 0.35,
  water: 'river', hills: 'low', hillColor: 0x7e9a6c, trees: ['round', 'pine'], density: 0.7,
};

const MATCH_RADIUS_KM = 80;

function distanceKm(lat1, lon1, lat2, lon2) {
  const rad = Math.PI / 180;
  const a =
    Math.sin(((lat2 - lat1) * rad) / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lon2 - lon1) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
}

/** The closest known city, or a generic town placed at the given coordinates. */
export function cityForCoords(lat, lon) {
  let best = null;
  let bestKm = Infinity;
  for (const [id, city] of Object.entries(CITIES)) {
    const km = distanceKm(lat, lon, city.lat, city.lon);
    if (km < bestKm) [best, bestKm] = [id, km];
  }
  if (bestKm <= MATCH_RADIUS_KM) return { id: best, ...CITIES[best] };
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return { id: 'here', ...GENERIC, lat, lon, tz };
}

/** A sensible starting city before (or without) location permission. */
export function defaultCityId() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const match = Object.entries(CITIES).find(([, c]) => c.tz === tz);
  return match ? match[0] : 'montreal';
}
