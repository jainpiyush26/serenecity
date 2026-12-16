import * as THREE from 'three';
import { mat, glass, put, block, drum, spire, ball, pyramid, gable, strut, path, dome, windows, windowsAround, colonnade, pediment, steps, clockFace, archWindow, bake } from '../world/kit.js';
import { model, landmark } from './common.js';

const HONEY = 0xcfae72;
const TRIM = 0xe6cd95;
const SLATE = 0x4b5a5a;
const GOLD = 0xd9ab36;

function pinnacle(g, x, y, z, s = 1) {
  block(g, 0.55 * s, 2 * s, 0.55 * s, TRIM, x, y, z);
  pyramid(g, 0.8 * s, 2.2 * s, 0.8 * s, SLATE, x, y + 2 * s, z);
  ball(g, 0.18 * s, GOLD, x, y + 4.3 * s, z);
}

function elizabethTower() {
  return model((g) => {
    block(g, 7, 3, 7, TRIM);
    block(g, 5.6, 29, 5.6, HONEY, 0, 3);
    // vertical ribs and stacked windows up the shaft
    for (const s of [-2.8, -0.95, 0.95, 2.8]) {
      for (const f of [-2.85, 2.85]) {
        block(g, 0.28, 29, 0.28, TRIM, s, 3, f);
        block(g, 0.28, 29, 0.28, TRIM, f, 3, s);
      }
    }
    for (let y = 3; y <= 32; y += 5.8) block(g, 6.3, 0.35, 6.3, TRIM, 0, y);
    windowsAround(g, { y: 4, w: 5.6, d: 5.6, height: 27, cols: 3, rows: 5 });
    // clock stage
    block(g, 7.4, 7.4, 7.4, HONEY, 0, 32);
    block(g, 8.2, 0.6, 8.2, TRIM, 0, 32);
    block(g, 8.2, 0.6, 8.2, TRIM, 0, 39.4);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      block(g, i % 2 ? 0.2 : 6.2, 6.2, i % 2 ? 6.2 : 0.2, GOLD, Math.sin(a) * 3.65, 32.7, Math.cos(a) * 3.65);
      clockFace(g, 2.6, Math.sin(a) * 3.85, 35.8, Math.cos(a) * 3.85, a);
    }
    for (const x of [-3.7, 3.7]) for (const z of [-3.7, 3.7]) pinnacle(g, x, 40, z);
    // belfry, roof, lantern and spire
    block(g, 6, 4, 6, TRIM, 0, 40);
    windowsAround(g, { y: 40.4, w: 6, d: 6, height: 3.4, cols: 5, rows: 1 });
    pyramid(g, 7, 6.5, 7, SLATE, 0, 44);
    block(g, 2.8, 2.6, 2.8, GOLD, 0, 48.4);
    windowsAround(g, { y: 48.8, w: 2.8, d: 2.8, height: 2, cols: 3, rows: 1 });
    pyramid(g, 3.4, 8, 3.4, SLATE, 0, 51);
    drum(g, 0.08, 0.16, 3.5, GOLD, 0, 58.4);
    ball(g, 0.45, GOLD, 0, 61.2);
  });
}

function parliament() {
  return model((g) => {
    block(g, 36, 1, 12, 0xa89a7c);
    block(g, 32, 8, 8, HONEY, 0, 1);
    gable(g, 32, 3.2, 7, SLATE, 0, 9);
    windows(g, { y: 1.5, z: 4, width: 31, height: 7, cols: 22, rows: 2, frame: TRIM });
    windows(g, { y: 1.5, z: -4, width: 31, height: 7, cols: 22, rows: 2, turn: Math.PI });
    for (let x = -16; x <= 16; x += 2.9) {
      for (const z of [-4.2, 4.2]) {
        block(g, 0.45, 9, 0.45, TRIM, x, 1, z);
        pinnacle(g, x, 10, z, 0.5);
      }
    }
    block(g, 32.4, 0.4, 8.6, TRIM, 0, 5);
    // Victoria Tower
    const vx = -20;
    block(g, 8, 25, 8, HONEY, vx, 0);
    windowsAround(g, { x: vx, y: 9, w: 8, d: 8, height: 15, cols: 3, rows: 3, frame: TRIM });
    archWindow(g, 3.4, 7, vx, 0.2, 4.02, { frame: TRIM });
    block(g, 8.8, 0.8, 8.8, TRIM, vx, 25);
    for (const x of [-4, 4]) {
      for (const z of [-4, 4]) {
        drum(g, 0.9, 0.9, 28, TRIM, vx + x, 0, z, 8);
        spire(g, 1.1, 4, SLATE, vx + x, 28, z, 8);
        ball(g, 0.3, GOLD, vx + x, 32.2, z);
      }
    }
    pyramid(g, 6, 3, 6, SLATE, vx, 25.8);
    drum(g, 0.1, 0.1, 8, 0xdddddd, vx, 28);
    block(g, 2.6, 1.5, 0.12, 0xc8102e, vx + 1.4, 34.2);
    // central spire
    drum(g, 2, 2.2, 6, TRIM, -3, 10, 0, 8);
    spire(g, 2, 11, SLATE, -3, 16, 0, 8);
    ball(g, 0.35, GOLD, -3, 27.2);
  });
}

function londonEye() {
  const g = new THREE.Group();
  const wheel = new THREE.Group();
  wheel.userData.dynamic = true;
  const hubY = 22;
  wheel.position.y = hubY;
  const R = 19;
  const white = 0xeef1f3;
  for (const z of [-0.7, 0.7]) put(wheel, new THREE.TorusGeometry(R, 0.22, 8, 96), white, 0, 0, z);
  put(wheel, new THREE.TorusGeometry(R - 1.4, 0.14, 6, 96), white);
  const pods = 32;
  for (let i = 0; i < pods; i++) {
    const a = (i / pods) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    strut(wheel, [0, 0, i % 2 ? -1.1 : 1.1], [c * (R - 1.4), s * (R - 1.4), 0], 0.045, white);
    strut(wheel, [c * (R - 1.4), s * (R - 1.4), 0], [c * R, s * R, i % 2 ? 0.7 : -0.7], 0.1, white);
    const pod = put(wheel, new THREE.SphereGeometry(0.85, 14, 10), glass, c * (R + 1.1), s * (R + 1.1));
    pod.scale.set(1, 0.75, 1.3);
    put(wheel, new THREE.TorusGeometry(0.82, 0.1, 6, 16), white, c * (R + 1.1), s * (R + 1.1));
  }
  drum(wheel, 1.2, 1.2, 3.4, 0xc9ced2, 0, -1.7).rotation.x = Math.PI / 2;
  bake(wheel);
  g.add(wheel);
  for (const x of [-7, 7]) strut(g, [x, 0, -7], [0, hubY, -1.6], 0.55, mat(white), 12);
  for (const x of [-4, 4]) strut(g, [x, 0, -15], [0, hubY, -1.8], 0.12, mat(white));
  block(g, 18, 0.8, 7, 0x9aa0a4, 0, 0, -3);
  block(g, 12, 1.6, 4, 0x56616b, 0, 0, 2);
  bake(g);
  return { object: g, update: (t) => (wheel.rotation.z = t * 0.04) };
}

// Built along x, then turned to cross the river.
function towerBridge() {
  const bridge = model((g) => {
    const stone = 0xd6cbb2;
    const blue = 0x4f8fc0;
    block(g, 40, 0.9, 5, 0x5d6870, 0, 3.2);
    for (const z of [-2.5, 2.5]) block(g, 40, 0.7, 0.2, blue, 0, 4.1, z);
    for (const x of [-9, 9]) {
      drum(g, 4.2, 4.6, 3.2, 0xa59c8a, x, 0, 0, 8);
      for (const z of [-2.6, 2.6]) block(g, 5, 18, 1.6, stone, x, 3.2, z);
      block(g, 5, 11, 6.8, stone, x, 10.2);
      block(g, 5.8, 0.6, 7.6, TRIM, x, 10.2);
      block(g, 5.8, 0.6, 7.6, TRIM, x, 21.2);
      windowsAround(g, { x, y: 11.5, w: 5, d: 6.8, height: 9, cols: 3, rows: 3, frame: TRIM });
      pyramid(g, 4.6, 6, 6, SLATE, x, 21.8);
      ball(g, 0.35, GOLD, x, 28.1);
      for (const dx of [-2.5, 2.5]) {
        for (const dz of [-3.4, 3.4]) {
          drum(g, 0.7, 0.7, 20.5, stone, x + dx, 3.2, dz, 8);
          spire(g, 0.9, 3, SLATE, x + dx, 23.7, dz, 8);
        }
      }
    }
    // high walkways
    for (const z of [-2, 2]) {
      block(g, 13, 0.4, 1, blue, 0, 18, z);
      block(g, 13, 0.4, 1, 0xf0f0ea, 0, 20.2, z);
      for (let x = -6; x < 6; x += 1.5) {
        strut(g, [x, 18.2, z], [x + 1.5, 20.2, z], 0.1, blue);
        strut(g, [x + 1.5, 18.2, z], [x, 20.2, z], 0.1, blue);
      }
    }
    // suspension chains
    for (const side of [-1, 1]) {
      for (const z of [-2.7, 2.7]) {
        const chain = [];
        for (let i = 0; i <= 8; i++) {
          const t = i / 8;
          const x = side * (11.5 + t * 8.5);
          const y = 4.2 + (1 - t) ** 2 * 13;
          chain.push([x, y, z]);
          if (i > 0 && i < 8) strut(g, [x, 4, z], [x, y, z], 0.07, 0xf0f0ea);
        }
        path(g, chain, 0.28, blue);
      }
      block(g, 1.2, 4, 5.4, stone, side * 20, 0);
    }
  });
  bridge.rotation.y = Math.PI / 2;
  return bridge;
}

function stPauls() {
  return model((g) => {
    const stone = 0xe4ded0;
    const lead = 0x8e9ca3;
    steps(g, 22, 22, 3, 0xbdb6a6, 0, 0, 0);
    block(g, 9, 8, 19, stone, 0, 1);
    block(g, 18, 8, 8, stone, 0, 1, -2);
    gable(g, 19, 2.4, 8, lead, 0, 9, 0).rotation.y += Math.PI / 2;
    gable(g, 18, 2.4, 7, lead, 0, 9, -2);
    windows(g, { x: 4.5, y: 2, z: 0, width: 17, height: 6, cols: 7, rows: 2, turn: Math.PI / 2 });
    windows(g, { x: -4.5, y: 2, z: 0, width: 17, height: 6, cols: 7, rows: 2, turn: -Math.PI / 2 });
    // front portico
    colonnade(g, { from: -3.8, to: 3.8, count: 6, y: 1, z: 10.4, h: 6.6, r: 0.4, m: stone });
    block(g, 9.4, 0.8, 2.4, stone, 0, 7.6, 10);
    pediment(g, 9.4, 2.6, 2.2, stone, 0, 8.4, 10);
    for (const x of [-6.2, 6.2]) {
      block(g, 3.4, 12, 3.4, stone, x, 1, 8.6);
      windows(g, { x, y: 4, z: 10.3, width: 2.6, height: 8, cols: 1, rows: 3 });
      drum(g, 1.3, 1.5, 3, stone, x, 13, 8.6, 12);
      dome(g, 1.3, mat(lead), x, 16, 8.6, { squash: 1.3 });
      spire(g, 0.25, 2, GOLD, x, 17.5, 8.6);
    }
    // the great dome
    drum(g, 6, 6.4, 2, stone, 0, 9, -2);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      drum(g, 0.28, 0.28, 5, stone, Math.cos(a) * 5.7, 11, -2 + Math.sin(a) * 5.7, 8);
    }
    drum(g, 4.8, 4.8, 5, stone, 0, 11, -2);
    drum(g, 6.1, 6.1, 0.8, stone, 0, 16, -2);
    drum(g, 5.2, 5.4, 2, stone, 0, 16.8, -2);
    dome(g, 5.2, mat(lead), 0, 18.8, -2, { squash: 1.25, ribs: 20 });
    drum(g, 1.3, 1.5, 3.2, stone, 0, 24.8, -2, 12);
    dome(g, 1.3, mat(lead), 0, 28, -2);
    ball(g, 0.55, GOLD, 0, 29.8, -2);
    block(g, 0.22, 2.2, 0.22, GOLD, 0, 30.2, -2);
    block(g, 1.2, 0.22, 0.22, GOLD, 0, 31.4, -2);
  });
}

function shard() {
  return model((g) => {
    const sides = [[0xa9cfe0, 0, 54], [0x94bdd1, 0.06, 50]];
    const height = 50;
    const tower = new THREE.CylinderGeometry(0.9, 6.2, height, 4, 1).toNonIndexed();
    tower.computeVertexNormals();
    put(g, tower, new THREE.MeshPhongMaterial({ color: 0x9cc4d8, emissive: 0x16242e, shininess: 100 }), 0, height / 2);
    for (let y = 2; y < height; y += 2.2) {
      const r = 6.2 - (5.3 * y) / height + 0.06;
      put(g, new THREE.CylinderGeometry(r - 0.02, r, 0.18, 4, 1, true), y % 4.4 < 2.2 ? glass : mat(sides[0][0]), 0, y);
    }
    // the broken glass tip
    for (const [x, z, h] of [[0.7, 0, 7], [-0.7, 0.2, 5], [0, -0.7, 8.5], [0, 0.7, 4]]) spire(g, 0.45, h, sides[1][0], x, height - 1, z, 4);
    block(g, 11, 1.2, 11, 0x6d7a80);
  });
}

function gherkin() {
  return model((g) => {
    const radius = (t) => 4.6 * Math.sin(Math.PI * (0.22 + t * 0.78)) ** 0.8 + 0.05;
    const H = 30;
    const profile = Array.from({ length: 25 }, (_, i) => new THREE.Vector2(radius(i / 24), (i / 24) * H));
    put(g, new THREE.LatheGeometry(profile, 32), glass);
    for (let k = 0; k < 8; k++) {
      for (const twist of [-1, 1]) {
        const points = [];
        for (let i = 0; i <= 20; i++) {
          const t = i / 20;
          const a = (k / 8) * Math.PI * 2 + twist * t * 2.6;
          points.push([Math.cos(a) * radius(t) * 1.015, t * H, Math.sin(a) * radius(t) * 1.015]);
        }
        path(g, points, 0.13, 0xc4d6dc);
      }
    }
    drum(g, 5, 5, 0.6, 0x8f979a);
  });
}

export default function london() {
  const eye = londonEye();
  eye.object.scale.setScalar(0.85);
  return [
    landmark('Elizabeth Tower (Big Ben)', elizabethTower(), 1, 5, { clear: [5, 5] }),
    landmark('Houses of Parliament', parliament(), -19, 3, { clear: [24, 7] }),
    landmark('London Eye', eye.object, -7, 56, { clear: [18, 12], update: eye.update }),
    landmark('Tower Bridge', towerBridge(), 54, 32, { clear: [6, 22] }),
    landmark('St Paul’s Cathedral', stPauls(), 28, -12, { clear: [13, 14] }),
    landmark('The Shard', shard(), -48, 42, { clear: [8, 8] }),
    landmark('The Gherkin', gherkin(), 8, -42, { clear: [7, 7] }),
  ];
}
