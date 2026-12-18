// Coordinates: -z is the back of the scene, +z is the front (where water is).
// A river runs near z = 25; a sea starts at z = 40; the lake is centred at (34, 36).
import london from './london.js';
import montreal from './montreal.js';
import * as india from './india.js';
import * as west from './west.js';
import { melbourne } from './australia.js';
import { moreUk } from './more-uk.js';
import { moreAmericas } from './more-americas.js';
import { moreIndia } from './more-india.js';
import { extraIndia } from './extra-india.js';
import { extraWest } from './extra-west.js';
import { newCities } from './new-cities.js';

const MAIN = { london, montreal, ...india, ...west, melbourne };
const MORE = { ...moreUk, ...moreAmericas, ...moreIndia };
const EXTRA = { ...extraIndia, ...extraWest, ...newCities };

export function landmarksFor(id) {
  return [...(MAIN[id]?.() ?? []), ...(MORE[id]?.() ?? []), ...(EXTRA[id]?.() ?? [])];
}
