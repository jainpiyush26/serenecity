import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CITIES, cityForCoords, defaultCityId } from './data/cities.js';
import { buildCity } from './world/city.js';
import { createSky, sunPosition } from './environment/sky.js';
import { createWeatherEffects, fetchWeather, PRESETS } from './environment/weather.js';
import { linkFor } from './data/landmark-links.js';
import { uniforms } from './core/shared.js';
import { quality } from './core/quality.js';

const $ = (id) => document.getElementById(id);
const WEATHER_REFRESH_MS = 15 * 60 * 1000;

const renderer = new THREE.WebGLRenderer({ antialias: quality.antialias, powerPreference: 'high-performance' });
renderer.setPixelRatio(quality.pixelRatio);
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = quality.softShadows ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 1, 1600);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 10, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.enablePan = false;
controls.minDistance = 22;
controls.maxDistance = 330;
controls.minPolarAngle = 0.35;
controls.maxPolarAngle = Math.PI / 2 - 0.06;
controls.autoRotateSpeed = 0.25;

function frameCamera() {
  const width = innerWidth;
  const height = visualViewport?.height ?? innerHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}
// stand further back on narrow screens
const startDistance = innerWidth < innerHeight ? 250 : 160;
const homeTarget = controls.target.clone();
camera.position.set(0.3, 0.38, 0.86).normalize().multiplyScalar(startDistance).add(homeTarget);
addEventListener('resize', frameCamera);
addEventListener('orientationchange', frameCamera);
visualViewport?.addEventListener('resize', frameCamera);
frameCamera();

// drift slowly when nobody has touched the view for a while
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lastTouched = -Infinity;
controls.addEventListener('start', () => {
  lastTouched = Infinity;
  flight = null;
});
controls.addEventListener('end', () => (lastTouched = performance.now()));

// Glides the camera to look at a point from a given distance.
let flight = null;
function flyTo(target, distance) {
  const direction = camera.position.clone().sub(controls.target).normalize();
  direction.y = 0.36;
  // landmarks face the front of the scene, so approach from that side
  if (distance < startDistance) direction.set(direction.x * 0.4, 0.36, 0.9);
  flight = { target: target.clone(), position: direction.normalize().multiplyScalar(distance).add(target) };
  lastTouched = performance.now();
}
const viewLandmark = (mark) => {
  flyTo(mark.centre, Math.max(34, mark.size * 1.9));
  const { href, label } = linkFor(city.id, mark.name);
  $('learn-name').textContent = mark.name;
  $('learn-link').href = href;
  $('learn-link').textContent = `${label} ↗`;
  $('learn').hidden = false;
};
const hideLearn = () => { $('learn').hidden = true; };

let labels = [];
let showLabels = true;
function listLandmarks() {
  $('labels').replaceChildren();
  $('landmarks').replaceChildren(new Option('Whole city', ''));
  labels = model.landmarks.map((mark, i) => {
    $('landmarks').add(new Option(mark.name, i));
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = mark.name;
    el.addEventListener('click', () => {
      $('landmarks').value = i;
      viewLandmark(mark);
    });
    $('labels').append(el);
    return { mark, el };
  });
  $('landmarks').disabled = !labels.length;
}

const projected = new THREE.Vector3();
function placeLabels() {
  const taken = [$('panel').getBoundingClientRect()];
  // nearest first, so closer labels win when two would overlap
  const ordered = [...labels].sort((a, b) => camera.position.distanceToSquared(a.mark.top) - camera.position.distanceToSquared(b.mark.top));
  let shown = 0;
  for (const { mark, el } of ordered) {
    if (shown >= quality.maxLabels) {
      el.style.visibility = 'hidden';
      continue;
    }
    projected.copy(mark.top).project(camera);
    const x = ((projected.x + 1) / 2) * innerWidth;
    const y = ((1 - projected.y) / 2) * innerHeight;
    const w = el.offsetWidth || 120;
    const h = el.offsetHeight || 22;
    // if the name would cover another, try nudging it up or down
    let box = null;
    for (const level of [0, 1, 2, -1, 3, -2]) {
      if (!showLabels || projected.z >= 1) break;
      const bottom = y - level * (h + 3);
      const candidate = { left: x - w / 2, right: x + w / 2, top: bottom - h, bottom };
      const onScreen = candidate.left > 0 && candidate.right < innerWidth && candidate.top > 0 && bottom < innerHeight;
      const clash = taken.some((o) => candidate.left < o.right && candidate.right > o.left && candidate.top < o.bottom && candidate.bottom > o.top);
      if (onScreen && !clash) {
        box = candidate;
        break;
      }
    }
    el.style.visibility = box ? 'visible' : 'hidden';
    if (box) {
      el.style.transform = `translate(${box.left}px, ${box.top}px)`;
      taken.push(box);
      shown++;
    }
  }
}

const sky = createSky(scene);
const effects = createWeatherEffects(scene);

let city = null;
let model = null;
let live = null; // latest real weather for the current city
let weatherStatus = 'loading';
let weatherChoice = 'live';
let manualHour = null; // null = follow the real clock

function localHour(date) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: city.tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date);
  const get = (type) => Number(parts.find((p) => p.type === type).value);
  return get('hour') + get('minute') / 60;
}

function sceneDate() {
  const now = new Date();
  if (manualHour === null) return now;
  return new Date(now.getTime() + (manualHour - localHour(now)) * 3600000);
}

const currentWeather = () => (weatherChoice === 'live' ? (live ?? PRESETS.clear) : PRESETS[weatherChoice]);

function updatePanel() {
  const date = sceneDate();
  $('city-name').textContent = city.name;
  $('clock').textContent = new Intl.DateTimeFormat([], { timeZone: city.tz, hour: 'numeric', minute: '2-digit' }).format(date);
  const weather = currentWeather();
  let text = weather.label;
  if (weatherChoice === 'live') {
    if (weatherStatus === 'loading') text = 'Checking the weather…';
    else if (weatherStatus === 'failed') text = 'Live weather unavailable';
    else text = `${weather.label} · ${Math.round(weather.temperature)}°C`;
  }
  $('conditions').textContent = text;
  if (manualHour === null) $('time').value = localHour(date);
  $('now').disabled = manualHour === null;
}

async function refreshWeather() {
  const requested = city;
  try {
    const result = await fetchWeather(requested.lat, requested.lon);
    if (requested !== city) return; // the user moved on while we waited
    live = result;
    weatherStatus = 'ok';
  } catch (error) {
    console.warn(error);
    if (requested !== city) return;
    weatherStatus = live ? 'ok' : 'failed';
  }
  updatePanel();
}

function showCity(next) {
  if (model) {
    scene.remove(model.root);
    model.dispose();
  }
  city = next;
  model = buildCity(city);
  scene.add(model.root);
  listLandmarks();
  hideLearn();
  flyTo(homeTarget, startDistance);
  live = null;
  weatherStatus = 'loading';
  if (city.id === 'here' && !$('city').querySelector('[value="here"]')) $('city').add(new Option('My location', 'here'));
  $('city').value = city.id;
  updatePanel();
  refreshWeather();
}

const byId = (id) => ({ id, ...CITIES[id] });
let myLocation = null;
let userPickedCity = false;

const LOCATION_NOTES = {
  1: 'Location is blocked for this site. Pick a city above, or allow location in your browser settings.',
  2: 'Your location could not be determined. Pick a city above.',
  3: 'Finding your location took too long. Pick a city above.',
};

function locate() {
  const note = $('note');
  if (!navigator.geolocation || !window.isSecureContext) {
    note.textContent = 'Location is not available here. Pick a city above.';
    return;
  }
  note.textContent = 'Finding you…';
  try {
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        myLocation = cityForCoords(coords.latitude, coords.longitude);
        note.textContent = '';
        if (!userPickedCity) showCity(myLocation);
      },
      (error) => (note.textContent = LOCATION_NOTES[error.code] ?? LOCATION_NOTES[2]),
      { timeout: 10000, maximumAge: 3600000 },
    );
  } catch (error) {
    // Blocked by a permissions policy (for example inside an iframe).
    console.warn(error);
    note.textContent = 'Location is not available here. Pick a city above.';
  }
}

for (const [id, c] of Object.entries(CITIES)) $('city').add(new Option(c.name, id));
for (const [id, p] of Object.entries(PRESETS)) $('weather').add(new Option(p.label, id));

$('city').addEventListener('change', (e) => {
  userPickedCity = true;
  showCity(e.target.value === 'here' ? myLocation : byId(e.target.value));
});
$('locate').addEventListener('click', () => {
  userPickedCity = false;
  locate();
});
$('weather').addEventListener('change', (e) => {
  weatherChoice = e.target.value;
  updatePanel();
});
$('time').addEventListener('input', (e) => {
  manualHour = Number(e.target.value);
  updatePanel();
});
$('now').addEventListener('click', () => {
  manualHour = null;
  updatePanel();
});
$('landmarks').addEventListener('change', (e) => {
  if (e.target.value === '') { flyTo(homeTarget, startDistance); hideLearn(); }
  else viewLandmark(model.landmarks[e.target.value]);
});
$('show-labels').addEventListener('change', (e) => (showLabels = e.target.checked));
function setCollapsed(hidden) {
  $('panel').classList.toggle('collapsed', hidden);
  $('toggle').textContent = hidden ? 'Show controls' : 'Hide controls';
  $('toggle').setAttribute('aria-expanded', String(!hidden));
}
$('toggle').addEventListener('click', () => {
  setCollapsed(!$('panel').classList.contains('collapsed'));
});

// Optionally tuck the controls away after the user changes city, so the scene is visible.
const AUTO_COLLAPSE_KEY = 'serene-city:autoCollapse';
const store = {
  get: (key) => { try { return localStorage.getItem(key); } catch { return null; } },
  set: (key, value) => { try { localStorage.setItem(key, value); } catch { /* private mode */ } },
};
const saved = store.get(AUTO_COLLAPSE_KEY);
$('auto-collapse').checked = saved === null ? matchMedia('(pointer: coarse)').matches : saved === '1';
$('auto-collapse').addEventListener('change', (e) => store.set(AUTO_COLLAPSE_KEY, e.target.checked ? '1' : '0'));
const collapseAfterCityChange = () => $('auto-collapse').checked && setCollapsed(true);
$('city').addEventListener('change', collapseAfterCityChange);
$('locate').addEventListener('click', collapseAfterCityChange);

// URL options for previewing, e.g. ?city=london&time=18.5&weather=rain
const params = new URLSearchParams(location.search);
if (params.has('time')) manualHour = Number(params.get('time'));
if (PRESETS[params.get('weather')]) $('weather').value = weatherChoice = params.get('weather');
const asked = CITIES[params.get('city')] ? params.get('city') : null;
showCity(byId(asked ?? defaultCityId()));
if (manualHour !== null) $('time').value = manualHour;
if (!asked) locate();
const focus = model.landmarks[Number(params.get('focus') ?? NaN)];
if (focus) {
  viewLandmark(focus);
  camera.position.copy(flight.position);
  controls.target.copy(flight.target);
  flight = null;
}

setInterval(updatePanel, 10000);
setInterval(refreshWeather, WEATHER_REFRESH_MS);

const clock = new THREE.Clock();
let elapsed = 0;
let snowCover = null;

let frame = 0;
renderer.setAnimationLoop(() => {
  if (document.hidden) return clock.getDelta(); // nothing to draw; discard the gap so dt does not jump
  const dt = Math.min(clock.getDelta(), 0.05);
  elapsed += dt;
  uniforms.uTime.value = elapsed;
  const weather = currentWeather();
  const flash = effects.update(dt, elapsed, weather);
  sky.update(sunPosition(sceneDate(), city.lat, city.lon), { ...weather, flash });
  model.update(elapsed);
  const targetSnow = weather.snow > 0 ? 1 : 0;
  snowCover = snowCover === null ? targetSnow : snowCover + (targetSnow - snowCover) * Math.min(dt, 1);
  model.setSnow(snowCover);
  controls.autoRotate = !reducedMotion && performance.now() - lastTouched > 8000;
  if (flight) {
    const ease = reducedMotion ? 1 : 1 - Math.exp(-dt * 3);
    camera.position.lerp(flight.position, ease);
    controls.target.lerp(flight.target, ease);
    if (camera.position.distanceTo(flight.position) < 0.5) flight = null;
  }
  controls.update();
  renderer.render(scene, camera);
  if (frame++ % quality.labelEvery === 0) placeLabels();
});
