// Building blocks for detailed models. Unless noted, y is the BASE of a part,
// and facades face +z (towards the opening camera).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// ---------- materials ----------

const cache = new Map();
const WARM = new THREE.Color(0xffc98a);

/** Shared matte material. Glows faintly after dark, like floodlit stone. */
export function mat(color) {
  let m = cache.get(color);
  if (!m) {
    m = new THREE.MeshLambertMaterial({ color });
    m.emissive.set(color).multiply(WARM);
    m.emissiveIntensity = 0;
    cache.set(color, m);
  }
  return m;
}

/** Window glass: dark by day, warm light at night. */
export const glass = new THREE.MeshPhongMaterial({ color: 0x34495c, emissive: 0xffc46e, emissiveIntensity: 0, shininess: 80, specular: 0x8899aa });
/** Always bright: clock faces, beacons. */
export const bright = new THREE.MeshBasicMaterial({ color: 0xfff3cf });

export function setNightGlow(night) {
  for (const m of cache.values()) m.emissiveIntensity = night * 0.3;
  glass.emissiveIntensity = night * 0.85;
}

// ---------- basic parts ----------

export function put(g, geometry, material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, typeof material === 'number' ? mat(material) : material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  g.add(mesh);
  return mesh;
}

export const block = (g, w, h, d, m, x = 0, y = 0, z = 0) => put(g, new THREE.BoxGeometry(w, h, d), m, x, y + h / 2, z);

/** Round column or tapered drum. */
export const drum = (g, rTop, rBottom, h, m, x = 0, y = 0, z = 0, seg = 32) =>
  put(g, new THREE.CylinderGeometry(rTop, rBottom, h, seg), m, x, y + h / 2, z);

export const spire = (g, r, h, m, x = 0, y = 0, z = 0, seg = 16) => put(g, new THREE.ConeGeometry(r, h, seg), m, x, y + h / 2, z);

export const ball = (g, r, m, x = 0, y = 0, z = 0) => put(g, new THREE.SphereGeometry(r, 16, 12), m, x, y, z);

/** Four-sided pointed roof with crisp edges. */
export function pyramid(g, w, h, d, m, x = 0, y = 0, z = 0) {
  const geometry = new THREE.ConeGeometry(Math.SQRT1_2, 1, 4).rotateY(Math.PI / 4).toNonIndexed();
  geometry.scale(w, h, d);
  geometry.computeVertexNormals();
  return put(g, geometry, m, x, y + h / 2, z);
}

/** Pitched roof with its ridge running along x. */
export function gableGeometry(w, h, d) {
  const shape = new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(0, h)]);
  return new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: false }).translate(0, 0, -w / 2).rotateY(Math.PI / 2);
}
export const gable = (g, w, h, d, m, x = 0, y = 0, z = 0) => put(g, gableGeometry(w, h, d), m, x, y, z);

/** A rod between two points. */
export function strut(g, a, b, r, m, seg = 6) {
  const from = new THREE.Vector3(...a);
  const to = new THREE.Vector3(...b);
  const dir = to.clone().sub(from);
  const mesh = put(g, new THREE.CylinderGeometry(r, r, dir.length(), seg), m);
  mesh.position.copy(from).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

/** Rods joining a series of points, for cables, chains and ribs. */
export function path(g, points, r, m) {
  for (let i = 1; i < points.length; i++) strut(g, points[i - 1], points[i], r, m);
}

// ---------- architecture ----------

export function dome(g, r, m, x = 0, y = 0, z = 0, { squash = 1, ribs = 0, ribColor = 0xf1eadb } = {}) {
  const shell = put(g, new THREE.SphereGeometry(r, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), m, x, y, z);
  shell.scale.y = squash;
  for (let i = 0; i < ribs; i++) {
    const a = (i / ribs) * Math.PI * 2;
    const points = [];
    for (let j = 0; j <= 8; j++) {
      const t = (j / 8) * (Math.PI / 2) * 0.96;
      points.push([x + Math.cos(a) * Math.cos(t) * r * 1.01, y + Math.sin(t) * r * squash * 1.01, z + Math.sin(a) * Math.cos(t) * r * 1.01]);
    }
    path(g, points, r * 0.025, ribColor);
  }
  put(g, new THREE.TorusGeometry(r, r * 0.05, 6, 32), ribColor, x, y, z).rotation.x = Math.PI / 2;
}

/** Bulb-shaped dome with a gold finial, common on Indian architecture. */
export function onionDome(g, r, m, x = 0, y = 0, z = 0) {
  const profile = [[0.82, 0], [1.02, 0.25], [1, 0.55], [0.8, 0.9], [0.45, 1.15], [0.15, 1.3], [0.04, 1.5]].map(
    ([px, py]) => new THREE.Vector2(px * r, py * r),
  );
  put(g, new THREE.LatheGeometry(profile, 24), m, x, y, z);
  drum(g, r * 0.04, r * 0.07, r * 0.6, 0xd9ab36, x, y + r * 1.45, z, 8);
  ball(g, r * 0.12, 0xd9ab36, x, y + r * 1.75, z);
}

/** Small open pavilion: four columns under a dome. */
export function chhatri(g, s, m, x, y, z) {
  block(g, s * 2.4, s * 0.3, s * 2.4, m, x, y, z);
  for (const dx of [-1, 1]) for (const dz of [-1, 1]) drum(g, s * 0.16, s * 0.16, s * 1.5, m, x + dx * s * 0.8, y + s * 0.3, z + dz * s * 0.8, 10);
  block(g, s * 2.6, s * 0.3, s * 2.6, m, x, y + s * 1.8, z);
  onionDome(g, s, m, x, y + s * 2.1, z);
}

function archPath(target, cx, y, w, h) {
  const r = w / 2;
  target.moveTo(cx - r, y);
  target.lineTo(cx + r, y);
  target.lineTo(cx + r, y + h - r);
  target.absarc(cx, y + h - r, r, 0, Math.PI, false);
  target.lineTo(cx - r, y);
  return target;
}

/** A wall pierced by arched openings: [{ x, y, w, h }]. */
export function archedWall(g, w, h, d, openings, m, x = 0, y = 0, z = 0) {
  const shape = new THREE.Shape([[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]].map(([a, b]) => new THREE.Vector2(a, b)));
  for (const o of openings) shape.holes.push(archPath(new THREE.Path(), o.x, o.y ?? 0.15, o.w, o.h));
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false, curveSegments: 16 }).translate(0, 0, -d / 2);
  return put(g, geometry, m, x, y, z);
}

/** One arched window, optionally with a stone surround. */
export function archWindow(g, w, h, x, y, z, { turn = 0, frame, fill = glass } = {}) {
  const pane = (pw, ph, material, off, lift) => {
    const shape = archPath(new THREE.Shape(), 0, 0, pw, ph);
    const mesh = put(g, new THREE.ShapeGeometry(shape, 8), material, x + Math.sin(turn) * off, y + lift, z + Math.cos(turn) * off);
    mesh.rotation.y = turn;
    mesh.castShadow = false;
  };
  if (frame !== undefined) pane(w * 1.35, h * 1.1 + w * 0.15, frame, 0.04, -w * 0.12);
  pane(w, h, fill, 0.08, 0);
}

/**
 * A grid of windows across a wall. (x, y, z) is the bottom centre of the wall
 * surface; turn rotates it (0 faces +z, PI/2 faces +x).
 */
export function windows(g, { x = 0, y = 0, z = 0, width, height, cols, rows, turn = 0, frame }) {
  const cw = width / cols;
  const rh = height / rows;
  for (let i = 0; i < cols; i++) {
    const along = -width / 2 + cw * (i + 0.5);
    for (let j = 0; j < rows; j++) {
      archWindow(g, cw * 0.45, rh * 0.7, x + Math.cos(turn) * along, y + rh * j + rh * 0.15, z - Math.sin(turn) * along, { turn, frame });
    }
  }
}

/** Windows on all four sides of a w×d block centred at (x, z). */
export function windowsAround(g, { x = 0, y = 0, z = 0, w, d, height, cols, rows, sideCols = cols, frame }) {
  for (const [turn, off, span, n] of [[0, d / 2, w, cols], [Math.PI, d / 2, w, cols], [Math.PI / 2, w / 2, d, sideCols], [-Math.PI / 2, w / 2, d, sideCols]]) {
    windows(g, { x: x + Math.sin(turn) * off, y, z: z + Math.cos(turn) * off, width: span * 0.9, height, cols: n, rows, turn, frame });
  }
}

export function colonnade(g, { from, to, count, y = 0, z = 0, h, r = 0.35, m }) {
  for (let i = 0; i < count; i++) {
    const x = from + ((to - from) * i) / (count - 1);
    drum(g, r * 0.85, r, h, m, x, y, z, 12);
    block(g, r * 2.8, r * 0.7, r * 2.8, m, x, y, z);
    block(g, r * 2.8, r * 0.7, r * 2.8, m, x, y + h - r * 0.7, z);
  }
}

/** Triangular gable end above a colonnade. */
export function pediment(g, w, h, d, m, x, y, z) {
  const shape = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]);
  put(g, new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2), m, x, y, z);
}

export function steps(g, w, d, count, m, x, y, z) {
  for (let i = 0; i < count; i++) block(g, w - i * 0.8, 0.35, d - i * 0.8, m, x, y + i * 0.35, z);
}

/** Round clock with hour marks and hands. */
export function clockFace(g, r, x, y, z, turn = 0) {
  const face = new THREE.Group();
  face.position.set(x, y, z);
  face.rotation.y = turn;
  put(face, new THREE.CircleGeometry(r, 40), bright);
  put(face, new THREE.TorusGeometry(r, r * 0.09, 8, 40), 0x8a6a2c);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    put(face, new THREE.BoxGeometry(r * 0.06, r * 0.18, 0.05), 0x20242a, Math.sin(a) * r * 0.78, Math.cos(a) * r * 0.78, 0.05).rotation.z = -a;
  }
  strut(face, [0, 0, 0.1], [r * 0.42, r * 0.25, 0.1], r * 0.05, 0x20242a);
  strut(face, [0, 0, 0.14], [-r * 0.1, r * 0.72, 0.14], r * 0.035, 0x20242a);
  g.add(face);
}

// ---------- optimisation ----------

/**
 * Merges a model's meshes into one per material, so detail costs few draw calls.
 * Children marked userData.dynamic (anything animated) are left alone.
 */
export function bake(group) {
  group.updateMatrixWorld(true);
  const toLocal = group.matrixWorld.clone().invert();
  const parts = new Map();
  const merged = [];
  const walk = (object) => {
    if (object !== group && object.userData.dynamic) return;
    if (object.isMesh && !object.isInstancedMesh) {
      const geometry = object.geometry.index ? object.geometry.toNonIndexed() : object.geometry.clone();
      for (const name of Object.keys(geometry.attributes)) {
        if (name !== 'position' && name !== 'normal') geometry.deleteAttribute(name);
      }
      geometry.clearGroups();
      geometry.applyMatrix4(toLocal.clone().multiply(object.matrixWorld));
      if (!parts.has(object.material)) parts.set(object.material, []);
      parts.get(object.material).push(geometry);
      merged.push(object);
    }
    object.children.forEach(walk);
  };
  walk(group);
  for (const mesh of merged) {
    mesh.removeFromParent();
    mesh.geometry.dispose();
  }
  for (const [material, geometries] of parts) {
    put(group, mergeGeometries(geometries), material);
    geometries.forEach((g) => g.dispose());
  }
  return group;
}
