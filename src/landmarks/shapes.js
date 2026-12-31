// Parametrised building types shared by the later landmarks. Each returns a baked model
// standing on y = 0, centred on x = z = 0, with its main facade facing +z.
import * as THREE from 'three';
import { glass, bright, put, block, drum, spire, ball, pyramid, gable, strut, path, dome, windows, windowsAround, colonnade, pediment, steps, clockFace } from '../world/kit.js';
import { model } from './common.js';

const GOLD = 0xd9ab36;
const CREAM = 0xf1e9d6;

/** Glass or stone office tower with optional bands, crown and antenna. */
export function tower({ w = 8, d = 8, h = 40, body = glass, trim = 0xcfd4d6, bands = 0, crown, crownH = 3, mast = 0, step = 0, flag } = {}) {
  return model((g) => {
    block(g, w, h, d, body);
    if (bands) for (let y = bands; y < h; y += bands) block(g, w + 0.3, 0.35, d + 0.3, trim, 0, y);
    block(g, w + 0.5, 0.7, d + 0.5, trim, 0, 0);
    let top = h;
    if (step) {
      block(g, w * 0.7, step, d * 0.7, trim, 0, top);
      top += step;
    }
    if (crown) {
      block(g, w * 0.8, crownH, d * 0.8, crown, 0, top);
      top += crownH;
    }
    if (mast) {
      drum(g, 0.12, 0.35, mast, 0xd8d8d4, 0, top, 0, 8);
      ball(g, 0.28, bright, 0, top + mast);
    }
    if (flag) block(g, 0.2, 2, 0.2, flag, 0, top);
  });
}

/** A civic building: wide body, optional wings, portico, clock tower, dome. */
export function hall({
  w = 30, d = 10, h = 7, color = 0xd9ccb0, trim = CREAM, roof = 'flat', roofColor = 0x7d8084, rows = 2, cols,
  portico = 0, clock = false, towerH = 0, towerColor, towerRoof = 'pyramid', cornerTowers = 0, domeR = 0, domeColor = 0xcfd2cf,
  domeAt = 0, wings = 0, tall = 0,
} = {}) {
  return model((g) => {
    const c = cols ?? Math.max(3, Math.round(w / 2.4));
    block(g, w, h, d, color);
    block(g, w + 0.6, 0.6, d + 0.6, trim, 0, h);
    windows(g, { y: 0.9, z: d / 2 + 0.02, width: w * 0.92, height: h - 1.6, cols: c, rows, frame: trim });
    windows(g, { y: 0.9, z: -d / 2 - 0.02, width: w * 0.92, height: h - 1.6, cols: c, rows, turn: Math.PI, frame: trim });
    if (roof === 'gable') gable(g, w + 0.4, Math.min(d * 0.4, 4), d + 0.4, roofColor, 0, h + 0.6);
    else if (roof === 'hip') pyramid(g, w + 0.6, Math.min(d * 0.55, 5), d + 0.6, roofColor, 0, h + 0.6);
    if (wings) for (const s of [-1, 1]) {
      block(g, wings, h + (tall || 1.5), d + 1.2, color, s * (w / 2 - wings / 2 + 0.2), 0);
      block(g, wings + 0.5, 0.5, d + 1.7, trim, s * (w / 2 - wings / 2 + 0.2), h + (tall || 1.5));
      if (roof !== 'flat') pyramid(g, wings + 0.6, 3.4, d + 1.8, roofColor, s * (w / 2 - wings / 2 + 0.2), h + (tall || 1.5) + 0.5);
    }
    if (portico) {
      colonnade(g, { from: -portico / 2, to: portico / 2, count: Math.max(4, Math.round(portico / 2)), y: 0, z: d / 2 + 1.4, h: h - 0.4, m: trim });
      pediment(g, portico + 1.4, 2.4, 1, color, 0, h - 0.4, d / 2 + 1.4);
      steps(g, portico + 3, 3, 3, trim, 0, 0, d / 2 + 2);
    }
    for (let i = 0; i < cornerTowers; i++) {
      const s = i % 2 ? 1 : -1;
      const zz = i < 2 ? d / 2 : -d / 2;
      block(g, 3.4, h + 4, 3.4, color, s * (w / 2), 0, zz);
      pyramid(g, 4.2, 3.8, 4.2, roofColor, s * (w / 2), h + 4, zz);
    }
    if (towerH) {
      const tc = towerColor ?? color;
      block(g, 4.6, towerH, 4.6, tc, 0, h);
      block(g, 5.2, 0.5, 5.2, trim, 0, h + towerH);
      if (clock) for (const t of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) clockFace(g, 1.2, Math.sin(t) * 2.35, h + towerH - 2.2, Math.cos(t) * 2.35, t);
      if (towerRoof === 'pyramid') pyramid(g, 5, 5, 5, roofColor, 0, h + towerH + 0.5);
      else if (towerRoof === 'dome') dome(g, 2.6, domeColor, 0, h + towerH + 0.5);
      spire(g, 0.18, 2.2, GOLD, 0, h + towerH + (towerRoof === 'pyramid' ? 5.5 : 3.4));
    }
    if (domeR) {
      drum(g, domeR * 0.95, domeR * 1.05, domeR * 0.7, trim, 0, h + 0.6, domeAt, 24);
      dome(g, domeR, domeColor, 0, h + 0.6 + domeR * 0.7, domeAt, { ribs: 12, ribColor: trim });
      spire(g, 0.2, 2.4, GOLD, 0, h + 0.6 + domeR * 1.7, domeAt);
    }
  });
}

/** Oval or round stadium with a roof ring and floodlight masts. */
export function stadium({ r = 12, h = 7, color = 0xcfd2d4, roof = 0x8a9399, pitch = 0x6aa05a, lights = 4, stretch = 1.25, rings = 3 } = {}) {
  return model((g) => {
    const bowl = new THREE.Group();
    drum(bowl, r, r * 1.08, h, color, 0, 0, 0, 40);
    for (let i = 1; i <= rings; i++) {
      const rr = r * (1 - i * 0.1);
      drum(bowl, rr, rr + 0.8, 0.4, 0xaeb4b8, 0, h * (0.35 + i * 0.12), 0, 40);
    }
    drum(bowl, r * 0.62, r * 0.62, 0.3, pitch, 0, h * 0.5, 0, 40);
    put(bowl, new THREE.TorusGeometry(r * 1.02, 0.7, 8, 40), roof, 0, h).rotation.x = Math.PI / 2;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      block(bowl, 0.7, h - 0.6, 0.5, 0xe9ecee, Math.cos(a) * r * 1.07, 0.3, Math.sin(a) * r * 1.07).rotation.y = -a;
    }
    bowl.scale.x = stretch;
    g.add(bowl);
    for (let i = 0; i < lights; i++) {
      const a = (i / lights) * Math.PI * 2 + Math.PI / 4;
      const x = Math.cos(a) * r * 1.2 * stretch;
      const z = Math.sin(a) * r * 1.25;
      drum(g, 0.2, 0.35, h + 9, 0xaab0b4, x, 0, z, 8);
      block(g, 3, 1.6, 0.5, bright, x, h + 9, z).rotation.y = -a;
    }
  });
}

/** Indian temple: plinth, sanctum, tiered shikhara, optional porch dome and flag. */
export function temple({ color = 0xf1dcc0, spireColor, base = 0xd8c6a4, w = 9, h = 6, tiers = 7, spireH = 11, porch = true, gold = true, flag = 0xe8731f, trim = 0xc79a4a } = {}) {
  return model((g) => {
    const sc = spireColor ?? color;
    steps(g, w + 5, w + 5, 3, base, 0, 0, 0);
    block(g, w, h, w, color, 0, 1);
    for (const s of [-1, 1]) {
      block(g, 0.9, h, 0.9, trim, s * (w / 2), 1, w / 2);
      block(g, 0.9, h, 0.9, trim, s * (w / 2), 1, -w / 2);
    }
    block(g, w + 0.8, 0.6, w + 0.8, trim, 0, h + 1);
    for (let i = 0; i < tiers; i++) {
      const t = 1 - i / (tiers + 1.5);
      block(g, w * 0.86 * t, spireH / tiers, w * 0.86 * t, i % 2 ? sc : color, 0, h + 1.6 + (i * spireH) / tiers);
      block(g, w * 0.9 * t, 0.3, w * 0.9 * t, trim, 0, h + 1.6 + ((i + 1) * spireH) / tiers - 0.3);
    }
    const top = h + 1.6 + spireH;
    drum(g, 0.9, 1.1, 0.8, trim, 0, top, 0, 12);
    ball(g, 0.8, gold ? GOLD : color, 0, top + 1.3);
    drum(g, 0.06, 0.06, 3, 0x5a4636, 0, top + 1.8, 0, 6);
    if (flag !== null) block(g, 1.4, 0.8, 0.06, flag, 0.7, top + 3.2);
    if (porch) {
      block(g, w * 0.7, 3.6, 4.6, color, 0, 1, w / 2 + 2.3);
      dome(g, w * 0.3, sc, 0, 4.6, w / 2 + 2.3, { ribs: 8, ribColor: trim });
      spire(g, 0.14, 1.6, GOLD, 0, 4.6 + w * 0.3, w / 2 + 2.3, 8);
    }
  });
}

/** Church or cathedral with a gabled nave and twin or single west towers. */
export function church({ color = 0xcfc3a8, roof = 0x6d7b86, nave = 22, width = 9, h = 11, towers = 2, towerH = 20, spireH = 12, spireColor = 0x6f8a80, trim = CREAM, apse = true, rose = true } = {}) {
  return model((g) => {
    block(g, width, h, nave, color);
    gable(g, nave, 4, width + 0.6, roof, 0, h).rotation.y = Math.PI / 2;
    block(g, width * 1.5, h * 0.7, 5, color, 0, 0, 0).rotation.y = 0;
    gable(g, width * 1.5, 3, 5.4, roof, 0, h * 0.7);
    for (let i = -3; i <= 3; i++) for (const s of [-1, 1]) block(g, 0.35, 4.4, 0.8, trim, s * (width / 2 + 0.2), 2, i * (nave / 8));
    if (apse) drum(g, width * 0.45, width * 0.5, h * 0.8, color, 0, 0, -nave / 2, 14);
    const xs = towers === 2 ? [-width * 0.38, width * 0.38] : [0];
    for (const x of xs) {
      block(g, towers === 2 ? 3.6 : 5.4, towerH, towers === 2 ? 3.6 : 5.4, color, x, 0, nave / 2);
      block(g, towers === 2 ? 4.2 : 6, 0.5, towers === 2 ? 4.2 : 6, trim, x, towerH * 0.62, nave / 2);
      spire(g, towers === 2 ? 2.2 : 3.4, spireH, spireColor, x, towerH, nave / 2, 8);
      archWindowRow(g, x, towerH * 0.72, nave / 2 + (towers === 2 ? 1.82 : 2.72));
    }
    if (rose) {
      put(g, new THREE.CircleGeometry(1.3, 20), glass, 0, h * 0.62, nave / 2 + 0.05);
      put(g, new THREE.TorusGeometry(1.3, 0.15, 6, 20), trim, 0, h * 0.62, nave / 2 + 0.08);
    }
  });
}

function archWindowRow(g, x, y, z) {
  block(g, 0.7, 2.2, 0.15, glass, x - 0.7, y, z);
  block(g, 0.7, 2.2, 0.15, glass, x + 0.7, y, z);
}

/** A bridge with a flat or arched deck along z. `arches` makes stone arches; otherwise a truss deck. */
export function bridge({ len = 30, width = 7, deck = 0x9aa0a4, rail = 0x6d747a, arches = 0, archColor = 0xc9bfa6, towers = 0, towerColor = 0xb8bcbf, lift = 2.4 } = {}) {
  return model((g) => {
    block(g, width, 0.9, len, deck, 0, lift);
    for (const s of [-1, 1]) block(g, 0.4, 1.1, len, rail, s * (width / 2 - 0.2), lift + 0.9);
    if (arches) {
      const span = len / arches;
      for (let i = 0; i < arches; i++) {
        const z = -len / 2 + span * (i + 0.5);
        const ring = put(g, new THREE.TorusGeometry(span * 0.4, 0.5, 6, 18, Math.PI), archColor, 0, 0.4, z);
        ring.scale.y = 0.55;
      }
      for (let i = 0; i <= arches; i++) block(g, width, lift + 0.4, 1.2, archColor, 0, 0, -len / 2 + span * i);
    } else {
      for (let z = -len / 2; z <= len / 2; z += 4) block(g, 0.5, lift + 0.6, 0.5, rail, 0, 0, z);
    }
    for (let i = 0; i < towers; i++) {
      const z = towers === 1 ? 0 : -len / 4 + (i * len) / 2;
      for (const s of [-1, 1]) block(g, 0.9, 13, 0.9, towerColor, s * (width / 2 + 0.3), 0, z);
      block(g, width + 1.5, 0.7, 0.9, towerColor, 0, 12, z);
    }
  });
}

/** Railway station: long hall with a barrel roof, corner turrets and a clock tower. */
export function station({ w = 34, d = 11, h = 7, color = 0xd6b98a, trim = CREAM, roof = 0x6f7478, clockTower = true, turrets = true, tH = 9 } = {}) {
  return model((g) => {
    block(g, w, h, d, color);
    block(g, w + 0.6, 0.6, d + 0.6, trim, 0, h);
    windows(g, { y: 1, z: d / 2 + 0.02, width: w * 0.92, height: h - 1.8, cols: Math.round(w / 2.6), rows: 2, frame: trim });
    const barrel = put(g, new THREE.CylinderGeometry(d * 0.42, d * 0.42, w * 0.8, 14, 1, false, 0, Math.PI), roof, 0, h + 0.6);
    barrel.rotation.z = Math.PI / 2;
    barrel.rotation.y = 0;
    barrel.scale.x = 1;
    block(g, w * 0.8, 0.3, d * 0.8, glass, 0, h + 0.5);
    if (turrets) for (const s of [-1, 1]) {
      block(g, 4, h + 3, d + 1, color, s * (w / 2 - 1.5));
      pyramid(g, 4.8, 3.6, d + 1.8, roof, s * (w / 2 - 1.5), h + 3);
    }
    if (clockTower) {
      block(g, 4.2, tH, 4.2, color, 0, h, d / 2 - 1.2);
      block(g, 4.8, 0.5, 4.8, trim, 0, h + tH, d / 2 - 1.2);
      clockFace(g, 1.1, 0, h + tH - 2.2, d / 2 + 0.95);
      pyramid(g, 4.8, 4.2, 4.8, roof, 0, h + tH + 0.5, d / 2 - 1.2);
    }
  });
}

/** Ferris-style observation wheel (static). */
export function wheel({ r = 14, color = 0xe7ecee, pods = 16, podColor = 0x4fa3c7 } = {}) {
  return model((g) => {
    const cy = r + 3;
    put(g, new THREE.TorusGeometry(r, 0.3, 6, 48), color, 0, cy);
    put(g, new THREE.TorusGeometry(r * 0.55, 0.2, 6, 36), color, 0, cy);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      strut(g, [0, cy, 0], [Math.cos(a) * r, cy + Math.sin(a) * r, 0], 0.08, color, 4);
    }
    for (let i = 0; i < pods; i++) {
      const a = (i / pods) * Math.PI * 2;
      block(g, 1.5, 1.6, 1.5, podColor, Math.cos(a) * r, cy + Math.sin(a) * r - 0.8, 0.7);
    }
    for (const s of [-1, 1]) strut(g, [s * 3.5, 0, 0], [0, cy, 0], 0.35, color);
    ball(g, 0.8, 0x8a9399, 0, cy);
  });
}

/** Walled compound with corner towers and a gate, for forts and palaces. */
export function fort({ size = 24, h = 6, color = 0xc7a27c, trim = 0xe2cba7, gate = true, roof = 0x8a5a3c, inner = 0 } = {}) {
  return model((g) => {
    const s = size / 2;
    for (const [x, z, sx, sz] of [[0, s, size, 1.6], [0, -s, size, 1.6], [s, 0, 1.6, size], [-s, 0, 1.6, size]]) {
      block(g, sx, h, sz, color, x, 0, z);
      for (let i = 0; i < size; i += 2.4) block(g, sx > sz ? 1.1 : 1.8, 1, sx > sz ? 1.8 : 1.1, trim, sx > sz ? -s + i + 0.6 : x, h, sx > sz ? z : -s + i + 0.6);
    }
    for (const x of [-s, s]) for (const z of [-s, s]) {
      drum(g, 2.1, 2.5, h + 3, color, x, 0, z, 10);
      dome(g, 2.2, roof, x, h + 3, z);
    }
    if (gate) {
      block(g, 6, h + 2, 2.6, color, 0, 0, s + 0.4);
      block(g, 2.4, 3.6, 2.8, 0x3b2c24, 0, 0, s + 0.4);
      dome(g, 1.6, roof, -2.2, h + 2, s + 0.4);
      dome(g, 1.6, roof, 2.2, h + 2, s + 0.4);
    }
    if (inner) {
      block(g, inner, h * 1.1, inner, trim, 0, 0, -2);
      dome(g, inner * 0.3, roof, 0, h * 1.1, -2);
    }
  });
}

export { GOLD, CREAM };
