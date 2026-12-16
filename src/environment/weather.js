import * as THREE from 'three';
import { quality } from '../core/quality.js';
import { uniforms, lambert } from '../core/shared.js';

// What each kind of weather looks like. Values are 0–1.
export const PRESETS = {
  clear: { label: 'Clear', cloud: 0.1, fog: 0, rain: 0, snow: 0, gloom: 0, storm: false },
  cloudy: { label: 'Cloudy', cloud: 0.75, fog: 0, rain: 0, snow: 0, gloom: 0.15, storm: false },
  fog: { label: 'Fog', cloud: 0.5, fog: 0.9, rain: 0, snow: 0, gloom: 0, storm: false },
  rain: { label: 'Rain', cloud: 0.9, fog: 0.1, rain: 0.6, snow: 0, gloom: 0.5, storm: false },
  snow: { label: 'Snow', cloud: 0.8, fog: 0.2, rain: 0, snow: 0.8, gloom: 0.2, storm: false },
  storm: { label: 'Thunderstorm', cloud: 1, fog: 0.15, rain: 1, snow: 0, gloom: 0.8, storm: true },
};

// WMO weather codes, as returned by Open-Meteo.
function fromCode(code, cloudCover) {
  const cloud = cloudCover / 100;
  if (code >= 95) return { ...PRESETS.storm };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    const heavy = code === 75 || code === 86;
    return { ...PRESETS.snow, snow: heavy ? 1 : code === 71 ? 0.4 : 0.7 };
  }
  if (code >= 51 && code <= 82) {
    const drizzle = code <= 57;
    const heavy = code === 65 || code === 67 || code === 82;
    return {
      ...PRESETS.rain,
      label: drizzle ? 'Drizzle' : 'Rain',
      rain: drizzle ? 0.25 : heavy ? 0.9 : 0.55,
      gloom: drizzle ? 0.25 : 0.5,
    };
  }
  if (code === 45 || code === 48) return { ...PRESETS.fog, cloud };
  const label = code === 0 ? 'Clear' : code === 1 ? 'Mostly clear' : code === 2 ? 'Partly cloudy' : 'Overcast';
  return { ...PRESETS.clear, label, cloud, gloom: code === 3 ? 0.15 : 0 };
}

export async function fetchWeather(lat, lon) {
  // Two decimals is about 1 km: plenty for weather, and less precise than the real fix.
  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.search = new URLSearchParams({
    latitude: lat.toFixed(2),
    longitude: lon.toFixed(2),
    current: 'temperature_2m,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m',
  });
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`Weather request failed: ${response.status}`);
  const { current } = await response.json();
  return {
    ...fromCode(current.weather_code, current.cloud_cover),
    temperature: current.temperature_2m,
    wind: current.wind_speed_10m, // km/h
    windFrom: current.wind_direction_10m, // degrees
  };
}

const AREA = 130;
const CEILING = 70;

function flakeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 32;
  const ctx = canvas.getContext('2d');
  const fade = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  fade.addColorStop(0.4, 'rgba(255,255,255,1)');
  fade.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 32, 32);
  return new THREE.CanvasTexture(canvas);
}

function particles(count, isRain) {
  const perDrop = isRain ? 2 : 1;
  const positions = new Float32Array(count * perDrop * 3);
  const drops = Array.from({ length: count }, () => ({
    x: (Math.random() - 0.5) * AREA * 2,
    y: Math.random() * CEILING,
    z: (Math.random() - 0.5) * AREA * 2,
    s: 0.7 + Math.random() * 0.6,
  }));
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const object = isRain
    ? new THREE.LineSegments(geometry, new THREE.LineBasicMaterial({ color: 0xc4d6e8, transparent: true, opacity: 0.5 }))
    : new THREE.Points(geometry, new THREE.PointsMaterial({ map: flakeTexture(), size: 0.7, transparent: true, opacity: 0.9, depthWrite: false }));
  object.frustumCulled = false;

  function update(dt, t, amount, driftX, driftZ) {
    const active = Math.floor(count * amount);
    object.visible = active > 0;
    geometry.setDrawRange(0, active * perDrop);
    const fall = isRain ? 48 : 5;
    const push = isRain ? 10 : 6;
    for (let i = 0; i < active; i++) {
      const d = drops[i];
      d.y -= fall * d.s * dt;
      d.x += driftX * push * dt + (isRain ? 0 : Math.sin(t + i) * dt);
      d.z += driftZ * push * dt;
      if (d.y < 0) d.y += CEILING;
      if (Math.abs(d.x) > AREA) d.x -= Math.sign(d.x) * AREA * 2;
      if (Math.abs(d.z) > AREA) d.z -= Math.sign(d.z) * AREA * 2;
      positions.set([d.x, d.y, d.z], i * perDrop * 3);
      if (isRain) positions.set([d.x - driftX * 0.4, d.y + 1.6, d.z - driftZ * 0.4], i * 6 + 3);
    }
    geometry.attributes.position.needsUpdate = true;
  }
  return { object, update };
}

export function createWeatherEffects(scene) {
  const rain = particles(Math.round(4000 * quality.particleScale), true);
  const snow = particles(Math.round(3500 * quality.particleScale), false);
  scene.add(rain.object, snow.object);

  const cloudMaterial = lambert(0xffffff, { transparent: true, opacity: 0.92, emissive: 0x333a44 });
  const puff = new THREE.IcosahedronGeometry(1, 1);
  const clouds = Array.from({ length: 34 }, () => {
    const cloud = new THREE.Group();
    const size = 5 + Math.random() * 5;
    for (let i = 0; i < 5; i++) {
      const part = new THREE.Mesh(puff, cloudMaterial);
      part.position.set((i - 2) * size * 0.8, Math.random() * 2, (Math.random() - 0.5) * size);
      const s = size * (1 - Math.abs(i - 2) * 0.2) * (0.8 + Math.random() * 0.4);
      part.scale.set(s, s * 0.55, s * 0.8);
      cloud.add(part);
    }
    cloud.position.set((Math.random() - 0.5) * 440, 92 + Math.random() * 28, (Math.random() - 0.7) * 280);
    scene.add(cloud);
    return cloud;
  });

  let flash = 0;
  let nextStrike = 3;

  function update(dt, t, weather) {
    const wind = Math.min((weather.wind ?? 8) / 40, 1);
    uniforms.uWind.value = wind;
    const heading = ((weather.windFrom ?? 270) + 180) * (Math.PI / 180);
    const dx = Math.sin(heading) * wind;
    const dz = -Math.cos(heading) * wind;

    rain.update(dt, t, weather.rain, dx, dz);
    snow.update(dt, t, weather.snow, dx, dz);

    const visible = Math.round(weather.cloud * clouds.length);
    const shade = 1 - weather.gloom * 0.5 - uniforms.uNight.value * 0.65;
    cloudMaterial.color.setScalar(shade);
    cloudMaterial.emissive.setHex(0x333a44).multiplyScalar(1 - uniforms.uNight.value * 0.8);
    clouds.forEach((c, i) => {
      c.visible = i < visible;
      c.position.x += (Math.sin(heading) * (0.6 + wind * 6)) * dt;
      c.position.z += (-Math.cos(heading) * (0.6 + wind * 6)) * dt;
      if (Math.abs(c.position.x) > 230) c.position.x -= Math.sign(c.position.x) * 460;
      if (c.position.z > 90) c.position.z -= 290;
      if (c.position.z < -200) c.position.z += 290;
    });

    flash = Math.max(0, flash - dt * 3);
    if (weather.storm && t > nextStrike) {
      flash = 1;
      nextStrike = t + 6 + Math.random() * 12;
    }
    return flash;
  }

  return { update };
}
