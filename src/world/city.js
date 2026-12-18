import * as THREE from 'three';
import { uniforms, lambert, add, seededRandom } from '../core/shared.js';
import { gableGeometry, setNightGlow } from './kit.js';
import { crownGeometry, pineGeometry, palmGeometry, car, doubleDecker, bus, rickshaw, boat } from './props.js';
import { landmarksFor } from '../landmarks/index.js';

const BLOCK = 12; // distance between road centres
const ROAD = 3;
const EXTENT = 108; // buildings live inside this radius
const SEA_Z = 40;

const riverCentre = (x) => 25 + Math.sin(x * 0.035) * 7;
const LAKE = { x: 34, z: 36, r: 19 };

function isWater(city, x, z, pad = 0) {
  if (city.water === 'sea') return z > SEA_Z - pad;
  if (city.water === 'river') return Math.abs(z - riverCentre(x)) < 8 + pad;
  if (city.water === 'lake') return Math.hypot(x - LAKE.x, z - LAKE.z) < LAKE.r + pad;
  return false;
}

// Draws framed windows on ordinary buildings. Each window has its own
// threshold, so they switch on one by one as night falls.
function windowMaterial() {
  const material = new THREE.MeshLambertMaterial({ color: 0xffffff });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uNight = uniforms.uNight;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vPos;\nvarying vec3 vFace;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vPos = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xyz;
        vFace = normal;`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uNight;
        varying vec3 vPos;
        varying vec3 vFace;
        float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
        float inside(vec2 f, vec2 lo, vec2 hi) {
          vec2 w = fwidth(f) * 0.75 + 0.001;
          vec2 s = smoothstep(lo - w, lo + w, f) - smoothstep(hi - w, hi + w, f);
          return s.x * s.y;
        }`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        if (abs(vFace.y) < 0.5) {
          float along = abs(vFace.x) > 0.5 ? vPos.z : vPos.x;
          vec2 grid = vec2(along / 0.95, (vPos.y - 0.1) / 1.45);
          vec2 f = fract(grid);
          float above = step(1.3, vPos.y);
          float frame = inside(f, vec2(0.16, 0.2), vec2(0.84, 0.84)) * above;
          float pane = inside(f, vec2(0.24, 0.27), vec2(0.76, 0.77)) * above;
          float mullion = inside(f, vec2(0.48, 0.27), vec2(0.52, 0.77)) * above;
          float sill = inside(f, vec2(0.13, 0.15), vec2(0.87, 0.21)) * above;
          float id = hash(vec3(floor(grid), floor(vPos.x / 4.5) + floor(vPos.z / 4.5) * 31.0 + vFace.x * 7.0));
          float on = step(1.0 - uNight * 0.55, id);
          vec3 sky = mix(vec3(0.09, 0.14, 0.2), vec3(0.3, 0.42, 0.52), f.y);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.3 + 0.08, max(frame, sill));
          diffuseColor.rgb = mix(diffuseColor.rgb, sky, pane * (1.0 - mullion));
          totalEmissiveRadiance += pane * (1.0 - mullion) * on * vec3(1.0, 0.74, 0.4) * (0.6 + 0.4 * hash(vec3(id)));
        }`,
      );
  };
  return material;
}

// Gentle sway for tree tops, stronger when it is windy.
function foliageMaterial() {
  const material = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uWind = uniforms.uWind;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;\nuniform float uWind;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        float phase = instanceMatrix[3][0] * 0.7 + instanceMatrix[3][2] * 0.4;
        float sway = sin(uTime * (1.0 + uWind * 2.0) + phase) * (0.04 + uWind * 0.22);
        transformed.x += sway * (position.y + 1.0) * 0.5;`,
      );
  };
  return material;
}

function waterMaterial() {
  const material = new THREE.MeshPhongMaterial({ color: 0x5f9db5, shininess: 90, specular: 0x667788 });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uWind = uniforms.uWind;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPos = (modelMatrix * vec4(position, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;\nuniform float uWind;\nvarying vec3 vPos;')
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        float s = 0.04 + uWind * 0.12;
        float nx = sin(vPos.x * 0.7 + uTime * 1.1) + sin((vPos.x + vPos.z) * 1.3 - uTime * 1.4);
        float nz = sin(vPos.z * 0.9 - uTime * 0.9) + sin((vPos.x - vPos.z) * 1.1 + uTime);
        normal = normalize(normal + (viewMatrix * vec4(nx * s, 0.0, nz * s, 0.0)).xyz);`,
      );
  };
  return material;
}

/** Collects transforms, then builds a single InstancedMesh. */
function batch(geometry, material, shadows = true) {
  const items = [];
  const dummy = new THREE.Object3D();
  return {
    push(x, y, z, sx, sy, sz, color, ry = 0) {
      items.push({ x, y, z, sx, sy, sz, color, ry });
    },
    build(parent) {
      if (!items.length) return;
      const mesh = new THREE.InstancedMesh(geometry, material, items.length);
      const c = new THREE.Color();
      items.forEach((it, i) => {
        dummy.position.set(it.x, it.y, it.z);
        dummy.scale.set(it.sx, it.sy, it.sz);
        dummy.rotation.set(0, it.ry, 0);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        mesh.setColorAt(i, c.set(it.color));
      });
      mesh.castShadow = shadows;
      mesh.receiveShadow = true;
      parent.add(mesh);
    },
  };
}

function flatShape(points, material, y) {
  const shape = new THREE.Shape(points.map(([x, z]) => new THREE.Vector2(x, -z)));
  const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2), material);
  mesh.position.y = y;
  mesh.receiveShadow = true;
  return mesh;
}

/** A hill with gullies and ridges. Returns its mesh and a height lookup. */
function makeHill({ x, z, r, h, color, snow, sharp, seed }) {
  const geometry = new THREE.RingGeometry(0.01, r, 72, 24).rotateX(-Math.PI / 2);
  const heightAt = (dx, dz) => {
    const d = Math.min(Math.hypot(dx, dz) / r, 1);
    const a = Math.atan2(dz, dx);
    const base = sharp ? (1 - d) ** 1.35 : Math.cos((d * Math.PI) / 2) ** 1.7;
    const ridges = Math.sin(a * 5 + seed + d * 4) * 0.55 + Math.sin(a * 11 - seed * 2 + d * 9) * 0.3 + Math.sin(a * 23 + d * 17) * 0.15;
    return h * base * (1 + ridges * (sharp ? 0.45 : 0.22) * Math.min(d * 2.5, 1));
  };
  const p = geometry.attributes.position;
  const colors = [];
  const rock = new THREE.Color(color);
  const white = new THREE.Color(0xf4f7fa);
  for (let i = 0; i < p.count; i++) {
    const y = heightAt(p.getX(i), p.getZ(i));
    p.setY(i, y - 0.15);
    const capped = snow && y > h * (0.58 + Math.sin(p.getX(i) * 0.7) * 0.05);
    // vertex colours multiply the material colour
    colors.push(capped ? white.r / rock.r : 1, capped ? white.g / rock.g : 1, capped ? white.b / rock.b : 1);
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  const material = new THREE.MeshLambertMaterial({ color, vertexColors: true, flatShading: true });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, 0, z);
  mesh.receiveShadow = true;
  return { mesh, material, x, z, r, h, heightAt: (wx, wz) => heightAt(wx - x, wz - z) };
}

/** Bounds of a model, ignoring light beams. */
function solidBounds(object) {
  const bounds = new THREE.Box3();
  object.updateMatrixWorld(true);
  object.traverse((o) => {
    if (!o.isMesh || o.material.depthWrite === false) return;
    o.geometry.computeBoundingBox();
    bounds.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));
  });
  return bounds;
}

export function buildCity(city) {
  const rand = seededRandom(city.id);
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const root = new THREE.Group();
  const updates = [];
  const snowable = []; // materials that whiten when it snows
  const white = new THREE.Color(0xeef2f6);
  const snowy = (material) => {
    snowable.push({ material, base: material.color.clone() });
    return material;
  };
  const tint = (color) => snowy(lambert(color));

  add(root, new THREE.CircleGeometry(520, 96).rotateX(-Math.PI / 2), tint(city.ground)).castShadow = false;

  // --- water ---
  const water = waterMaterial();
  const bank = tint(0xb9b2a0);
  if (city.water === 'sea') {
    root.add(flatShape([[-520, SEA_Z], [520, SEA_Z], [520, 540], [-520, 540]], water, 0.15));
    if (city.beach) root.add(flatShape([[-250, SEA_Z - 7], [250, SEA_Z - 7], [250, SEA_Z], [-250, SEA_Z]], tint(0xead9a6), 0.12));
    else add(root, new THREE.BoxGeometry(500, 0.7, 0.9), bank, 0, 0.2, SEA_Z);
  } else if (city.water === 'river') {
    const top = [];
    const bottom = [];
    for (let x = -360; x <= 360; x += 3) {
      top.push([x, riverCentre(x) - 8]);
      bottom.unshift([x, riverCentre(x) + 8]);
    }
    root.add(flatShape([...top, ...bottom], water, 0.15));
    // stone embankments
    const stones = batch(new THREE.BoxGeometry(1, 1, 1), lambert(0xffffff));
    for (let x = -150; x < 150; x += 3) {
      const slope = -Math.atan(Math.cos(x * 0.035) * 0.245);
      for (const s of [-8.2, 8.2]) stones.push(x, 0.25, riverCentre(x) + s, 3.15, 0.7, 0.6, 0xc3bba8, slope);
    }
    stones.build(root);
  } else if (city.water === 'lake') {
    add(root, new THREE.CircleGeometry(LAKE.r, 96).rotateX(-Math.PI / 2), water, LAKE.x, 0.15, LAKE.z).castShadow = false;
    add(root, new THREE.TorusGeometry(LAKE.r, 0.45, 8, 96).rotateX(Math.PI / 2), bank, LAKE.x, 0.2, LAKE.z);
  }

  // --- hills ---
  const hills = [];
  const hill = (options) => {
    const made = makeHill({ seed: rand() * 10, ...options });
    snowy(made.material);
    root.add(made.mesh);
    hills.push(made);
    return made;
  };
  if (city.hills === 'mountains') {
    for (let i = 0; i < 12; i++) {
      hill({ x: -240 + i * 43 + rand() * 14, z: -185 - rand() * 40, r: 46 + rand() * 20, h: 45 + rand() * 38, color: city.hillColor, snow: true, sharp: true });
    }
  } else if (city.hills === 'low') {
    for (let i = 0; i < 12; i++) hill({ x: -240 + i * 43 + rand() * 15, z: -165 - rand() * 35, r: 42 + rand() * 22, h: 16 + rand() * 18, color: city.hillColor });
  } else if (city.hills === 'mount') {
    hill({ x: -30, z: -72, r: 44, h: 24, color: 0x6f8f5e });
  }

  // --- landmarks ---
  const landmarks = landmarksFor(city.id);
  const info = [];
  for (const mark of landmarks) {
    let y = 0;
    if (mark.onHill) {
      const under =
        hills.find((h) => Math.hypot(h.x - mark.x, h.z - mark.z) < h.r * 0.4) ??
        hill({ x: mark.x, z: mark.z, r: 30, h: 19, color: city.hillColor ?? 0x6f8f5e });
      y = under.heightAt(mark.x, mark.z) - 0.8;
    }
    mark.object.position.set(mark.x, y, mark.z);
    root.add(mark.object);
    if (mark.update) updates.push((t) => mark.update(t, uniforms.uNight.value));
    const bounds = solidBounds(mark.object);
    const size = bounds.getSize(new THREE.Vector3());
    const centre = bounds.getCenter(new THREE.Vector3());
    info.push({ name: mark.name, centre, top: new THREE.Vector3(centre.x, bounds.max.y + 2.5, centre.z), size: Math.max(size.x, size.y, size.z) });
  }
  updates.push(() => setNightGlow(uniforms.uNight.value));

  const blocked = (x, z, pad) =>
    isWater(city, x, z, pad) ||
    (city.beach && z > SEA_Z - 9) ||
    landmarks.some((m) => m.clear && Math.abs(x - m.x) < m.clear[0] + pad && Math.abs(z - m.z) < m.clear[1] + pad) ||
    hills.some((h) => Math.hypot(x - h.x, z - h.z) < h.r * 0.8);

  // --- instanced parts ---
  const unitBox = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  const bodies = batch(unitBox, windowMaterial());
  const trims = batch(unitBox, lambert(0xffffff, { flatShading: false }));
  const roofs = batch(gableGeometry(1, 1, 1), lambert(0xffffff));
  const rounds = batch(new THREE.CylinderGeometry(0.5, 0.5, 1, 16).translate(0, 0.5, 0), lambert(0xffffff, { flatShading: false }));
  const pads = batch(unitBox, snowy(lambert(0xffffff)), false);
  const trunks = batch(new THREE.CylinderGeometry(0.13, 0.24, 1, 8).translate(0, 0.5, 0), lambert(0xffffff, { flatShading: false }));
  const foliage = foliageMaterial();
  const crowns = batch(crownGeometry(), foliage);
  const pines = batch(pineGeometry(), foliage);
  const palms = batch(palmGeometry(), foliage);
  const greens = [0x5f8f4e, 0x75a35a, 0x4e7d52, 0x88ad5f, 0x69974f];

  const tree = (x, z, base = 0, type = pick(city.trees)) => {
    const s = 0.75 + rand() * 0.5;
    if (type === 'palm') {
      trunks.push(x, base, z, s * 0.9, s * 4.4, s * 0.9, 0x8d6e4f);
      palms.push(x, base + s * 4.5, z, s, s, s, pick(greens), rand() * 6);
    } else if (type === 'pine') {
      trunks.push(x, base, z, s, s * 1.2, s, 0x6e523b);
      pines.push(x, base + s * 2, z, s, s * 1.15, s, pick([0x3f6b4c, 0x355c47, 0x4c7a55]), rand() * 6);
    } else {
      trunks.push(x, base, z, s * 1.1, s * 1.7, s * 1.1, 0x7a5a40);
      const color = city.blossom && rand() < 0.22 ? city.blossom : pick(greens);
      crowns.push(x, base + s * 2.3, z, s, s, s, color, rand() * 6);
    }
  };

  const building = (x, z, h, typical) => {
    const w = 2.5 + rand() * 1.3;
    const d = 2.5 + rand() * 1.3;
    const color = pick(city.colors);
    const trim = new THREE.Color(color).lerp(white, 0.5).getHex();
    const tall = h > typical * 1.5;
    const mainH = tall ? h * 0.78 : h;

    bodies.push(x, 0, z, w, mainH, d, color);
    // ground floor: shopfront, door and awning
    trims.push(x, 0, z, w + 0.18, 1.15, d + 0.18, new THREE.Color(color).multiplyScalar(0.62).getHex());
    trims.push(x, 1.15, z, w + 0.34, 0.12, d + 0.34, trim);
    trims.push(x - w * 0.2, 0, z + d / 2 + 0.1, 0.5, 0.9, 0.05, 0x35241c);
    trims.push(x + w * 0.2, 0.2, z + d / 2 + 0.1, w * 0.34, 0.65, 0.05, 0x9fc8d8);
    if (rand() < 0.4) trims.push(x, 0.95, z + d / 2 + 0.35, w * 0.9, 0.1, 0.6, pick([0xc4473c, 0x2f7a68, 0xe5a93c, 0x3f6f9f]));
    // corner pilasters and cornice
    if (rand() < 0.5) for (const dx of [-1, 1]) for (const dz of [-1, 1]) trims.push(x + (dx * w) / 2, 1.2, z + (dz * d) / 2, 0.22, mainH - 1.2, 0.22, trim);
    trims.push(x, mainH - 0.12, z, w + 0.36, 0.26, d + 0.36, trim);

    let top = mainH;
    let tw = w;
    let td = d;
    if (tall) {
      tw = w * 0.72;
      td = d * 0.72;
      bodies.push(x, mainH, z, tw, h - mainH, td, color);
      trims.push(x, h - 0.1, z, tw + 0.28, 0.22, td + 0.28, trim);
      top = h;
    }

    if (!tall && h < typical * 1.3 && rand() < city.roofs) {
      const tile = pick([0x9c4f3d, 0x6d7478, 0x8a6552, 0x585f66]);
      const turned = rand() < 0.5;
      const rise = 1 + rand() * 0.8;
      roofs.push(x, top + 0.1, z, (turned ? d : w) + 0.4, rise, (turned ? w : d) + 0.4, tile, turned ? Math.PI / 2 : 0);
      for (const s of [-0.28, 0.22]) {
        if (rand() < 0.4) continue;
        trims.push(x + w * s, top, z - d * 0.18, 0.32, rise + 0.35, 0.32, 0xa8604a);
        trims.push(x + w * s, top + rise + 0.35, z - d * 0.18, 0.42, 0.12, 0.42, 0x4a4440);
      }
      return;
    }
    // flat roof with parapet and clutter
    for (const s of [-1, 1]) {
      trims.push(x, top, z + (s * td) / 2, tw, 0.35, 0.14, trim);
      trims.push(x + (s * tw) / 2, top, z, 0.14, 0.35, td, trim);
    }
    trims.push(x - tw * 0.18, top, z + td * 0.15, 0.7, 0.4, 0.55, 0xbfc3c4);
    if (rand() < 0.5) trims.push(x + tw * 0.1, top, z - td * 0.2, 0.9, 0.9, 0.8, 0x9a958a);
    if (city.tanks && rand() < 0.55) {
      const tank = pick([0x2f3237, 0x3d6a8c, 0x2f3237]);
      for (const dx of [-0.25, 0.25]) trims.push(x + tw * 0.2 + dx, top, z + td * 0.1, 0.1, 0.6, 0.1, 0x6b6b6b);
      rounds.push(x + tw * 0.2, top + 0.6, z + td * 0.1, 0.8, 0.85, 0.8, tank);
    } else if (h > 20 && rand() < 0.6) {
      rounds.push(x, top, z, 0.12, 3.5 + rand() * 2, 0.12, 0x9aa0a4);
      trims.push(x, top + 1.8, z, 0.8, 0.08, 0.08, 0x9aa0a4);
    }
    // balconies
    if (city.tanks && rand() < 0.55) {
      for (let y = 2.65; y < mainH - 0.8; y += 1.45) {
        trims.push(x, y, z + d / 2 + 0.3, w * 0.86, 0.12, 0.6, trim);
        trims.push(x, y + 0.45, z + d / 2 + 0.58, w * 0.86, 0.07, 0.07, 0x55504a);
      }
    }
  };

  const [typical, tallest] = city.height;
  const plot = (BLOCK - ROAD) / 2;
  for (let bx = -EXTENT; bx < EXTENT; bx += BLOCK) {
    for (let bz = -EXTENT; bz < EXTENT; bz += BLOCK) {
      for (const [i, j] of [[0, 0], [0, 1], [1, 0], [1, 1]]) {
        const x = bx + ROAD / 2 + plot * (i + 0.5);
        const z = bz + ROAD / 2 + plot * (j + 0.5);
        const distance = Math.hypot(x, z);
        if (distance > EXTENT || blocked(x, z, 2.4)) continue;
        // thinner towards the edge of town
        if (rand() > city.density * (1 - Math.max(0, distance - 65) / 75)) {
          pads.push(x, 0, z, plot - 0.15, 0.14, plot - 0.15, new THREE.Color(city.ground).multiplyScalar(0.86).getHex());
          for (let n = 0; n < 3; n++) tree(x + (rand() - 0.5) * 3, z + (rand() - 0.5) * 3);
          continue;
        }
        pads.push(x, 0, z, plot - 0.05, 0.16, plot - 0.05, 0xb5b0a4);
        const downtown = Math.max(0, 1 - Math.hypot(x + 20, z + 52) / 40);
        let h = typical * (0.45 + rand() * 0.7) + (rand() < 0.75 ? downtown * (tallest - typical) * (0.4 + rand() * 0.6) : 0);
        // keep the view to the landmarks open
        if (z > -14 && Math.abs(x) < 60) h = Math.min(h, typical * 0.75);
        const nearLandmark = landmarks.some((m) => m.clear && Math.hypot(x - m.x, z - m.z) < Math.max(...m.clear) + 11);
        if (nearLandmark) h = Math.min(h, typical * 0.8);
        building(x, z, Math.max(h, 2.2), typical);
      }
    }
  }
  // greenery beyond the built-up area
  for (let n = 0; n < 650; n++) {
    const a = rand() * Math.PI * 2;
    const r = EXTENT + 2 + rand() * 90;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (!blocked(x, z, 2)) tree(x, z);
  }
  // woodland on nearby hills
  for (const h of hills) {
    if (h.z < -150) continue;
    for (let n = 0; n < 260; n++) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * h.r * 0.85;
      const x = h.x + Math.cos(a) * r;
      const z = h.z + Math.sin(a) * r;
      const onLandmark = landmarks.some((m) => m.onHill && Math.hypot(x - m.x, z - m.z) < 9);
      if (!onLandmark) tree(x, z, h.heightAt(x, z) - 0.8);
    }
  }

  // --- roads, markings and street lamps ---
  const roads = batch(new THREE.BoxGeometry(1, 1, 1), snowy(lambert(0x6d6c71)), false);
  const paint = batch(new THREE.BoxGeometry(1, 1, 1), lambert(0xffffff), false);
  const poles = batch(new THREE.CylinderGeometry(0.06, 0.09, 1, 6).translate(0, 0.5, 0), lambert(0xffffff));
  const bulbMaterial = new THREE.MeshBasicMaterial({ color: 0xdddddd });
  const bulbs = batch(new THREE.SphereGeometry(0.2, 8, 6), bulbMaterial, false);
  const lanes = [];
  for (let line = -EXTENT; line <= EXTENT; line += BLOCK) {
    for (const axis of ['x', 'z']) {
      let start = null;
      for (let s = -EXTENT; s <= EXTENT + 3; s += 3) {
        const x = axis === 'x' ? s : line;
        const z = axis === 'x' ? line : s;
        const open = s <= EXTENT && Math.hypot(x, z) <= EXTENT + 4 && !blocked(x, z, 0.5);
        if (open && start === null) start = s;
        if (!open && start !== null) {
          const length = s - 3 - start;
          if (length > 3) {
            const mid = start + length / 2;
            if (axis === 'x') roads.push(mid, 0.12, line, length, 0.12, ROAD * 0.8, 0xffffff);
            else roads.push(line, 0.13, mid, ROAD * 0.8, 0.12, length, 0xffffff);
            for (let k = 1; k < length; k += 2.4) {
              if (axis === 'x') paint.push(start + k, 0.2, line, 1, 0.02, 0.1, 0xe9e4d2);
              else paint.push(line, 0.21, start + k, 0.1, 0.02, 1, 0xe9e4d2);
            }
            for (let k = 3; k < length; k += BLOCK) {
              const lx = axis === 'x' ? start + k : line + 1.35;
              const lz = axis === 'x' ? line + 1.35 : start + k;
              poles.push(lx, 0, lz, 1, 2.2, 1, 0x3c4146);
              bulbs.push(lx, 2.3, lz, 1, 1, 1, 0xffffff);
            }
            if (length > 20) lanes.push({ axis, line, start, length });
          }
          start = null;
        }
      }
    }
  }
  [bodies, trims, roofs, rounds, pads, trunks, crowns, pines, palms, roads, paint, poles, bulbs].forEach((b) => b.build(root));
  const bulbDay = new THREE.Color(0xc9ccd0);
  const bulbNight = new THREE.Color(0xffd58a);
  updates.push(() => bulbMaterial.color.copy(bulbDay).lerp(bulbNight, uniforms.uNight.value));

  // --- traffic, with a local flavour ---
  const cars = [0xd8574a, 0xf0c04f, 0x5b8fc7, 0xf1efe8, 0x4f5660, 0x3f8f77].map(car);
  const indian = Boolean(city.tanks);
  const special = city.id === 'london' ? doubleDecker()
    : indian ? rickshaw()
    : city.id === 'toronto' ? bus(0xc62f2f, 0xf2f0ea)
    : city.id === 'newyork' ? bus(0xf2c230, 0x2a2a2a)
    : bus(0xf0ede4, 0x2f6fae);
  for (let n = 0; n < Math.min(70, lanes.length * 2); n++) {
    const lane = pick(lanes);
    const dir = rand() < 0.5 ? 1 : -1;
    const vehicle = (rand() < (indian ? 0.4 : 0.18) ? special : pick(cars)).clone();
    root.add(vehicle);
    const offset = rand() * lane.length;
    const speed = 3 + rand() * 3;
    updates.push((t) => {
      const along = (offset + t * speed) % lane.length;
      const s = lane.start + (dir > 0 ? along : lane.length - along);
      if (lane.axis === 'x') {
        vehicle.position.set(s, 0.12, lane.line + dir * 0.6);
        vehicle.rotation.y = dir > 0 ? 0 : Math.PI;
      } else {
        vehicle.position.set(lane.line - dir * 0.6, 0.12, s);
        vehicle.rotation.y = dir > 0 ? -Math.PI / 2 : Math.PI / 2;
      }
    });
  }

  // --- boats ---
  if (city.water) {
    for (let n = 0; n < (city.water === 'sea' ? 8 : 4); n++) {
      const vessel = boat(pick([0xb5523f, 0x3f6f8f, 0xf0ece2, 0x2f5f56]), rand() < 0.55);
      root.add(vessel);
      const phase = rand() * 100;
      const speed = 0.6 + rand();
      const depth = SEA_Z + 7 + rand() * 50;
      const radius = 6 + rand() * 8;
      const lane = ((n % 3) - 1) * 3.4;
      updates.push((t) => {
        const bob = Math.sin(t * 1.3 + phase) * 0.1;
        if (city.water === 'lake') {
          const a = phase + (t * speed) / radius / 2;
          vessel.position.set(LAKE.x + Math.cos(a) * radius, bob, LAKE.z + Math.sin(a) * radius);
          vessel.rotation.y = -a - Math.PI / 2;
        } else {
          const x = ((phase * 7 + t * speed) % 220) - 110;
          vessel.position.set(x, bob, city.water === 'sea' ? depth : riverCentre(x) + lane);
          vessel.rotation.y = city.water === 'sea' ? 0 : -Math.atan(Math.cos(x * 0.035) * 0.245);
        }
      });
    }
  }

  // --- birds ---
  const wingShape = new THREE.Shape([[0.28, 0], [0.12, 0.7], [-0.2, 1.4], [-0.24, 0.6], [-0.3, 0]].map(([x, y]) => new THREE.Vector2(x, y)));
  const wing = new THREE.ShapeGeometry(wingShape).rotateX(Math.PI / 2);
  const bodyShape = new THREE.SphereGeometry(0.22, 10, 8).scale(2.2, 0.8, 0.8);
  const feather = new THREE.MeshBasicMaterial({ color: 0x38404a, side: THREE.DoubleSide });
  const birds = [];
  for (let n = 0; n < 18; n++) {
    const bird = new THREE.Group();
    const left = new THREE.Mesh(wing, feather);
    const right = new THREE.Mesh(wing, feather);
    right.scale.z = -1;
    bird.add(left, right, new THREE.Mesh(bodyShape, feather));
    bird.scale.setScalar(0.8);
    root.add(bird);
    birds.push(bird);
    const lag = n * 0.07 + rand() * 0.08;
    const spread = rand() * 8;
    const flap = rand() * 6;
    updates.push((t) => {
      const a = t * 0.08 - lag;
      const r = 55 + spread;
      bird.position.set(Math.cos(a) * r, 46 + Math.sin(t * 0.4 + flap) * 2 + spread * 0.5, Math.sin(a) * r);
      bird.rotation.y = -a - Math.PI / 2;
      left.rotation.x = -Math.sin(t * 7 + flap) * 0.6;
      right.rotation.x = -left.rotation.x;
    });
  }
  updates.push(() => birds.forEach((b) => (b.visible = uniforms.uNight.value < 0.5)));

  return {
    root,
    landmarks: info,
    update: (t) => updates.forEach((u) => u(t)),
    setSnow(amount) {
      for (const { material, base } of snowable) material.color.copy(base).lerp(white, amount * 0.8);
    },
    dispose() {
      root.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
        if (o.isInstancedMesh) o.dispose();
      });
    },
  };
}
