// Further landmarks for Indore, Mumbai, Bangalore, Nagpur, Pune and Chennai.
import * as THREE from 'three';
import { mat, glass, bright, put, block, drum, spire, ball, pyramid, gable, strut, path, dome, onionDome, chhatri, archedWall, archWindow, windows, windowsAround, colonnade, pediment, steps, clockFace } from '../world/kit.js';
import { model, landmark } from './common.js';

const GOLD = 0xd9ab36;
const DARK = 0x3d2a22;
const SAFFRON = 0xf28c28;

/** A tapering, ribbed temple tower topped with a golden pot and optional flag. */
function shikhara(g, r, h, color, x, y, z, flag = true) {
  const tiers = 7;
  for (let i = 0; i < tiers; i++) {
    const a = r * (1 - (i / tiers) ** 1.6 * 0.8);
    const b = r * (1 - ((i + 1) / tiers) ** 1.6 * 0.8);
    drum(g, b, a, h / tiers, color, x, y + (i * h) / tiers, z, 12);
    drum(g, a * 1.08, a * 1.08, 0.15, 0xf5ead2, x, y + (i * h) / tiers, z, 12);
  }
  drum(g, r * 0.34, r * 0.34, r * 0.18, GOLD, x, y + h, z, 16);
  ball(g, r * 0.2, GOLD, x, y + h + r * 0.34, z);
  spire(g, r * 0.07, r * 0.6, GOLD, x, y + h + r * 0.45, z, 8);
  if (flag) {
    drum(g, 0.06, 0.06, 2.4, 0x6e523b, x, y + h + r * 0.4, z, 6);
    block(g, 1.5, 0.8, 0.08, SAFFRON, x + 0.8, y + h + r * 0.4 + 1.5, z);
  }
}

/** A pillared hall with a flat roof. */
function mandapa(g, w, d, h, color, x, y, z) {
  block(g, w, 0.4, d, color, x, y, z);
  const cols = Math.max(2, Math.round(w / 2));
  for (let i = 0; i <= cols; i++) {
    for (const dz of [-d / 2 + 0.4, d / 2 - 0.4]) drum(g, 0.26, 0.32, h, color, x - w / 2 + 0.4 + (i * (w - 0.8)) / cols, y + 0.4, z + dz, 10);
  }
  block(g, w - 1.2, h, d - 1.6, DARK, x, y + 0.4, z);
  block(g, w + 0.6, 0.5, d + 0.6, color, x, y + h + 0.4, z);
}

// ---------- Indore ----------

function khajranaTemple() {
  return model((g) => {
    const white = 0xf6efe0;
    const red = 0xd0543c;
    steps(g, 21, 15, 3, 0xcbbd9f, 0, 0, 0);
    mandapa(g, 11, 7, 4, white, 0, 1, 2);
    for (const x of [-4.6, 4.6]) onionDome(g, 1.2, mat(red), x, 5.9, 3.5);
    dome(g, 2.4, mat(GOLD), 0, 5.9, 2.5, { ribs: 12, ribColor: 0xf0d070 });
    block(g, 6, 5, 5, white, 0, 1, -3);
    shikhara(g, 3.4, 10, red, 0, 6, -3);
    for (const x of [-7, 7]) {
      block(g, 3.4, 3.4, 3.4, white, x, 1, -2);
      shikhara(g, 1.9, 5, SAFFRON, x, 4.4, -2, false);
    }
  });
}

function krishnapuraChhatris() {
  return model((g) => {
    const stone = 0xb89a78;
    const light = 0xd2b894;
    block(g, 23, 1.4, 13, 0xa38a6c);
    // memorial pavilions with carved plinths and tall spires
    for (const [x, s] of [[-7.2, 0.85], [0, 1.15], [7.2, 0.85]]) {
      block(g, 6.4 * s, 2 * s, 6.4 * s, stone, x, 1.4);
      mandapa(g, 5.4 * s, 5.4 * s, 3.4 * s, light, x, 1.4 + 2 * s, 0);
      block(g, 4 * s, 1.2 * s, 4 * s, stone, x, 1.4 + 6.3 * s);
      shikhara(g, 2 * s, 5.4 * s, stone, x, 1.4 + 7.5 * s, 0, false);
      for (const dx of [-2.3, 2.3]) for (const dz of [-2.3, 2.3]) onionDome(g, 0.55 * s, mat(light), x + dx * s, 1.4 + 6.3 * s, dz * s);
      archWindow(g, 1.4 * s, 2.4 * s, x, 1.8 + 2 * s, 2.72 * s, { frame: light, fill: mat(DARK) });
    }
  });
}

function kanchMandir() {
  return model((g) => {
    const white = 0xf2f0ea;
    const mirror = new THREE.MeshPhongMaterial({ color: 0x8fd0d8, emissive: 0x1d3338, shininess: 120, specular: 0xffffff });
    steps(g, 14, 11, 3, 0xcfc6b2, 0, 0, 0);
    block(g, 11, 9, 8, white, 0, 1);
    // balconies and mirrored panels across the glass temple's front
    for (const y of [4, 7]) {
      block(g, 12, 0.35, 9.2, 0xc9705a, 0, y);
      for (let x = -5.6; x <= 5.6; x += 0.8) block(g, 0.14, 0.8, 0.14, white, x, y + 0.35, 4.5);
    }
    for (let x = -4; x <= 4; x += 2) {
      for (const y of [1.4, 4.6, 7.6]) archWindow(g, 1.1, y > 7 ? 1.6 : 2, x, y, 4.02, { frame: 0xc9705a, fill: mirror });
    }
    block(g, 11.6, 0.4, 8.6, 0xc9705a, 0, 10);
    shikhara(g, 2.2, 6, white, 0, 10.4, -0.5);
    for (const x of [-4.2, 4.2]) chhatri(g, 0.9, mat(white), x, 10.4, 2.2);
  });
}

// ---------- Mumbai ----------

function hajiAli() {
  return model((g) => {
    const white = 0xf7f5ee;
    drum(g, 11, 12.5, 1.4, 0x9a8f7d, 0, 0, 0, 40);
    // the causeway back to shore
    block(g, 2.4, 0.7, 14, 0xb5aa96, -5, 0, -16);
    block(g, 11, 5, 8, white, 0, 1.4);
    for (let x = -4; x <= 4; x += 2) archWindow(g, 1.3, 3.2, x, 1.6, 4.02, { frame: 0xcdd9d2, fill: mat(0x52675f) });
    block(g, 11.6, 0.4, 8.6, 0xbfe0cf, 0, 6.4);
    for (let x = -5; x <= 5; x += 1) block(g, 0.5, 0.7, 0.5, white, x, 6.8, 4);
    drum(g, 2.6, 2.6, 1.6, white, 0, 6.8);
    onionDome(g, 3, mat(white), 0, 8.4, 0);
    for (const x of [-4.4, 4.4]) for (const z of [-2.8, 2.8]) chhatri(g, 0.7, mat(white), x, 6.8, z);
    // minaret
    drum(g, 0.9, 1.1, 14, white, 8, 1.4, 2, 12);
    for (const y of [6, 10.6, 15.4]) drum(g, 1.5, 1.2, 0.5, 0xbfe0cf, 8, y, 2, 12);
    onionDome(g, 1.1, mat(white), 8, 15.9, 2);
  });
}

function rajabaiTower() {
  return model((g) => {
    const stone = 0xc7a06c;
    const trim = 0xead7ad;
    block(g, 14, 6, 6, stone, 0, 0, -1);
    windows(g, { y: 0.8, z: 2.02, width: 13, height: 4.6, cols: 9, rows: 2, frame: trim });
    gable(g, 14, 2.4, 6.4, 0x8a4a38, 0, 6, -1);
    block(g, 5, 14, 5, stone, 0, 0, 1);
    for (const y of [6.5, 11, 14]) block(g, 5.6, 0.4, 5.6, trim, 0, y, 1);
    windows(g, { y: 7.2, z: 3.52, width: 4, height: 3.4, cols: 2, rows: 1, frame: trim });
    archWindow(g, 2, 3.6, 0, 0.1, 3.56, { frame: trim, fill: mat(DARK) });
    // tiers narrowing to the crown
    drum(g, 2.8, 3, 7, stone, 0, 14, 1, 8);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      clockFace(g, 1.5, Math.sin(a) * 2.88, 18, 1 + Math.cos(a) * 2.88, a);
    }
    drum(g, 3.2, 3.2, 0.5, trim, 0, 21, 1, 8);
    drum(g, 2, 2.2, 5, stone, 0, 21.5, 1, 8);
    windowsAround(g, { y: 22, z: 1, w: 3.9, d: 3.9, height: 3.8, cols: 2, rows: 1, frame: trim });
    drum(g, 2.4, 2.4, 0.4, trim, 0, 26.5, 1, 8);
    spire(g, 2, 6.4, stone, 0, 26.9, 1, 8);
    ball(g, 0.35, GOLD, 0, 33.5, 1);
    for (const x of [-2.5, 2.5]) for (const z of [-1.5, 3.5]) { drum(g, 0.4, 0.4, 3, trim, x, 14, z, 8); spire(g, 0.55, 2.2, stone, x, 17, z, 8); }
  });
}

function antilia() {
  return model((g) => {
    // a stack of irregular floors with hanging gardens
    const floors = [[8, 8, 0], [8, 8, 0], [6, 6, 0], [9, 7, 0.8], [6, 7, -0.8], [8, 8, 0], [5, 5, 0.6], [9, 8, -0.6], [7, 6, 0.4], [9, 9, 0], [7, 7, -0.5], [8, 6, 0.7]];
    block(g, 3.4, floors.length * 2.9, 3.4, 0x9aa0a4);
    floors.forEach(([w, d, x], i) => {
      const y = i * 2.9;
      block(g, w - 0.6, 2, d - 0.6, glass, x, y + 0.3);
      block(g, w, 0.45, d, 0xe4e0d6, x, y + 2.3);
      for (const dx of [-w / 2 + 0.3, w / 2 - 0.3]) strut(g, [x + dx, y, d / 2 - 0.3], [x - dx * 0.3, y + 2.4, d / 2 - 0.3], 0.14, 0xc9ccce);
      if (i % 3 === 2) for (let k = -w / 2 + 0.7; k < w / 2; k += 1.2) ball(g, 0.6, 0x5f8f4e, x + k, y + 2.9, d / 2 - 0.5);
    });
    drum(g, 3, 3, 0.2, 0x8d9498, 0, floors.length * 2.9);
  });
}

// ---------- Bangalore ----------

function bangalorePalace() {
  return model((g) => {
    const granite = 0xcdb893;
    const trim = 0xeee0c2;
    const roof = 0x7a4a3a;
    block(g, 32, 0.4, 14, 0x7f9a58);
    block(g, 26, 7, 7, granite, 0, 0, -1);
    windows(g, { y: 0.8, z: 2.52, width: 25, height: 5.6, cols: 15, rows: 2, frame: trim });
    // Tudor-style battlements and round turrets
    for (let x = -12.5; x <= 12.5; x += 1.3) for (const z of [-4.3, 2.3]) block(g, 0.7, 0.8, 0.5, granite, x, 7, z);
    for (const [x, h] of [[-14, 12], [-6, 10], [6, 10], [14, 12]]) {
      drum(g, 2, 2.1, h, granite, x, 0, 1.6, 20);
      drum(g, 2.35, 2.35, 0.6, trim, x, h, 1.6, 20);
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        block(g, 0.6, 0.8, 0.6, granite, x + Math.cos(a) * 2, h + 0.6, 1.6 + Math.sin(a) * 2);
      }
      if (Math.abs(x) > 10) spire(g, 1.7, 3.4, roof, x, h + 0.6, 1.6, 20);
      windowsAround(g, { x, y: h - 4, z: 1.6, w: 3.9, d: 4.15, height: 3, cols: 1, rows: 2 });
    }
    block(g, 7, 10, 3, granite, 0, 0, 3);
    archWindow(g, 3, 4.6, 0, 0.2, 4.55, { frame: trim, fill: mat(DARK) });
    windows(g, { y: 5.6, z: 4.52, width: 6, height: 3.6, cols: 3, rows: 1, frame: trim });
    pediment(g, 7.6, 2.4, 3.2, roof, 0, 10, 3);
    // ivy
    for (let i = 0; i < 18; i++) ball(g, 0.7, 0x4e7d52, -11 + (i % 6) * 0.8 + (i > 8 ? 16 : 0), 0.6 + (i % 3) * 1.1, 2.4).scale.z = 0.35;
  });
}

function iskconTemple() {
  return model((g) => {
    const sandstone = 0xe3b48a;
    const cream = 0xf4e2c4;
    for (let i = 0; i < 5; i++) block(g, 19 - i * 1.2, 0.8, 17 - i * 1.4, i % 2 ? cream : sandstone, 0, i * 0.8);
    mandapa(g, 12, 8, 4.4, cream, 0, 4, 0);
    // three gold-topped towers
    for (const [x, r, h] of [[-4.4, 1.7, 6], [0, 2.6, 9], [4.4, 1.7, 6]]) {
      block(g, r * 2, 1.4, r * 2, sandstone, x, 9.3, -0.5);
      shikhara(g, r, h, sandstone, x, 10.7, -0.5, false);
      dome(g, r * 0.5, mat(GOLD), x, 10.7 + h, -0.5, { squash: 1.2 });
    }
    // modern glass entrance arch
    put(g, new THREE.TorusGeometry(4, 0.45, 8, 40, Math.PI), GOLD, 0, 4.4, 5);
    put(g, new THREE.CircleGeometry(3.7, 32, 0, Math.PI), glass, 0, 4.4, 4.7);
    for (const x of [-8, 8]) {
      drum(g, 0.25, 0.3, 11, GOLD, x, 0, 6, 10);
      ball(g, 0.45, GOLD, x, 11.3, 6);
    }
  });
}

function tipuPalace() {
  return model((g) => {
    const teak = 0x8a5238;
    const ochre = 0xd9a45c;
    const green = 0x5f7a4a;
    block(g, 20, 1.2, 11, 0xa89a86);
    block(g, 16, 8, 5, ochre, 0, 1.2, -1.5);
    // two storeys of slender wooden pillars and scalloped arches
    for (const y of [1.2, 5.2]) {
      for (let x = -9; x <= 9; x += 2.25) {
        drum(g, 0.2, 0.28, 3.4, teak, x, y, 3.6, 10);
        block(g, 0.8, 0.3, 0.8, ochre, x, y, 3.6);
        if (x < 9) put(g, new THREE.TorusGeometry(0.95, 0.16, 6, 16, Math.PI), teak, x + 1.12, y + 2.5, 3.6);
      }
      block(g, 19.6, 0.5, 7.4, teak, 0, y + 3.5, 0.2);
      windows(g, { y: y + 0.3, z: 1.02, width: 15, height: 2.8, cols: 7, rows: 1, frame: green });
    }
    gable(g, 19.6, 2, 7.4, 0xa4553c, 0, 9.2, 0.2);
    for (let x = -9; x <= 9; x += 1.5) block(g, 0.12, 0.9, 0.12, teak, x, 5.2, 4.1);
  });
}

// ---------- Nagpur ----------

function sitabuldiFort() {
  return model((g) => {
    const basalt = 0x6f655c;
    const cap = 0x8d8175;
    drum(g, 10, 11, 5, basalt, 0, -2, 0, 8);
    drum(g, 10.5, 10.5, 0.5, cap, 0, 3, 0, 8);
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      block(g, 1.1, 1.1, 0.6, cap, Math.sin(a) * 9.9, 3.5, Math.cos(a) * 9.9).rotation.y = a;
    }
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      drum(g, 2, 2.4, 8, basalt, Math.sin(a) * 9.6, -2, Math.cos(a) * 9.6, 14);
      drum(g, 2.3, 2.3, 0.5, cap, Math.sin(a) * 9.6, 6, Math.cos(a) * 9.6, 14);
    }
    block(g, 7, 4.4, 5, 0xd9c4a0, 0, 3.5, -1);
    windows(g, { y: 4, z: 1.52, width: 6, height: 3.4, cols: 4, rows: 1 });
    pyramid(g, 8, 2, 6, 0xa4553c, 0, 7.9, -1);
    drum(g, 0.12, 0.12, 8, 0xdddddd, 5, 3.5, 3, 8);
    // the tricolour
    [0xff9933, 0xffffff, 0x138808].forEach((c, i) => block(g, 3, 0.65, 0.1, c, 6.6, 10.6 - i * 0.65, 3));
  });
}

function swaminarayanTemple() {
  return model((g) => {
    const pink = 0xd99a86;
    const marble = 0xf3e4d6;
    steps(g, 22, 15, 5, pink, 0, 0, 0);
    mandapa(g, 15, 8, 4, marble, 0, 1.7, 0);
    for (const [x, z, r, h] of [[-5, -1, 2, 6], [0, -1.5, 2.8, 9], [5, -1, 2, 6]]) {
      block(g, r * 2, 1.2, r * 2, pink, x, 6.6, z);
      shikhara(g, r, h, marble, x, 7.8, z);
    }
    for (const x of [-5.5, 0, 5.5]) {
      dome(g, 1.7, mat(pink), x, 6.6, 3, { ribs: 10, ribColor: marble });
      spire(g, 0.2, 1.2, GOLD, x, 8.2, 3, 8);
    }
    for (const x of [-9.4, 9.4]) chhatri(g, 1, mat(marble), x, 1.7, 5);
  });
}

function dragonPalace() {
  return model((g) => {
    const white = 0xf8f6f0;
    const red = 0xb8342c;
    block(g, 22, 0.4, 15, 0x7fa860);
    steps(g, 19, 12, 4, 0xe4e0d4, 0, 0.4, 0);
    // tiered white temple with wide, upturned red eaves
    let y = 1.8;
    for (const [w, d, h] of [[14, 8, 4.4], [10, 6, 3.4], [6, 4.2, 2.8]]) {
      block(g, w, h, d, white, 0, y);
      windows(g, { y: y + 0.4, z: d / 2 + 0.02, width: w - 1, height: h - 0.8, cols: Math.round(w / 2), rows: 1, frame: GOLD });
      y += h;
      block(g, w + 2.6, 0.35, d + 2.6, GOLD, 0, y);
      pyramid(g, w + 2.4, 1.5, d + 2.4, red, 0, y + 0.35);
      for (const x of [-(w + 2.6) / 2, (w + 2.6) / 2]) for (const z of [-(d + 2.6) / 2, (d + 2.6) / 2]) spire(g, 0.25, 1.3, GOLD, x, y + 0.2, z, 8);
      y += 0.7;
    }
    spire(g, 0.5, 3.4, GOLD, 0, y + 0.4);
    ball(g, 0.45, GOLD, 0, y + 4);
  });
}

// ---------- Pune ----------

function dagdushethTemple() {
  return model((g) => {
    const cream = 0xf0dcb0;
    const red = 0xc25a3c;
    steps(g, 15, 14, 3, 0xcbbd9f, 0, 0, 0);
    block(g, 11, 8, 9, cream, 0, 1, -0.5);
    archWindow(g, 5, 6.2, 0, 1.1, 4.05, { frame: GOLD, fill: mat(0x6e3220) });
    // the idol, seen through the open doorway
    ball(g, 1, SAFFRON, 0, 3, 4.3).scale.z = 0.4;
    ball(g, 0.65, SAFFRON, 0, 4.5, 4.35).scale.z = 0.5;
    spire(g, 0.5, 0.9, GOLD, 0, 5.05, 4.35, 10);
    for (const x of [-4.2, 4.2]) windows(g, { x, y: 1.8, z: 4.02, width: 2, height: 6.4, cols: 1, rows: 3, frame: red });
    block(g, 12, 0.5, 10, red, 0, 9, -0.5);
    for (let i = 0; i < 3; i++) block(g, 8 - i * 2, 1.4, 6.6 - i * 1.6, i % 2 ? red : cream, 0, 9.5 + i * 1.4, -1);
    shikhara(g, 2, 6, GOLD, 0, 13.7, -1);
    for (const x of [-4.8, 4.8]) for (const z of [-4, 3]) onionDome(g, 1, mat(GOLD), x, 9.5, z);
  });
}

function sinhagadFort() {
  return model((g) => {
    const basalt = 0x75695d;
    const cap = 0x948678;
    // ramparts following the crest of the hill
    drum(g, 8, 9, 6, 0x857866, 0, -5, 0, 9);
    for (let i = 0; i < 27; i++) {
      const a = (i / 27) * Math.PI * 2;
      block(g, 1.2, 1.3, 0.7, cap, Math.sin(a) * 7.8, 1, Math.cos(a) * 7.8).rotation.y = a;
    }
    for (const x of [-2.8, 2.8]) {
      drum(g, 1.7, 2, 7, basalt, x, -1, 7.4, 12);
      drum(g, 1.95, 1.95, 0.5, cap, x, 6, 7.4, 12);
    }
    archedWall(g, 3.4, 5.4, 1.6, [{ x: 0, y: 0.1, w: 2, h: 3.8 }], basalt, 0, -0.4, 7.8);
    block(g, 4, 3, 3, 0xd9c4a0, -2, 1, -1);
    pyramid(g, 4.6, 1.6, 3.6, 0xa4553c, -2, 4, -1);
    drum(g, 0.1, 0.1, 6, 0x6e523b, 3, 1, 0, 6);
    block(g, 2.4, 1.3, 0.1, SAFFRON, 4.3, 5.6, 0);
    // television mast on the summit
    drum(g, 0.1, 0.45, 11, 0xc4473c, 3, 1, -4, 6);
  });
}

function puneUniversity() {
  return model((g) => {
    const stone = 0xa9937a;
    const trim = 0xead9b8;
    const roof = 0xa4482f;
    block(g, 30, 0.4, 13, 0x7f9a58);
    block(g, 27, 6, 6, stone, 0, 0, -1);
    for (let x = -11.5; x <= 11.5; x += 2.3) if (Math.abs(x) > 3) archWindow(g, 1.5, 3.4, x, 0.6, 2.04, { frame: trim, fill: mat(DARK) });
    gable(g, 27, 2.4, 6.6, roof, 0, 6, -1);
    for (const x of [-12.5, 12.5]) {
      block(g, 5, 8, 8, stone, x, 0, -0.5);
      pediment(g, 5.4, 2.6, 8.4, roof, x, 8, -0.5);
      windows(g, { x, y: 1, z: 3.52, width: 4, height: 6, cols: 2, rows: 2, frame: trim });
    }
    // the clock tower
    block(g, 4.4, 17, 4.4, stone, 0, 0, 1);
    for (const y of [7, 12, 17]) block(g, 5, 0.4, 5, trim, 0, y, 1);
    archWindow(g, 2.2, 4.2, 0, 0.2, 3.25, { frame: trim, fill: mat(DARK) });
    windows(g, { y: 8, z: 3.22, width: 3, height: 3.4, cols: 2, rows: 1, frame: trim });
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      clockFace(g, 1.3, Math.sin(a) * 2.25, 14.6, 1 + Math.cos(a) * 2.25, a);
    }
    pyramid(g, 5, 6, 5, roof, 0, 17.4, 1);
    spire(g, 0.15, 2, GOLD, 0, 23.2, 1, 8);
  });
}

// ---------- Chennai ----------

function sanThome() {
  return model((g) => {
    const white = 0xf8f6f0;
    const roof = 0xa8553f;
    steps(g, 14, 21, 2, 0xd0c9b8, 0, 0, 0);
    block(g, 8, 8, 15, white, 0, 0.7, -2);
    gable(g, 15, 3, 8.4, roof, 0, 8.7, -2).rotation.y += Math.PI / 2;
    for (const [x, turn] of [[4, Math.PI / 2], [-4, -Math.PI / 2]]) windows(g, { x, y: 1.6, z: -2, width: 13, height: 6, cols: 6, rows: 1, turn, frame: 0xcfd6dd });
    // the tall central spire
    block(g, 5, 16, 5, white, 0, 0.7, 6.5);
    for (const y of [8, 12.6, 16.7]) block(g, 5.6, 0.4, 5.6, 0xd8dde2, 0, y, 6.5);
    archWindow(g, 2.4, 4.6, 0, 0.8, 9.05, { frame: 0xb9c3cc, fill: mat(DARK) });
    windowsAround(g, { y: 12.9, z: 6.5, w: 5, d: 5, height: 3.4, cols: 2, rows: 1, frame: 0xcfd6dd });
    put(g, new THREE.CircleGeometry(1.1, 24), glass, 0, 10.4, 9.06);
    for (const x of [-2.4, 2.4]) for (const z of [4.1, 8.9]) { block(g, 0.7, 2.4, 0.7, white, x, 17.1, z); pyramid(g, 1, 2.6, 1, white, x, 19.5, z); }
    drum(g, 1.7, 2, 3, white, 0, 17.1, 6.5, 8);
    spire(g, 1.8, 10, white, 0, 20.1, 6.5, 8);
    block(g, 0.2, 2, 0.2, GOLD, 0, 29.8, 6.5);
    block(g, 1.1, 0.2, 0.2, GOLD, 0, 31, 6.5);
    for (const x of [-4.6, 4.6]) {
      block(g, 2.4, 10, 2.4, white, x, 0.7, 5);
      pyramid(g, 2.8, 4.4, 2.8, white, x, 10.7, 5);
    }
  });
}

function valluvarKottam() {
  return model((g) => {
    const granite = 0xa8998a;
    const light = 0xc7b8a4;
    block(g, 18, 0.8, 15, 0x8f857a);
    // a temple chariot carved in stone
    block(g, 10, 2.4, 9, granite, 0, 2);
    block(g, 11.4, 0.6, 10.4, light, 0, 4.4);
    mandapa(g, 8, 7, 3, light, 0, 5, 0);
    let y = 8.9;
    for (let i = 0; i < 5; i++) {
      const w = 8.4 - i * 1.35;
      drum(g, w * 0.55, w * 0.62, 1.5, i % 2 ? light : granite, 0, y, 0, 8);
      drum(g, w * 0.68, w * 0.68, 0.3, light, 0, y + 1.5, 0, 8);
      y += 1.8;
    }
    onionDome(g, 1.4, mat(granite), 0, y, 0);
    // great wheels, front and back
    for (const x of [-5.7, 5.7]) {
      for (const z of [-3, 3]) {
        const wheel = new THREE.Group();
        wheel.position.set(x, 3, z);
        wheel.rotation.y = Math.PI / 2;
        put(wheel, new THREE.TorusGeometry(2.1, 0.38, 10, 32), light);
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI;
          strut(wheel, [-Math.cos(a) * 2, -Math.sin(a) * 2, 0], [Math.cos(a) * 2, Math.sin(a) * 2, 0], 0.16, granite);
        }
        ball(wheel, 0.55, light);
        g.add(wheel);
      }
    }
  });
}

function riponBuilding() {
  return model((g) => {
    const white = 0xf9f7f2;
    const shade = 0xd9d6cc;
    steps(g, 32, 12, 3, shade, 0, 0, 0);
    block(g, 28, 8, 6, white, 0, 1, -1.5);
    for (const y of [1.2, 5.2]) {
      colonnade(g, { from: -13.4, to: 13.4, count: 20, y, z: 2.6, h: 3.4, r: 0.22, m: white });
      block(g, 29, 0.5, 3.6, shade, 0, y + 3.4, 1.4);
      windows(g, { y: y + 0.3, z: 1.52, width: 27, height: 2.8, cols: 19, rows: 1, frame: shade });
    }
    for (let x = -13.5; x <= 13.5; x += 0.9) block(g, 0.3, 0.7, 0.3, white, x, 9.1, 3);
    for (const x of [-13, 13]) {
      block(g, 4, 11, 8, white, x, 1, -0.5);
      dome(g, 2, mat(white), x, 12, -0.5, { ribs: 8, ribColor: shade });
      windows(g, { x, y: 2, z: 3.52, width: 3, height: 9, cols: 2, rows: 3, frame: shade });
    }
    // central clock tower
    block(g, 6, 16, 6, white, 0, 1, 0);
    for (const y of [9.4, 13, 17]) block(g, 6.7, 0.45, 6.7, shade, 0, y);
    windows(g, { y: 9.9, z: 3.02, width: 5, height: 2.8, cols: 3, rows: 1, frame: shade });
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      clockFace(g, 1.4, Math.sin(a) * 3.06, 15.2, Math.cos(a) * 3.06, a);
    }
    drum(g, 2.4, 2.6, 2.6, white, 0, 17.4, 0, 8);
    dome(g, 2.5, mat(white), 0, 20, 0, { squash: 1.3, ribs: 8, ribColor: shade });
    spire(g, 0.2, 2.4, GOLD, 0, 23, 0, 8);
  });
}

export const moreIndia = {
  indore: () => [
    landmark('Khajrana Ganesh Temple', khajranaTemple(), 32, -24, { clear: [12, 9] }),
    landmark('Krishnapura Chhatris', krishnapuraChhatris(), -2, 29, { clear: [12, 8] }),
    landmark('Kanch Mandir', kanchMandir(), -46, -2, { clear: [8, 7] }),
  ],
  mumbai: () => [
    landmark('Haji Ali Dargah', hajiAli(), 55, 66),
    landmark('Rajabai Clock Tower', rajabaiTower(), 20, -8, { clear: [8, 6] }),
    landmark('Antilia', antilia(), -52, 18, { clear: [7, 7] }),
  ],
  bangalore: () => [
    landmark('Bangalore Palace', bangalorePalace(), -48, -24, { clear: [17, 8] }),
    landmark('ISKCON Temple', iskconTemple(), 6, -40, { clear: [11, 10] }),
    landmark('Tipu Sultan’s Summer Palace', tipuPalace(), -1, 30, { clear: [11, 7] }),
  ],
  nagpur: () => [
    landmark('Sitabuldi Fort', sitabuldiFort(), 38, -72, { onHill: true }),
    landmark('Swaminarayan Temple', swaminarayanTemple(), -46, 24, { clear: [12, 9] }),
    landmark('Dragon Palace Temple', dragonPalace(), 48, 2, { clear: [12, 9] }),
  ],
  pune: () => [
    landmark('Sinhagad Fort', sinhagadFort(), -52, -84, { onHill: true }),
    landmark('Dagdusheth Ganpati Temple', dagdushethTemple(), -38, -6, { clear: [8, 8] }),
    landmark('Pune University', puneUniversity(), 28, -30, { clear: [16, 8] }),
  ],
  chennai: () => [
    landmark('San Thome Basilica', sanThome(), 14, 17, { clear: [8, 12] }),
    landmark('Valluvar Kottam', valluvarKottam(), 30, -18, { clear: [10, 9] }),
    landmark('Ripon Building', riponBuilding(), -40, -22, { clear: [17, 8] }),
  ],
};
