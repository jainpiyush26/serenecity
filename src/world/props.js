// Trees, vehicles and boats.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { glass, bright, put, block, drum, strut, gable, bake } from './kit.js';

// ---------- tree geometry (instanced, so each is built once) ----------

function merge(parts) {
  const flat = parts.map((p) => {
    const g = p.index ? p.toNonIndexed() : p;
    g.deleteAttribute('uv');
    return g;
  });
  return mergeGeometries(flat);
}

/** A rounded crown made of overlapping leaf clumps, about 2 units across. */
export function crownGeometry() {
  return merge(
    [[0, 0, 0, 0.85], [0.62, -0.15, 0.1, 0.6], [-0.58, -0.1, -0.2, 0.62], [0.1, 0.62, -0.1, 0.62], [-0.15, -0.05, 0.62, 0.55], [0.2, -0.1, -0.62, 0.52]].map(
      ([x, y, z, r]) => new THREE.IcosahedronGeometry(r, 1).translate(x, y, z),
    ),
  );
}

export function pineGeometry() {
  return merge([[1.05, 1.3, -0.7], [0.85, 1.2, 0], [0.62, 1.15, 0.7], [0.38, 0.9, 1.35]].map(([r, h, y]) => new THREE.ConeGeometry(r, h, 11).translate(0, y, 0)));
}

/** Nine drooping fronds around the top of a palm. */
export function palmGeometry() {
  const fronds = Array.from({ length: 9 }, (_, i) => {
    const g = new THREE.PlaneGeometry(2.3, 0.62, 8, 2).translate(1.15, 0, 0).rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const t = p.getX(k) / 2.3;
      const edge = Math.abs(p.getZ(k)) / 0.31;
      p.setZ(k, p.getZ(k) * (1 - t * 0.85));
      p.setY(k, t * 1.1 - t * t * 1.7 - edge * 0.12);
    }
    g.computeVertexNormals();
    return g.rotateY((i / 9) * Math.PI * 2 + (i % 2) * 0.2);
  });
  return merge([...fronds, new THREE.IcosahedronGeometry(0.28, 1)]);
}

// ---------- vehicles (front is +x) ----------

const headlight = bright;
const taillight = new THREE.MeshBasicMaterial({ color: 0xff4a3d });

function wheels(g, x, z, r = 0.24) {
  for (const dx of [-x, x]) {
    for (const dz of [-z, z]) {
      drum(g, r, r, 0.18, 0x1d1f22, dx, r - 0.09, dz, 14).rotation.x = Math.PI / 2;
      drum(g, r * 0.45, r * 0.45, 0.2, 0xb9bec2, dx, r - 0.1, dz, 10).rotation.x = Math.PI / 2;
    }
  }
}

function lights(g, front, y, z) {
  for (const dz of [-z, z]) {
    block(g, 0.06, 0.14, 0.18, headlight, front, y, dz);
    block(g, 0.06, 0.14, 0.18, taillight, -front, y, dz);
  }
}

function extrudeSide(points, width) {
  const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
  return new THREE.ExtrudeGeometry(shape, { depth: width - 0.12, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2 }).translate(0, 0, -(width - 0.12) / 2);
}

export function car(color) {
  const g = new THREE.Group();
  put(g, extrudeSide([[-1, 0.28], [1, 0.28], [1.02, 0.58], [0.55, 0.68], [-0.98, 0.7]], 0.9), color);
  put(g, extrudeSide([[-0.72, 0.68], [0.45, 0.68], [0.12, 1.08], [-0.52, 1.08]], 0.82), glass);
  block(g, 0.6, 0.07, 0.84, color, -0.2, 1.1);
  wheels(g, 0.65, 0.46);
  lights(g, 1.07, 0.45, 0.27);
  return bake(g);
}

export function doubleDecker() {
  const g = new THREE.Group();
  const red = 0xc8201f;
  block(g, 3.8, 2.1, 1.2, red, 0, 0.35);
  for (const y of [0.95, 1.8]) block(g, 3.6, 0.45, 1.24, glass, -0.05, y);
  block(g, 0.05, 1.4, 1, glass, 1.9, 0.9);
  block(g, 3.6, 0.18, 1.1, 0xa81817, 0, 2.45);
  block(g, 3.84, 0.12, 1.25, 0xf0e8d0, 0, 1.55);
  wheels(g, 1.3, 0.6, 0.32);
  lights(g, 1.92, 0.55, 0.4);
  return bake(g);
}

export function bus(color, stripe) {
  const g = new THREE.Group();
  block(g, 4.2, 1.35, 1.15, color, 0, 0.35);
  block(g, 4, 0.55, 1.19, glass, -0.05, 0.95);
  block(g, 4.22, 0.18, 1.18, stripe, 0, 0.65);
  block(g, 3.2, 0.2, 0.9, stripe, 0, 1.7);
  wheels(g, 1.4, 0.58, 0.28);
  lights(g, 2.12, 0.5, 0.38);
  return bake(g);
}

/** The green-and-yellow auto rickshaw. */
export function rickshaw() {
  const g = new THREE.Group();
  put(g, extrudeSide([[-0.65, 0.25], [0.5, 0.25], [0.75, 0.65], [0.6, 0.75], [-0.65, 0.75]], 0.78), 0x2f8a4a);
  block(g, 0.08, 0.5, 0.72, glass, 0.52, 0.75);
  for (const z of [-0.36, 0.36]) block(g, 0.07, 0.55, 0.07, 0x222222, -0.55, 0.75, z);
  put(g, extrudeSide([[-0.7, 1.25], [0.6, 1.25], [0.4, 1.46], [-0.55, 1.46]], 0.82), 0xf0c22f);
  for (const [x, z] of [[0.58, 0], [-0.42, -0.4], [-0.42, 0.4]]) drum(g, 0.2, 0.2, 0.14, 0x1d1f22, x, 0.13, z, 12).rotation.x = Math.PI / 2;
  lights(g, 0.76, 0.45, 0.2);
  return bake(g);
}

// ---------- boats (bow is +x) ----------

export function boat(color, sailing) {
  const g = new THREE.Group();
  const hull = new THREE.Shape();
  hull.moveTo(-1.8, -0.62);
  hull.lineTo(0.8, -0.68);
  hull.quadraticCurveTo(1.8, -0.45, 2.3, 0);
  hull.quadraticCurveTo(1.8, 0.45, 0.8, 0.68);
  hull.lineTo(-1.8, 0.62);
  put(g, new THREE.ExtrudeGeometry(hull, { depth: 0.5, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.12, bevelSegments: 2 }).rotateX(-Math.PI / 2), color, 0, 0.2);
  block(g, 3, 0.08, 1, 0xd9c19a, -0.2, 0.82);
  if (sailing) {
    drum(g, 0.05, 0.07, 4.2, 0x6e523b, 0.2, 0.8, 0, 8);
    const sail = (points) => {
      const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
      put(g, new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: false }), 0xfaf6ec);
    };
    sail([[0.1, 1.4], [-1.7, 1.4], [0.1, 4.8]]);
    sail([[0.35, 1.2], [1.9, 1.1], [0.35, 4.2]]);
    strut(g, [0.2, 1.35, 0], [-1.7, 1.35, 0], 0.05, 0x6e523b);
  } else {
    block(g, 1.7, 0.7, 0.95, 0xf3f0e8, -0.4, 0.9);
    block(g, 1.75, 0.28, 1, glass, -0.4, 1.15);
    gable(g, 1.8, 0.2, 1.05, 0xc4473c, -0.4, 1.6);
    drum(g, 0.14, 0.14, 0.6, 0x33363a, -1, 1.7, 0, 10);
  }
  return bake(g);
}
