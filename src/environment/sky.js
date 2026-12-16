import * as THREE from 'three';
import { uniforms } from '../core/shared.js';
import { quality } from '../core/quality.js';

const RAD = Math.PI / 180;

/** Sun altitude and azimuth (radians, azimuth clockwise from north). */
export function sunPosition(date, lat, lon) {
  const days = date.getTime() / 86400000 - 10957.5; // since J2000
  const anomaly = (357.5291 + 0.98560028 * days) * RAD;
  const centre = (1.9148 * Math.sin(anomaly) + 0.02 * Math.sin(2 * anomaly)) * RAD;
  const ecliptic = anomaly + centre + (102.9372 + 180) * RAD;
  const obliquity = 23.4397 * RAD;
  const declination = Math.asin(Math.sin(obliquity) * Math.sin(ecliptic));
  const ascension = Math.atan2(Math.cos(obliquity) * Math.sin(ecliptic), Math.cos(ecliptic));
  const hourAngle = (280.16 + 360.9856235 * days + lon) * RAD - ascension;
  const phi = lat * RAD;
  const altitude = Math.asin(Math.sin(phi) * Math.sin(declination) + Math.cos(phi) * Math.cos(declination) * Math.cos(hourAngle));
  const azimuth = Math.PI + Math.atan2(Math.sin(hourAngle), Math.cos(hourAngle) * Math.sin(phi) - Math.tan(declination) * Math.cos(phi));
  return { altitude, azimuth };
}

// Sky colours keyed by sun altitude in degrees.
const KEYS = [
  { at: -18, top: 0x070c1f, horizon: 0x131c38, light: 0x8fa6d9, sun: 0.35, ambient: 0.5 },
  { at: -6, top: 0x1d2a55, horizon: 0x6a5a85, light: 0x9c9fd0, sun: 0.25, ambient: 0.65 },
  { at: 0, top: 0x4a6396, horizon: 0xf2a07b, light: 0xff9d6b, sun: 0.7, ambient: 0.85 },
  { at: 8, top: 0x6e9fd0, horizon: 0xf6d3a8, light: 0xffd2a1, sun: 1.7, ambient: 1.15 },
  { at: 25, top: 0x5b9bd8, horizon: 0xcfe6f2, light: 0xfff2dc, sun: 2.2, ambient: 1.35 },
  { at: 90, top: 0x4a8bd0, horizon: 0xc4e0f0, light: 0xffffff, sun: 2.4, ambient: 1.45 },
];

export function createSky(scene) {
  const skyUniforms = {
    top: { value: new THREE.Color() },
    horizon: { value: new THREE.Color() },
    sunDir: { value: new THREE.Vector3(0, 1, 0) },
    glow: { value: new THREE.Color() },
    clear: { value: 1 },
  };
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(800, 32, 16),
    new THREE.ShaderMaterial({
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform vec3 top, horizon, sunDir, glow;
        uniform float clear;
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          vec3 color = mix(horizon, top, pow(clamp(d.y * 1.8, 0.0, 1.0), 0.7));
          float s = max(dot(d, sunDir), 0.0);
          color += glow * clear * (pow(s, 12.0) * 0.25 + smoothstep(0.9993, 0.9996, s));
          gl_FragColor = vec4(color, 1.0);
          #include <colorspace_fragment>
        }`,
    }),
  );
  scene.add(dome);

  const starPoints = [];
  for (let i = 0; i < 900; i++) {
    const a = Math.random() * Math.PI * 2;
    const y = 0.05 + Math.random() * 0.95;
    const r = Math.sqrt(1 - y * y);
    starPoints.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(700));
  }
  const stars = new THREE.Points(
    new THREE.BufferGeometry().setFromPoints(starPoints),
    new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, transparent: true, fog: false }),
  );
  scene.add(stars);

  // The moon is decorative: it sits opposite the sun, not at its true position.
  const moon = new THREE.Mesh(new THREE.SphereGeometry(14, 20, 14), new THREE.MeshBasicMaterial({ color: 0xf3f0dd, fog: false, transparent: true }));
  scene.add(moon);

  const sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(quality.shadowMapSize, quality.shadowMapSize);
  Object.assign(sun.shadow.camera, { left: -135, right: 135, top: 135, bottom: -135, near: 10, far: 480 });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.5;
  scene.add(sun);
  const ambient = new THREE.HemisphereLight(0xffffff, 0x8a7f6a, 1);
  scene.add(ambient);

  scene.fog = new THREE.Fog(0xffffff, 220, 650);

  const top = new THREE.Color();
  const horizon = new THREE.Color();
  const light = new THREE.Color();
  const other = new THREE.Color();
  const grey = new THREE.Color();

  /** cloud: 0–1 cover, fog: 0–1 thickness, flash: lightning brightness */
  function update(position, { cloud, fog, gloom, flash }) {
    const degrees = position.altitude / RAD;
    let i = KEYS.findIndex((k) => k.at > degrees);
    if (i === -1) i = KEYS.length - 1;
    if (i === 0) i = 1;
    const a = KEYS[i - 1];
    const b = KEYS[i];
    const f = THREE.MathUtils.clamp((degrees - a.at) / (b.at - a.at), 0, 1);
    const mix = (key) => THREE.MathUtils.lerp(a[key], b[key], f);
    top.set(a.top).lerp(other.set(b.top), f);
    horizon.set(a.horizon).lerp(other.set(b.horizon), f);
    light.set(a.light).lerp(other.set(b.light), f);

    const night = 1 - THREE.MathUtils.smoothstep(degrees, -6, 8);
    uniforms.uNight.value = night;

    // overcast skies drift towards grey
    const overcast = Math.max(cloud * 0.7 + gloom * 0.3, fog);
    grey.set(0x9aa6b0).multiplyScalar(1 - night * 0.82 - gloom * 0.25);
    top.lerp(grey, overcast * 0.85);
    horizon.lerp(grey, overcast * 0.75);
    top.addScalar(flash * 0.5);
    horizon.addScalar(flash * 0.5);

    skyUniforms.top.value.copy(top);
    skyUniforms.horizon.value.copy(horizon);
    skyUniforms.glow.value.copy(light);
    skyUniforms.clear.value = (1 - overcast) * (degrees > -3 ? 1 : 0);

    const { altitude, azimuth } = position;
    const dir = skyUniforms.sunDir.value.set(
      Math.cos(altitude) * Math.sin(azimuth),
      Math.sin(altitude),
      -Math.cos(altitude) * Math.cos(azimuth),
    );
    // after sunset the same lamp acts as soft moonlight
    if (degrees > -3) sun.position.copy(dir);
    else sun.position.set(-dir.x, 0.8, -dir.z).normalize();
    sun.position.y = Math.max(sun.position.y, 0.12);
    sun.position.multiplyScalar(200);
    sun.color.copy(light);
    sun.intensity = mix('sun') * (1 - overcast * 0.75);
    ambient.intensity = mix('ambient') * (1 - gloom * 0.25) + flash * 2;
    ambient.color.copy(horizon).lerp(other.set(0xffffff), 0.5);

    scene.fog.color.copy(horizon);
    scene.fog.near = THREE.MathUtils.lerp(210, 40, fog) - gloom * 60;
    scene.fog.far = THREE.MathUtils.lerp(660, 260, fog) - gloom * 130;

    stars.material.opacity = Math.max(0, night - 0.4) * 1.6 * (1 - overcast);
    moon.position.set(-0.45, 0.4, -0.8).normalize().multiplyScalar(600);
    moon.material.opacity = night * (1 - overcast * 0.9);
    moon.visible = night > 0.05;
  }

  return { update };
}
