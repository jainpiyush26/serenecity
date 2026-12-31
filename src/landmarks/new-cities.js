// Paris, New York, New Delhi, Bareilly and Bolzano, twelve landmarks each.
// Water: Paris, New Delhi and Bareilly have a river (z ~ 25), New York has the sea (z > 40).
import * as THREE from 'three';
import { glass, bright, put, block, drum, spire, ball, pyramid, gable, strut, path, dome, onionDome, chhatri, archedWall, windows, colonnade, steps } from '../world/kit.js';
import { model, landmark } from './common.js';
import { tower, hall, stadium, church, temple, bridge, station, wheel, fort } from './shapes.js';

const GOLD = 0xd9ab36;

/** Deterministic scatter, so a model looks the same on every visit. */
function scatter(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

// ---------- Paris ----------

function eiffelTower() {
  return model((g) => {
    const iron = 0x6f6458;
    const legs = [[7.5, 0], [4.6, 12], [2.6, 24], [1.1, 40]];
    const halfAt = (y) => {
      for (let i = 1; i < legs.length; i++) {
        if (y <= legs[i][1]) return legs[i - 1][0] + ((legs[i][0] - legs[i - 1][0]) * (y - legs[i - 1][1])) / (legs[i][1] - legs[i - 1][1]);
      }
      return legs[3][0];
    };
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      for (let i = 1; i < legs.length; i++) {
        const [w0, y0] = legs[i - 1];
        const [w1, y1] = legs[i];
        strut(g, [sx * w0, y0, sz * w0], [sx * w1, y1, sz * w1], [0, 0.5, 0.34, 0.22][i], iron);
      }
    }
    // lattice frames between the legs
    for (const y of [4, 8, 16.5, 20, 30, 35]) {
      const w = halfAt(y);
      for (const [a, b] of [[[-w, y, -w], [w, y, -w]], [[w, y, -w], [w, y, w]], [[w, y, w], [-w, y, w]], [[-w, y, w], [-w, y, -w]]]) strut(g, a, b, 0.12, iron, 4);
    }
    for (const s of [-1, 1]) {
      strut(g, [-7, 0.5, s * 7], [4.4, 11.5, s * 4.4], 0.1, iron, 4);
      strut(g, [7, 0.5, s * 7], [-4.4, 11.5, s * 4.4], 0.1, iron, 4);
      strut(g, [s * 7, 0.5, -7], [s * 4.4, 11.5, 4.4], 0.1, iron, 4);
      strut(g, [s * 7, 0.5, 7], [s * 4.4, 11.5, -4.4], 0.1, iron, 4);
    }
    // great arches under the first platform
    for (const [x, z, turn] of [[0, 7.4, 0], [0, -7.4, 0], [7.4, 0, Math.PI / 2], [-7.4, 0, Math.PI / 2]]) {
      const arch = put(g, new THREE.TorusGeometry(5.6, 0.3, 6, 24, Math.PI), iron, x, 0, z);
      arch.rotation.y = turn;
      arch.scale.y = 0.85;
    }
    block(g, 11.2, 0.9, 11.2, 0x7f7467, 0, 11.6);
    block(g, 6.6, 0.8, 6.6, 0x7f7467, 0, 23.6);
    block(g, 3.2, 1.4, 3.2, 0x7f7467, 0, 39.6);
    drum(g, 0.9, 1.1, 2, iron, 0, 41, 0, 8);
    drum(g, 0.1, 0.45, 9, 0xb0b4b4, 0, 43, 0, 8);
    ball(g, 0.3, bright, 0, 52.2);
  });
}

function arcDeTriomphe() {
  return model((g) => {
    const stone = 0xd9cfb8;
    steps(g, 26, 16, 3, 0xc9bfa6, 0, 0, 0);
    archedWall(g, 20, 17, 11, [{ x: 0, y: 0.1, w: 8, h: 12.6 }], stone, 0, 1.05, 0);
    block(g, 21, 1, 11.8, 0xe6dcc4, 0, 18.05);
    block(g, 20.2, 3, 11, 0xcbc1a8, 0, 19.05);
    for (let i = 0; i < 9; i++) block(g, 0.9, 1.6, 0.2, glass, -8 + i * 2, 19.7, 5.55);
    block(g, 21, 0.8, 11.8, 0xe6dcc4, 0, 22.05);
    // sculpture groups at the foot of each pier
    for (const s of [-1, 1]) {
      block(g, 3.4, 8, 1, 0xc6bca3, s * 7.3, 3, 5.8);
      ball(g, 1.2, 0xc6bca3, s * 7.3, 11.4, 5.9);
    }
    block(g, 8.6, 0.8, 11.4, 0xcbc1a8, 0, 14.4);
  });
}

function notreDame() {
  const g = church({ color: 0xcfc6b0, roof: 0x6f7b80, nave: 26, width: 11, h: 13, towers: 2, towerH: 20, spireH: 0.8, spireColor: 0xcfc6b0, trim: 0xe3dac5 });
  block(g, 2, 2, 2, 0x6f7b80, 0, 16.6, -2);
  spire(g, 1.2, 13, 0x6f7b80, 0, 18.4, -2, 8);
  ball(g, 0.3, GOLD, 0, 31.6, -2);
  return g;
}

function sacreCoeur() {
  return model((g) => {
    const white = 0xf2eee2;
    steps(g, 36, 24, 5, 0xe3dccb, 0, 0, 0);
    block(g, 18, 7, 14, white, 0, 1.75, 0);
    for (const x of [-5.6, 0, 5.6]) archedWall(g, 5, 6, 1.2, [{ x: 0, y: 0.1, w: 3, h: 4.4 }], 0xe6e0cf, x, 1.75, 7.3);
    drum(g, 4.4, 4.6, 4, white, 0, 8.75, 0, 16);
    dome(g, 4.4, white, 0, 12.75, 0, { squash: 1.6, ribs: 12, ribColor: 0xd8d2c0 });
    drum(g, 0.9, 1.1, 3, white, 0, 19.7, 0, 12);
    spire(g, 1, 3, white, 0, 22.7);
    for (const x of [-6.8, 6.8]) {
      drum(g, 1.9, 2, 2.6, white, x, 8.75, 3, 14);
      dome(g, 1.9, white, x, 11.35, 3, { squash: 1.7 });
    }
    block(g, 4.4, 15, 4.4, white, 0, 1.75, -9);
    dome(g, 2.4, white, 0, 16.75, -9, { squash: 1.3 });
    spire(g, 0.25, 2.4, GOLD, 0, 19.9, -9);
  });
}

function louvre() {
  return model((g) => {
    const stone = 0xe3d9bf;
    const roof = 0x66727a;
    block(g, 42, 0.3, 38, 0xd0c9b6, 0, 0, 1);
    block(g, 44, 10, 9, stone, 0, 0.3, -16);
    gable(g, 44.6, 3.6, 9.8, roof, 0, 10.3, -16);
    windows(g, { y: 1.4, z: -11.48, width: 40, height: 7, cols: 14, rows: 2, frame: 0xf4efe0 });
    for (const s of [-1, 1]) {
      block(g, 9, 10, 32, stone, s * 17.5, 0.3, 0);
      gable(g, 32.6, 3.6, 9.8, roof, s * 17.5, 10.3, 0).rotation.y = Math.PI / 2;
      windows(g, { x: s * 13.02, y: 1.4, z: 0, width: 28, height: 7, cols: 10, rows: 2, turn: -s * (Math.PI / 2), frame: 0xf4efe0 });
    }
    // the glass pyramid in its pool
    block(g, 13, 0.25, 13, 0x7fa6bd, 0, 0.3, 2);
    pyramid(g, 9, 6, 9, glass, 0, 0.5, 2);
    for (const [x, z] of [[-6.4, -3.6], [6.4, -3.6], [-6.4, 7.6], [6.4, 7.6]]) pyramid(g, 1.6, 1.1, 1.6, glass, x, 0.3, z);
  });
}

function pompidou() {
  return model((g) => {
    const white = 0xf2f2f0, red = 0xd33a2c, blue = 0x2e6fcf, green = 0x2e9a5a, yellow = 0xe8c230;
    block(g, 38, 16, 11, 0x9fb4c0);
    for (const y of [3.2, 6.4, 9.6, 12.8, 16]) block(g, 38.6, 0.45, 11.6, white, 0, y);
    // the steel frame standing off the front, with its cross bracing
    for (let x = -19; x <= 19; x += 4.75) {
      block(g, 0.4, 16.5, 0.4, white, x, 0, 6.5);
      if (x < 19) for (const [y0, y1] of [[0.3, 16], [16, 0.3]]) strut(g, [x, y0, 6.5], [x + 4.75, y1, 6.5], 0.06, white);
    }
    // the escalator tube climbing across the front, a flight and a landing per floor
    let x = -17, y = 0.8;
    for (let floor = 0; floor < 5; floor++) {
      const to = [x + 5, y + 3.1];
      for (const [a, b] of [[[x, y], to], [to, [to[0] + 1.8, to[1]]]]) {
        strut(g, [a[0], a[1], 7.4], [b[0], b[1], 7.4], 0.7, glass, 10);
        strut(g, [a[0], a[1] - 0.75, 7.4], [b[0], b[1] - 0.75, 7.4], 0.2, red);
      }
      [x, y] = [to[0] + 1.8, to[1]];
    }
    // colour-coded services up the back: blue air, green water, yellow power, red lifts
    [blue, blue, green, yellow, blue, red, green, blue, yellow, red, blue, green].forEach((c, i) => {
      const px = -17.6 + i * 3.2;
      const r = c === blue ? 0.9 : 0.55;
      drum(g, r, r, 17.5, c, px, 0, -6.4, 10);
      if (c === blue) strut(g, [px, 17.5, -6.4], [px, 17.5, -3], r, c, 10);
      if (c === red) block(g, 1.8, 2.4, 1.6, red, px, 5 + (i % 3) * 3, -7);
    });
    // white funnel vents on the roof
    for (const px of [-13, -9, 11]) {
      drum(g, 0.8, 0.8, 2, white, px, 16.4, -1.5, 10);
      drum(g, 1.2, 0.8, 0.6, white, px, 18.4, -1.5, 10);
    }
  });
}

// ---------- New York ----------

function empireState() {
  return model((g) => {
    const stone = 0xd3d0c6;
    const tiers = [[14, 10, 14], [11, 18, 11], [8, 16, 8], [5.4, 5, 5.4]];
    let y = 0;
    for (const [w, h, d] of tiers) {
      block(g, w, h, d, stone, 0, y);
      for (let b = y + 2; b < y + h - 1; b += 3) block(g, w + 0.12, 1.3, d + 0.12, glass, 0, b);
      block(g, w + 0.5, 0.5, d + 0.5, 0xe3e0d6, 0, y + h);
      y += h;
    }
    block(g, 3.2, 3, 3.2, 0xe3e0d6, 0, y);
    drum(g, 1, 1.4, 3, 0xe3e0d6, 0, y + 3, 0, 8);
    drum(g, 0.1, 0.5, 14, 0xd8d8d4, 0, y + 6, 0, 8);
    ball(g, 0.3, bright, 0, y + 20.1);
  });
}

function chrysler() {
  return model((g) => {
    const brick = 0xe6e2d8;
    block(g, 12, 9, 12, 0xcfc9ba);
    block(g, 10, 22, 10, brick, 0, 9);
    block(g, 8, 5, 8, brick, 0, 31);
    for (let b = 11; b < 34; b += 3) block(g, 10.1, 1.1, 10.1, glass, 0, b);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      block(g, 1.4, 1.4, 1.4, 0xcdd2d6, sx * 5.2, 9, sz * 5.2);
      block(g, 1.2, 1.2, 1.2, 0xcdd2d6, sx * 4.2, 31, sz * 4.2);
    }
    let r = 4.5;
    let y = 36;
    for (let i = 0; i < 6; i++) {
      drum(g, r * 0.82, r, 2.4, 0xcdd2d6, 0, y, 0, 16);
      for (let k = 0; k < 7; k++) {
        const a = (k / 7) * Math.PI * 2 + i * 0.4;
        block(g, 0.5, 1.1, 0.15, glass, Math.cos(a) * r * 0.97, y + 0.6, Math.sin(a) * r * 0.97).rotation.y = -a + Math.PI / 2;
      }
      y += 2.3;
      r *= 0.8;
    }
    spire(g, 0.7, 13, 0xdde1e3, 0, y, 0, 8);
  });
}

function oneWorldTrade() {
  return model((g) => {
    block(g, 13, 4, 13, 0xb9bcbd);
    put(g, new THREE.CylinderGeometry(7.6, 7.6, 40, 4), glass, 0, 24, 0).rotation.y = Math.PI / 4;
    for (let y = 8; y < 44; y += 5) put(g, new THREE.CylinderGeometry(7.75, 7.75, 0.35, 4), 0xcfd4d6, 0, y, 0).rotation.y = Math.PI / 4;
    put(g, new THREE.CylinderGeometry(2.6, 7.6, 12, 8), glass, 0, 50, 0).rotation.y = Math.PI / 8;
    drum(g, 2.7, 2.7, 1, 0xd8dcde, 0, 56, 0, 8);
    drum(g, 0.2, 0.8, 18, 0xe8e8e4, 0, 57, 0, 8);
    ball(g, 0.3, bright, 0, 75.3);
  });
}

function brooklynBridge() {
  return model((g) => {
    const stone = 0xb9a88c;
    const steel = 0x6d747a;
    const len = 58;
    block(g, 8, 0.8, len, 0x8d9298, 0, 3);
    for (const s of [-1, 1]) block(g, 0.35, 0.9, len, steel, s * 3.8, 3.8);
    for (const z of [-14, 14]) {
      archedWall(g, 11, 25, 3, [{ x: 0, y: 0.1, w: 6.4, h: 14.6 }, { x: 0, y: 18.4, w: 3.4, h: 4.4 }], stone, 0, 0, z);
      block(g, 11.6, 0.8, 3.6, 0xc9bfa6, 0, 25, z);
    }
    const sag = (z) => 7.5 + 17.5 * (z / 14) ** 2;
    for (const s of [-1, 1]) {
      const x = s * 3.4;
      const main = [];
      for (let z = -14; z <= 14; z += 2) main.push([x, sag(z), z]);
      path(g, main, 0.12, steel);
      for (let z = -12; z <= 12; z += 2) strut(g, [x, 3.8, z], [x, sag(z), z], 0.05, steel, 4);
      for (const dir of [-1, 1]) {
        path(g, [[x, 25, dir * 14], [x, 4.4, dir * 29]], 0.12, steel);
        for (let k = 1; k <= 6; k++) strut(g, [x, 24.6, dir * 14], [x, 3.8, dir * (14 + k * 2.4)], 0.04, steel, 4);
      }
    }
  });
}

function statueOfLiberty() {
  return model((g) => {
    const green = 0x6fae9a;
    drum(g, 13, 14, 1.2, 0x8ea078, 0, 0, 0, 40);
    drum(g, 8.6, 9.4, 3.4, 0xb9ad94, 0, 1.2, 0, 8);
    drum(g, 6.4, 7, 1.2, 0xc9bfa6, 0, 4.6, 0, 8);
    block(g, 6, 9, 6, 0xd8d2c0, 0, 5.8);
    block(g, 7.2, 0.9, 7.2, 0xcfc8b4, 0, 14.8);
    drum(g, 1.7, 2.6, 7.5, green, 0, 15.7, 0, 14);
    drum(g, 1.4, 1.7, 3.2, green, 0, 23.2, 0, 14);
    ball(g, 1, green, 0, 27.2);
    for (let i = 0; i < 7; i++) {
      const a = -0.4 + (i / 6) * (Math.PI + 0.8);
      const ray = spire(g, 0.16, 1.9, green, Math.cos(a) * 0.9, 27.6, Math.sin(a) * 0.9, 4);
      ray.rotation.z = -Math.cos(a) * 0.8;
      ray.rotation.x = Math.sin(a) * 0.8;
    }
    strut(g, [0.9, 25, 0], [1.9, 33, 0], 0.5, green);
    drum(g, 0.65, 0.35, 1.3, GOLD, 1.9, 33, 0, 8);
    ball(g, 0.75, GOLD, 1.9, 34.8);
    spire(g, 0.45, 1.5, bright, 1.9, 35.4, 0, 8);
    block(g, 1.7, 2.6, 0.5, green, -1.9, 22.6, 0.9);
  });
}

function flatiron() {
  return model((g) => {
    const cy = (-8 + 6 + 6) / 3;
    const tri = (k) => new THREE.Shape([[0, -8], [6.5, 6], [-6.5, 6]].map(([x, y]) => new THREE.Vector2(x * k, cy + (y - cy) * k)));
    const prism = (k, depth, y, m) => put(g, new THREE.ExtrudeGeometry(tri(k), { depth, bevelEnabled: false }).rotateX(-Math.PI / 2), m, 0, y, 0);
    prism(1, 24, 0, 0xd9cdb0);
    for (let y = 2; y < 22; y += 3) prism(1.03, 1.3, y, glass);
    prism(1.07, 1.2, 24, 0xb9a98a);
    prism(0.9, 1.5, 25.2, 0xcfc4a8);
  });
}

function centralPark() {
  return model((g) => {
    const rand = scatter(41);
    block(g, 54, 0.3, 30, 0x78a45e);
    drum(g, 7, 7, 0.1, 0x7aa7c4, 10, 0.3, -2, 28);
    drum(g, 4, 4, 0.1, 0x7aa7c4, -16, 0.3, 4, 24);
    block(g, 54, 0.1, 1.4, 0xd8cfb8, 0, 0.3, 11);
    block(g, 1.4, 0.1, 30, 0xd8cfb8, -6, 0.3, 0);
    // a small castle on the rise
    block(g, 5, 4, 4, 0xa9a08c, -20, 0.3, -8);
    drum(g, 1.4, 1.5, 7, 0xa9a08c, -22, 0.3, -9, 10);
    spire(g, 1.8, 2, 0x6b7a72, -22, 7.3, -9, 10);
    const crowns = [0x4f8a4a, 0x5f9a50, 0x3f7a48, 0x72a85a, 0xc77a3a];
    for (let i = 0; i < 46; i++) {
      const x = (rand() - 0.5) * 50;
      const z = (rand() - 0.5) * 27;
      if (Math.hypot(x - 10, z + 2) < 8.6 || Math.hypot(x + 16, z - 4) < 5.4 || Math.abs(z - 11) < 1.4) continue;
      const s = 0.8 + rand() * 0.7;
      drum(g, 0.18 * s, 0.26 * s, 2.2 * s, 0x6e523b, x, 0.3, z, 6);
      ball(g, 1.5 * s, crowns[Math.floor(rand() * crowns.length)], x, 0.3 + 3 * s, z);
    }
  });
}

function guggenheim() {
  return model((g) => {
    const white = 0xf1eee6;
    const rings = [[5.4, 6.2], [6.2, 7], [7, 7.8], [7.8, 8.6]];
    rings.forEach(([top, bottom], i) => {
      drum(g, top, bottom, 2.2, white, 0, i * 2.2, 0, 40);
      drum(g, top + 0.9, top + 0.9, 0.3, 0xd8d4c8, 0, i * 2.2 + 2.1, 0, 40);
    });
    dome(g, 7.8, glass, 0, 9, 0, { squash: 0.4, ribs: 12, ribColor: 0xe9e6dc });
    block(g, 10, 10, 8, white, -14, 0, -1);
    drum(g, 3.4, 3.4, 12.5, white, -14, 0, -6, 20);
    block(g, 8, 1, 6, 0xd8d4c8, -14, 10, -1);
  });
}

// ---------- New Delhi ----------

function indiaGate() {
  return model((g) => {
    const sand = 0xc98a5c;
    steps(g, 28, 22, 3, 0xcfc3a8, 0, 0, 0);
    archedWall(g, 16, 16, 7, [{ x: 0, y: 0.1, w: 7.4, h: 12.8 }], sand, 0, 1.05, 0);
    block(g, 17.4, 1, 8.2, 0xd9a27a, 0, 17.05);
    block(g, 15.4, 2, 7.2, sand, 0, 18.05);
    block(g, 12, 0.7, 0.1, 0xe6d3a8, 0, 18.8, 3.65);
    drum(g, 3.6, 2.6, 1.1, 0xb87a4e, 0, 20.05, 0, 16);
    // the eternal flame
    block(g, 3, 0.4, 3, 0x2b2b2b, 0, 1.05, 9);
    block(g, 0.4, 1.4, 0.4, 0x2b2b2b, 0, 1.45, 9);
    ball(g, 0.3, bright, 0, 3.1, 9);
  });
}

function qutubMinar() {
  return model((g) => {
    const tiers = [
      [4.8, 3.9, 15, 0xb9583a], [3.9, 3.1, 12, 0xc46a45], [3.1, 2.5, 9, 0xb9583a],
      [2.5, 2, 6.5, 0xe8dcc0], [2, 1.6, 5, 0xd9a46e],
    ];
    let y = 0;
    tiers.forEach(([rBottom, rTop, h, color], i) => {
      drum(g, rTop, rBottom, h, color, 0, y, 0, 24);
      if (i < 3) for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        const r = (rBottom + rTop) / 2 + 0.1;
        block(g, 0.34, h, 0.6, 0x9e4630, Math.cos(a) * r, y, Math.sin(a) * r).rotation.y = -a;
      }
      y += h;
      drum(g, rTop + 0.9, rTop + 0.9, 0.6, 0xa94a35, 0, y - 0.3, 0, 24);
    });
    drum(g, 1.9, 1.9, 0.5, 0xa94a35, 0, y, 0, 16);
    dome(g, 1.3, 0xd9a46e, 0, y + 0.5, 0);
    // a small ruined arch at its foot
    archedWall(g, 6, 5, 1, [{ x: 0, y: 0.1, w: 2.6, h: 3.6 }], 0xc98a5c, 8, 0, 3);
  });
}

function lotusTemple() {
  return model((g) => {
    const white = 0xf5f2ea;
    drum(g, 15, 15.6, 0.4, 0x8cbad2, 0, 0, 0, 40);
    drum(g, 10.6, 11, 1.1, 0xe6e0d0, 0, 0.4, 0, 36);
    const up = new THREE.Vector3(0, 1, 0);
    for (const [R, h, r, tilt] of [[7.4, 9, 3.3, 0.36], [5.2, 12, 2.8, 0.28], [2.6, 14.6, 2.3, 0.15]]) {
      for (let k = 0; k < 9; k++) {
        const a = (k / 9) * Math.PI * 2 + (R < 6 ? Math.PI / 9 : 0);
        const petal = put(g, new THREE.ConeGeometry(r, h, 3, 1), white, Math.cos(a) * R, 1.5 + h / 2, Math.sin(a) * R);
        petal.quaternion.setFromAxisAngle(new THREE.Vector3(-Math.sin(a), 0, Math.cos(a)), tilt).multiply(new THREE.Quaternion().setFromAxisAngle(up, a));
      }
    }
    ball(g, 1.4, 0xe4e0d4, 0, 16.2);
  });
}

function humayunsTomb() {
  return model((g) => {
    const red = 0xb4513a;
    const white = 0xf0ebdc;
    block(g, 36, 3, 36, 0xc46a45);
    steps(g, 34, 34, 2, red, 0, 3, 0);
    block(g, 22, 10, 22, red, 0, 3.7);
    for (const [x, z, turn] of [[0, 11.1, 0], [0, -11.1, 0], [11.1, 0, Math.PI / 2], [-11.1, 0, Math.PI / 2]]) {
      archedWall(g, 10, 8.6, 0.6, [{ x: 0, y: 0.2, w: 5, h: 7 }], white, x, 4.2, z).rotation.y = turn;
    }
    drum(g, 6.6, 7.2, 3, red, 0, 13.7, 0, 8);
    drum(g, 5.2, 5.4, 3.4, white, 0, 16.7, 0, 16);
    dome(g, 5.4, white, 0, 20.1, 0, { squash: 1.05 });
    drum(g, 0.1, 0.15, 3, GOLD, 0, 25.7, 0, 6);
    ball(g, 0.3, GOLD, 0, 28.8);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) chhatri(g, 1.5, white, sx * 8.5, 13.7, sz * 8.5);
  });
}

function jamaMasjid() {
  return model((g) => {
    const red = 0xb4513a;
    const white = 0xf0ebdc;
    steps(g, 46, 34, 6, 0xa94a35, 0, 0, 0);
    block(g, 36, 8, 10, red, 0, 2.1, -9);
    archedWall(g, 10, 13, 2, [{ x: 0, y: 0.1, w: 5, h: 10.4 }], white, 0, 2.1, -3.4);
    onionDome(g, 4.2, white, 0, 10.1, -9);
    for (const x of [-11, 11]) onionDome(g, 3.2, white, x, 10.1, -9);
    for (const s of [-1, 1]) {
      drum(g, 1.1, 1.4, 20, white, s * 18.5, 2.1, -2, 12);
      drum(g, 1.45, 1.45, 0.8, red, s * 18.5, 8, -2, 12);
      drum(g, 1.45, 1.45, 0.8, red, s * 18.5, 14, -2, 12);
      chhatri(g, 0.9, white, s * 18.5, 22.1, -2);
    }
    archedWall(g, 36, 5, 1, [-14, -9.5, -5, 5, 9.5, 14].map((x) => ({ x, y: 0.1, w: 3.4, h: 4 })), red, 0, 2.1, 7);
    block(g, 8, 0.3, 8, 0x6fa0b8, 0, 2.1, 0);
  });
}

function parliament() {
  return model((g) => {
    const sand = 0xd9b98a;
    const white = 0xeee4cc;
    drum(g, 17.4, 17.8, 1, 0xcfc3a8, 0, 0, 0, 48);
    drum(g, 12.5, 12.5, 7, sand, 0, 1, 0, 40);
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      drum(g, 0.4, 0.45, 6.6, white, Math.cos(a) * 15, 1, Math.sin(a) * 15, 8);
    }
    put(g, new THREE.TorusGeometry(15, 0.5, 6, 48), 0xc9a878, 0, 7.8).rotation.x = Math.PI / 2;
    drum(g, 16, 16, 0.6, sand, 0, 8, 0, 48);
    drum(g, 5, 5.2, 3, sand, 0, 8.6, 0, 24);
    dome(g, 5, 0xd8d8d0, 0, 11.6, 0, { squash: 0.7 });
    drum(g, 0.1, 0.1, 5, 0xd8d8d4, 0, 15.1, 0, 6);
    block(g, 2, 1.2, 0.08, 0xe8731f, 1, 18.7);
    block(g, 2, 0.4, 0.08, 0x2f9e5a, 1, 18.3);
  });
}

function jantarMantar() {
  return model((g) => {
    const ochre = 0xe6b27a;
    block(g, 24, 0.4, 18, 0xd8cdb4);
    const wedge = new THREE.Shape([[-7, 0], [7, 0], [-7, 13]].map(([x, y]) => new THREE.Vector2(x, y)));
    put(g, new THREE.ExtrudeGeometry(wedge, { depth: 2.4, bevelEnabled: false }).translate(0, 0, -1.2).rotateY(Math.PI / 2), ochre, 0, 0.4);
    for (const s of [-1, 1]) {
      const quad = new THREE.Shape();
      quad.moveTo(0, 0);
      quad.lineTo(8, 0);
      quad.absarc(0, 0, 8, 0, Math.PI / 2, false);
      quad.lineTo(0, 0);
      put(g, new THREE.ExtrudeGeometry(quad, { depth: 0.6, bevelEnabled: false }).translate(0, 0, -0.3).rotateY(Math.PI / 2), 0xf1e3c8, s * 5.2, 0.4).rotation.y = Math.PI / 2 + (s > 0 ? 0 : 0);
    }
    for (let i = 0; i < 6; i++) block(g, 2.6, 0.2, 0.7, 0xf4ead2, 0, 1.2 + i * 1.8, -5.6 + i * 1.9);
    drum(g, 3.6, 3.6, 1.2, ochre, -9, 0.4, 5, 24);
    drum(g, 3.1, 3.1, 0.2, 0xb8905e, -9, 1.5, 5, 24);
    drum(g, 2, 2, 5, ochre, 9, 0.4, 5, 16);
    drum(g, 1.4, 1.4, 4, 0xf1e3c8, 9, 5.4, 5, 16);
  });
}

function connaughtPlace() {
  return model((g) => {
    const cream = 0xf0e6d0;
    drum(g, 8.4, 8.4, 0.3, 0x6aa05a, 0, 0, 0, 32);
    const ring = (R, n, depth, h, gaps) => {
      for (let i = 0; i < n; i++) {
        if (gaps && i % gaps === 0) continue;
        const a = (i / n) * Math.PI * 2;
        const w = ((2 * Math.PI * R) / n) * 1.05;
        block(g, w, h, depth, cream, Math.cos(a) * R, 0, Math.sin(a) * R).rotation.y = -a - Math.PI / 2;
        block(g, w, 0.4, depth + 0.5, 0xd8cdb4, Math.cos(a) * R, h, Math.sin(a) * R).rotation.y = -a - Math.PI / 2;
        for (const d of [-0.28, 0.28]) drum(g, 0.22, 0.26, h - 1.2, 0xfaf5e8, Math.cos(a + d * 0.5) * (R - depth / 2 - 0.5), 0.4, Math.sin(a + d * 0.5) * (R - depth / 2 - 0.5), 6);
      }
    };
    ring(12, 24, 3.6, 7, 6);
    ring(18.5, 32, 3.6, 7, 8);
    drum(g, 0.12, 0.2, 15, 0xd8d8d4, 0, 0.3, 0, 8);
    for (const [y, c] of [[14.2, 0xe8731f], [13.7, 0xf4f1e8], [13.2, 0x2f9e5a]]) block(g, 2.6, 0.5, 0.08, c, 1.3, y);
  });
}

function banglaSahib() {
  return model((g) => {
    const white = 0xf6f2ea;
    block(g, 34, 0.8, 28, 0xe9e2d2);
    block(g, 28, 0.3, 21, 0x6fa8c4, 0, 0.8, 2);
    block(g, 18, 7, 12, white, 0, 0.8, -8);
    windows(g, { y: 2.4, z: -1.98, width: 15, height: 4, cols: 5, rows: 1, frame: 0xe9e2d2 });
    drum(g, 3.9, 4, 3, white, 0, 7.8, -8, 16);
    onionDome(g, 3.8, GOLD, 0, 10.8, -8);
    for (const x of [-7.5, 7.5]) for (const z of [-12, -4]) chhatri(g, 0.9, white, x, 7.8, z);
    drum(g, 0.22, 0.32, 22, 0xe8731f, 15, 0.8, -4, 8);
    spire(g, 0.4, 1.6, GOLD, 15, 22.8, -4, 6);
  });
}

// ---------- Bareilly ----------

function dargahAalaHazrat() {
  return model((g) => {
    const white = 0xf5f1e6;
    steps(g, 28, 24, 3, 0xe3dccb, 0, 0, 0);
    block(g, 16, 8, 14, white, 0, 1.05);
    archedWall(g, 12, 7, 1, [{ x: -3.5, y: 0.1, w: 3, h: 5 }, { x: 0, y: 0.1, w: 3.6, h: 6 }, { x: 3.5, y: 0.1, w: 3, h: 5 }], 0xe9e2d2, 0, 1.05, 7.4);
    drum(g, 4.6, 4.8, 2.4, white, 0, 9.05, 0, 16);
    onionDome(g, 4.6, white, 0, 11.45, 0);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) chhatri(g, 1, white, sx * 7, 9.05, sz * 5.6);
    for (const s of [-1, 1]) {
      drum(g, 0.9, 1.1, 13, white, s * 10.5, 1.05, 7, 12);
      drum(g, 1.2, 1.2, 0.5, 0x3f8f6a, s * 10.5, 8, 7, 12);
      chhatri(g, 0.8, white, s * 10.5, 14.05, 7);
    }
    block(g, 0.08, 1.6, 2.4, 0x3f8f6a, -13.2, 3, 11);
  });
}

function jhumka() {
  return model((g) => {
    const gold = 0xe0b13a;
    drum(g, 6, 6.4, 0.8, 0xd9d0bc, 0, 0, 0, 32);
    drum(g, 5.4, 5.4, 0.2, 0x6aa05a, 0, 0.8, 0, 32);
    drum(g, 0.5, 0.8, 5.4, 0xcfc7b0, 0, 1, 0, 12);
    dome(g, 3.2, gold, 0, 6, 0, { squash: 1.15, ribs: 10, ribColor: 0xf2d77a });
    drum(g, 3.25, 3.25, 0.3, 0xf2d77a, 0, 5.85, 0, 24);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      ball(g, 0.3, gold, Math.cos(a) * 3.2, 5.6, Math.sin(a) * 3.2);
      ball(g, 0.18, gold, Math.cos(a) * 3.2, 5, Math.sin(a) * 3.2);
    }
    ball(g, 0.6, gold, 0, 10.4);
    put(g, new THREE.TorusGeometry(0.8, 0.13, 6, 16), gold, 0, 11.4).rotation.y = 0.5;
  });
}

function phoenixMall() {
  return model((g) => {
    block(g, 36, 12, 16, 0xe4e1da);
    block(g, 36.8, 0.8, 16.8, 0xc9c6bf, 0, 12);
    block(g, 12, 10, 1, glass, 0, 0.8, 8.3);
    block(g, 14, 2.4, 0.8, 0xc4473c, 0, 10.4, 8.4);
    for (const x of [-14, 14]) block(g, 8, 6, 0.4, glass, x, 3, 8.1);
    for (const x of [-10, -3, 6, 12]) block(g, 3, 1.6, 2.4, 0xaeb4b8, x, 12.8, -2);
    block(g, 5, 0.3, 4, 0x9aa0a0, 0, 0, 11);
  });
}

function ahichchhatra() {
  return model((g) => {
    const brick = 0xb0714f;
    block(g, 24, 2, 24, 0xa86a49);
    block(g, 20, 2.4, 20, brick, 0, 2);
    block(g, 16, 2.6, 16, 0xa5603f, 0, 4.4);
    block(g, 11, 2.6, 11, brick, 0, 7);
    steps(g, 6, 5, 6, 0xc08560, 0, 0, 13);
    drum(g, 3, 3.8, 4, brick, 0, 9.6, 0, 10);
    drum(g, 2.4, 3, 1.4, 0x9d5a3c, 0, 13.6, 0, 7);
    const rand = scatter(7);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      block(g, 2.2 + rand() * 2, 0.8 + rand() * 1.6, 0.8, 0x9d5a3c, Math.cos(a) * 15.5, 0, Math.sin(a) * 15.5).rotation.y = -a;
    }
  });
}

// ---------- Bolzano ----------

function bolzanoCathedral() {
  const g = church({ color: 0xdcc09a, roof: 0xc2573a, nave: 24, width: 11, h: 12, towers: 1, towerH: 18, spireH: 15, spireColor: 0xd8b894, trim: 0xefdcbc });
  // the diamond-patterned roof tiles
  // roof runs y 12 to 16 over a half-width of 5.8; each strip lies on one slope
  for (let z = -9; z <= 9; z += 3) for (const s of [-1, 1]) {
    const colour = (z / 3 + (s + 1) / 2) % 2 ? 0xe2c14a : 0x3f8f6a;
    block(g, 6.6, 0.12, 1.1, colour, s * 2.9, 13.97, z).rotation.z = -s * Math.atan(4 / 5.8);
  }
  return g;
}

function waltherSquare() {
  return model((g) => {
    block(g, 30, 0.3, 20, 0xd8cfb8);
    drum(g, 2.4, 2.6, 0.5, 0x8fa8b8, 4, 0.3, 2, 16);
    block(g, 2, 4.5, 2, 0xcfc7b0, -4, 0.3, 1);
    drum(g, 0.45, 0.6, 3, 0x7a6a50, -4, 4.8, 1, 8);
    ball(g, 0.5, 0x7a6a50, -4, 8, 1);
    [[0xe8c6a0, 5], [0xc9d8b0, 6.5], [0xe6a89a, 5.5], [0xf0e2b0, 6]].forEach(([c, h], i) => {
      block(g, 6.6, h, 5, c, -10 + i * 6.6, 0.3, -8.5);
      gable(g, 6.8, 2.4, 5.4, 0xa5593c, -10 + i * 6.6, h + 0.3, -8.5);
    });
    for (const x of [-12, 12]) { drum(g, 0.2, 0.28, 2.4, 0x6e523b, x, 0.3, 5, 6); ball(g, 1.6, 0x4f8a4a, x, 3.4, 5); }
  });
}

function museion() {
  return model((g) => {
    block(g, 20, 11, 13, glass);
    for (const y of [3.6, 7.2]) block(g, 20.3, 0.4, 13.3, 0xe6e8ea, 0, y);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) block(g, 0.5, 11, 0.5, 0xe6e8ea, sx * 10, 0, sz * 6.5);
    block(g, 21, 0.6, 14, 0xd0d4d6, 0, 11);
    block(g, 3.4, 0.6, 20, 0xd0d4d6, 0, 6, 0);
    for (const s of [-1, 1]) block(g, 0.15, 1.2, 20, 0xaeb4b8, s * 1.6, 6.6, 0);
  });
}

function victoryMonument() {
  return model((g) => {
    const stone = 0xeee8da;
    steps(g, 30, 14, 5, 0xd8d2c2, 0, 0, 0);
    colonnade(g, { from: -9, to: 9, count: 6, y: 1.75, z: 0, h: 9, r: 0.6, m: stone });
    block(g, 22, 1.6, 6, stone, 0, 10.75);
    block(g, 22.4, 0.5, 6.4, 0xd8d2c2, 0, 12.35);
    for (const s of [-1, 1]) {
      block(g, 3, 10.8, 5, stone, s * 11.5, 1.75);
      block(g, 3.6, 0.6, 5.6, 0xd8d2c2, s * 11.5, 12.55);
    }
    for (const x of [-4, 4]) block(g, 0.5, 4, 0.5, 0xc9c2b0, x * 3, 12.8);
  });
}

function renonCableCar() {
  return model((g) => {
    block(g, 10, 6, 8, 0xe6dccb);
    gable(g, 10.6, 3, 8.6, 0xa5593c, 0, 6);
    block(g, 3, 3, 0.3, glass, 0, 1, 4.1);
    const steel = 0x7a8288;
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) strut(g, [30 + x * 1.8, 0, z * 1.8], [30 + x * 0.5, 16, z * 0.5], 0.2, steel);
    block(g, 3, 0.5, 1.2, steel, 30, 15.8, 0);
    path(g, [[4, 5, 0], [30, 16, 0], [56, 26, 0]], 0.07, 0x2b2f33);
    block(g, 2.2, 1.6, 1.6, 0xc4473c, 17, 7.8, 0);
    block(g, 2.2, 0.4, 1.8, 0x2b2f33, 17, 9.4, 0);
  });
}

export const newCities = {
  bolzano: () => [
    landmark('Bolzano Cathedral', bolzanoCathedral(), -6, -6, { clear: [8, 14] }),
    landmark('Walther Square', waltherSquare(), 18, -6, { clear: [16, 11] }),
    landmark('Museion', museion(), 46, 6, { clear: [12, 9] }),
    landmark('South Tyrol Museum of Archaeology', hall({ w: 26, d: 10, h: 11, color: 0xe3c7a0, roof: 'hip', roofColor: 0x8a5a46, rows: 3 }), -34, 2, { clear: [14, 8] }),
    landmark('Runkelstein Castle', fort({ size: 16, h: 7, color: 0xcbb99a, trim: 0xe0d3b8, roof: 0x8a4f3a, inner: 6 }), 40, -84, { onHill: true }),
    landmark('Maretsch Castle', fort({ size: 12, h: 6, color: 0xd9c29a, trim: 0xeadcc0, roof: 0x8a4f3a }), -76, -26, { clear: [9, 9] }),
    landmark('Monument to Victory', victoryMonument(), 28, -34, { clear: [16, 8] }),
    landmark('Talvera Bridge', bridge({ len: 26, width: 8, arches: 3, archColor: 0xc9bfa6 }), -20, 20.5, { clear: [6, 15] }),
    landmark('Renon Cable Car', renonCableCar(), 62, -14, { clear: [8, 6] }),
    landmark('Dominican Church', church({ color: 0xd9cdb0, roof: 0x8a5a46, nave: 20, width: 9, h: 10, towers: 1, towerH: 15, spireH: 7, spireColor: 0x4f8a70 }), -60, -8, { clear: [8, 12] }),
    landmark('Franciscan Church', hall({ w: 22, d: 10, h: 8, color: 0xe0cfa8, roof: 'gable', roofColor: 0xa5593c, towerH: 12 }), -6, -40, { clear: [13, 8] }),
    landmark('Druso Stadium', stadium({ r: 11, color: 0xe0ddd2, roof: 0x3d6fa8 }), 62, -46, { clear: [18, 15] }),
  ],
  paris: () => [
    landmark('Eiffel Tower', eiffelTower(), -30, 48, { clear: [11, 11] }),
    landmark('Arc de Triomphe', arcDeTriomphe(), 52, -16, { clear: [14, 10] }),
    landmark('Notre-Dame', notreDame(), -40, 0, { clear: [8, 15] }),
    landmark('Sacré-Cœur', sacreCoeur(), -64, -62, { onHill: true }),
    landmark('Louvre Pyramid', louvre(), 0, -8, { clear: [24, 14] }),
    landmark('Centre Pompidou', pompidou(), 66, -42, { clear: [20, 8] }),
    landmark('Musée d’Orsay', station({ w: 38, d: 12, h: 9, color: 0xd9cfb8, roof: 0x8a9096, tH: 8 }), 14, 50, { clear: [20, 7] }),
    landmark('Les Invalides', hall({ w: 36, d: 10, h: 8, color: 0xd6c9a6, roof: 'hip', roofColor: 0x6f7b80, domeR: 5.5, domeColor: GOLD, wings: 7, tall: 1 }), -72, 46, { clear: [19, 8] }),
    landmark('Opéra Garnier', hall({ w: 30, d: 12, h: 10, color: 0xdcd0b0, portico: 14, domeR: 4.5, domeColor: 0x6f9d8d, domeAt: -1, wings: 6, tall: 2 }), 24, -42, { clear: [16, 9] }),
    landmark('Pont Neuf', bridge({ len: 26, width: 8, arches: 3, archColor: 0xd8cdb4, deck: 0xa9a79f, rail: 0xc9bfa6, lift: 2.8 }), -20, 20.5, { clear: [6, 15] }),
    landmark('Montparnasse Tower', tower({ w: 12, d: 7, h: 50, body: glass, trim: 0x6b625a, bands: 5, step: 2 }), 52, 52, { clear: [8, 6] }),
    landmark('Grande Roue', wheel({ r: 13, pods: 24, color: 0xf0f0ee, podColor: 0xe9c75a }), 84, 4, { clear: [10, 6] }),
  ],
  newyork: () => [
    landmark('Empire State Building', empireState(), 0, -10, { clear: [9, 9] }),
    landmark('Statue of Liberty', statueOfLiberty(), -64, 62),
    landmark('Chrysler Building', chrysler(), -28, -22, { clear: [7, 7] }),
    landmark('One World Trade Center', oneWorldTrade(), -54, -26, { clear: [9, 9] }),
    landmark('Brooklyn Bridge', brooklynBridge(), 66, 36, { clear: [8, 6] }),
    landmark('Flatiron Building', flatiron(), 22, -32, { clear: [8, 9] }),
    landmark('Grand Central Terminal', hall({ w: 38, d: 14, h: 10, color: 0xd8cdb6, roof: 'hip', roofColor: 0x5f7f74, portico: 16 }), 34, 6, { clear: [20, 9] }),
    landmark('Guggenheim Museum', guggenheim(), -72, -2, { clear: [18, 12] }),
    landmark('Central Park', centralPark(), -22, -64, { clear: [28, 16] }),
    landmark('Yankee Stadium', stadium({ r: 12, h: 8, stretch: 1.15, color: 0xdad5c8, roof: 0x1f3b6e, lights: 6 }), 70, -58, { clear: [20, 16] }),
    landmark('30 Rockefeller Plaza', tower({ w: 12, d: 8, h: 44, body: 0xcfc7b4, trim: 0xe3dccb, bands: 4, step: 4, crown: 0xcfc7b4, crownH: 6, mast: 3 }), -34, 8, { clear: [8, 7] }),
    landmark('Metropolitan Museum of Art', hall({ w: 42, d: 12, h: 9, color: 0xd8cfb8, portico: 14, wings: 8, tall: 2 }), 58, -24, { clear: [22, 9] }),
  ],
  newdelhi: () => [
    landmark('India Gate', indiaGate(), 0, -6, { clear: [15, 12] }),
    landmark('Rashtrapati Bhavan', hall({ w: 50, d: 14, h: 10, color: 0xe0a87e, trim: 0xf0dcb8, portico: 14, wings: 9, tall: 1, domeR: 7, domeColor: 0xcfd8cc }), 0, -64, { clear: [26, 10] }),
    landmark('Red Fort', fort({ size: 30, h: 8, color: 0xb4513a, trim: 0xd9a27a, roof: 0xf0ece0, inner: 8 }), 70, -26, { clear: [17, 17] }),
    landmark('Qutub Minar', qutubMinar(), -66, -30, { clear: [7, 7] }),
    landmark('Lotus Temple', lotusTemple(), 40, -58, { clear: [16, 16] }),
    landmark('Humayun’s Tomb', humayunsTomb(), -48, -62, { clear: [19, 19] }),
    landmark('Jama Masjid', jamaMasjid(), 76, 6, { clear: [24, 17] }),
    landmark('Akshardham', temple({ color: 0xeab98f, spireColor: 0xf2d7b0, w: 13, h: 9, tiers: 7, spireH: 16, trim: 0xe8c387, flag: null, base: 0xe6d3b0 }), 60, 52, { clear: [14, 14] }),
    landmark('Parliament House', parliament(), -34, -34, { clear: [19, 19] }),
    landmark('Jantar Mantar', jantarMantar(), -30, 4, { clear: [13, 10] }),
    landmark('Connaught Place', connaughtPlace(), 34, -2, { clear: [20, 20] }),
    landmark('Gurudwara Bangla Sahib', banglaSahib(), -66, -4, { clear: [18, 16] }),
  ],
  bareilly: () => [
    landmark('Alakhnath Temple', temple({ color: 0xf4dcc0, spireColor: 0xe8c58a, tiers: 6, spireH: 12 }), -44, -8, { clear: [10, 10] }),
    landmark('Dargah-e-Ala Hazrat', dargahAalaHazrat(), 30, -26, { clear: [14, 12] }),
    landmark('Dhopeshwarnath Temple', temple({ color: 0xe8d5b5, spireColor: 0xc9a06a, w: 7, tiers: 5, spireH: 8 }), -66, -36, { clear: [9, 9] }),
    landmark('Madhi Nath Temple', temple({ color: 0xf0e0c5, spireColor: 0xd9b27a, w: 7, tiers: 5, spireH: 9 }), -20, -42, { clear: [9, 9] }),
    landmark('Tribati Nath Temple', temple({ color: 0xf2e2c8, spireColor: 0xe5b56a, w: 6.5, tiers: 4, spireH: 7 }), 60, -8, { clear: [9, 9] }),
    landmark('Bareilly Junction', station({ w: 34, color: 0xc9795a, roof: 0x6f7478 }), 0, -66, { clear: [18, 7] }),
    landmark('IVRI, Izatnagar', hall({ w: 34, d: 10, h: 8, color: 0xe8dcc0, roof: 'hip', roofColor: 0xa5593c, towerH: 10, clock: true, wings: 6, tall: 1.5 }), 50, -52, { clear: [18, 8] }),
    landmark('Jhumka Chauraha', jhumka(), 0, -16, { clear: [7, 7] }),
    landmark('Phoenix United Mall', phoenixMall(), -50, -62, { clear: [19, 12] }),
    landmark('Ahichchhatra Ruins', ahichchhatra(), 80, -30, { clear: [14, 18] }),
    landmark('Ramganga Bridge', bridge({ len: 26, width: 8 }), -20, 20.5, { clear: [6, 15] }),
    landmark('Bareilly Fort', fort({ size: 20, h: 6, color: 0xb98a62, trim: 0xd9bf93, roof: 0x8a6a48 }), 34, 4, { clear: [13, 13] }),
  ],
};
