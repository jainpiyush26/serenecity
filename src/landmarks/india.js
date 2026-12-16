import * as THREE from 'three';
import { mat, glass, bright, put, block, drum, spire, ball, pyramid, gable, strut, path, dome, onionDome, chhatri, archedWall, archWindow, windows, windowsAround, colonnade, pediment, steps, clockFace } from '../world/kit.js';
import { model, landmark } from './common.js';

const GOLD = 0xd9ab36;
const DARK = 0x3d2a22;
const arches = (count, spacing, w, h, y = 0.15) =>
  Array.from({ length: count }, (_, i) => ({ x: (i - (count - 1) / 2) * spacing, w, h, y }));

/** A two-sided arcade: recessed dark wall behind a row of arches. */
function arcade(g, width, height, count, m, x, y, z) {
  block(g, width - 0.4, height - 0.3, 0.3, DARK, x, y, z - 0.9);
  archedWall(g, width, height, 0.6, arches(count, width / count, (width / count) * 0.68, height * 0.8), m, x, y, z);
  block(g, width + 0.6, 0.35, 2.2, m, x, y + height, z - 0.5);
}

// ---------- Indore ----------

function rajwada() {
  return model((g) => {
    const stone = 0xc9976b;
    const wood = 0x8a5a44;
    const trim = 0xf0dfbd;
    block(g, 30, 1, 12, 0xa8896a);
    // side wings
    for (const s of [-1, 1]) {
      block(g, 9, 8, 7, stone, s * 10, 1, -1);
      windows(g, { x: s * 10, y: 5, z: 2.52, width: 8.4, height: 3.4, cols: 5, rows: 1, frame: trim });
      arcade(g, 9, 3.6, 4, trim, s * 10, 1, 3.4);
      block(g, 9.6, 0.5, 8, trim, s * 10, 9, -1);
      for (let x = -4; x <= 4; x += 1) block(g, 0.4, 0.8, 0.4, trim, s * 10 + x, 9.5, 2.6);
      chhatri(g, 1.2, mat(trim), s * 13.2, 9.5, 1);
      chhatri(g, 0.9, mat(trim), s * 7, 9.5, 1);
    }
    // seven-storey gate: three stone floors below, four wooden above
    block(g, 12, 10, 8, stone, 0, 1);
    archWindow(g, 4, 7, 0, 1.1, 4.02, { frame: trim, fill: mat(DARK) });
    for (const x of [-4.2, 4.2]) windows(g, { x, y: 2, z: 4.02, width: 2.8, height: 8.4, cols: 2, rows: 3, frame: trim });
    for (let i = 0; i < 4; i++) {
      const w = 11.4 - i * 0.9;
      const d = 7.4 - i * 0.5;
      const y = 11 + i * 3.1;
      block(g, w, 2.8, d, wood, 0, y);
      block(g, w + 1.2, 0.3, d + 1.2, trim, 0, y + 2.8);
      windows(g, { y: y + 0.4, z: d / 2 + 0.02, width: w - 0.6, height: 2.3, cols: 7 - i, rows: 1, frame: trim });
      // balcony railing
      block(g, w + 0.6, 0.15, 0.15, trim, 0, y + 0.9, d / 2 + 0.7);
      for (let x = -w / 2; x <= w / 2; x += 0.7) block(g, 0.1, 0.9, 0.1, trim, x, y, d / 2 + 0.7);
    }
    pyramid(g, 9.4, 3.8, 6.6, 0x6e4232, 0, 23.4);
    for (const x of [-3.4, 3.4]) chhatri(g, 0.8, mat(trim), x, 23.4, 2);
    drum(g, 0.1, 0.1, 4, 0xdddddd, 0, 27);
    block(g, 2.2, 1.2, 0.1, 0xf28c28, 1.2, 29.6);
  });
}

function gandhiHall() {
  return model((g) => {
    const stone = 0xe8dcc3;
    const red = 0xb5654a;
    block(g, 18, 6, 7, stone);
    arcade(g, 18, 4, 7, stone, 0, 0.2, 4.6);
    block(g, 18.6, 0.5, 7.6, red, 0, 6);
    for (const x of [-8.4, 8.4]) chhatri(g, 1, mat(stone), x, 6.5, 0);
    block(g, 4.4, 17, 4.4, stone, 0, 0, 1);
    for (const y of [9, 13, 17]) block(g, 5, 0.4, 5, red, 0, y, 1);
    windows(g, { y: 7, z: 3.22, width: 3, height: 6, cols: 2, rows: 2 });
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      clockFace(g, 1.4, Math.sin(a) * 2.25, 15.2, 1 + Math.cos(a) * 2.25, a);
    }
    drum(g, 2, 2.2, 2.4, stone, 0, 17.4, 1, 8);
    onionDome(g, 2.2, mat(0xf2ede0), 0, 19.8, 1);
  });
}

function lalBagh() {
  return model((g) => {
    const cream = 0xf1e3c4;
    steps(g, 25, 12, 3, 0xc9bca0, 0, 0, 0);
    block(g, 22, 8, 8, cream, 0, 1, -1);
    windows(g, { y: 1.8, z: 3.02, width: 21, height: 6.6, cols: 11, rows: 2, frame: 0xfffaf0 });
    colonnade(g, { from: -4.5, to: 4.5, count: 6, y: 1, z: 4.6, h: 7.4, r: 0.4, m: 0xfffaf0 });
    block(g, 11, 0.8, 3, cream, 0, 8.4, 4);
    pediment(g, 11, 2.4, 2.8, cream, 0, 9.2, 4);
    block(g, 23, 0.6, 9, 0xfffaf0, 0, 9, -1);
    pyramid(g, 14, 2.4, 6, 0x9c4f3d, 0, 9.6, -1.5);
  });
}

// ---------- Mumbai ----------

function gatewayOfIndia() {
  return model((g) => {
    const stone = 0xd9b583;
    const light = 0xeacda0;
    block(g, 26, 1.2, 13, 0xa8957a);
    archedWall(g, 10, 13, 7, [{ x: 0, y: 0.1, w: 6, h: 10.5 }], stone, 0, 1.2, 0);
    for (const s of [-1, 1]) {
      archedWall(g, 5.4, 10, 6, [{ x: 0, y: 0.1, w: 2.6, h: 5.6 }], stone, s * 7.7, 1.2, 0);
      for (const z of [-3.02, 3.02]) archWindow(g, 2, 2.4, s * 7.7, 7.6, z, { turn: z > 0 ? 0 : Math.PI, frame: light });
      block(g, 6.2, 0.6, 6.8, light, s * 7.7, 11.2);
      chhatri(g, 0.8, mat(light), s * 9.2, 11.8, 1.8);
    }
    for (const x of [-4.8, 4.8]) {
      for (const z of [-3.5, 3.5]) {
        drum(g, 0.9, 1, 15.5, stone, x, 1.2, z, 8);
        for (const y of [8, 12.5, 16]) drum(g, 1.25, 1.25, 0.4, light, x, y, z, 8);
        drum(g, 0.75, 0.85, 1.8, light, x, 16.4, z, 8);
        onionDome(g, 0.95, mat(light), x, 18.2, z);
      }
    }
    block(g, 11, 1, 8, light, 0, 14.2);
    block(g, 9.6, 1.6, 6.6, stone, 0, 15.2);
    for (let x = -4; x <= 4; x += 0.8) block(g, 0.35, 0.7, 0.2, light, x, 15.6, 3.4);
    dome(g, 3, mat(stone), 0, 16.8, 0, { squash: 0.7, ribs: 12 });
    drum(g, 0.2, 0.3, 1.6, GOLD, 0, 18.8);
  });
}

function victoriaTerminus() {
  return model((g) => {
    const stone = 0xc4a27a;
    const light = 0xe3cfa8;
    const tile = 0x9a4b3a;
    block(g, 28, 9, 8, stone, 0, 0, -1);
    arcade(g, 28, 4, 13, light, 0, 0.2, 4.2);
    windows(g, { y: 5, z: 3.02, width: 27, height: 4, cols: 17, rows: 1, frame: light });
    gable(g, 28, 3, 8, tile, 0, 9, -1);
    for (const x of [-14, 14]) {
      block(g, 6, 13, 9, stone, x, 0, 0);
      windows(g, { x, y: 4.6, z: 4.52, width: 5, height: 8, cols: 3, rows: 2, frame: light });
      pyramid(g, 6.4, 6, 9.4, tile, x, 13);
      for (const dx of [-3, 3]) {
        drum(g, 0.6, 0.6, 15, light, x + dx, 0, 4.4, 8);
        spire(g, 0.8, 3, tile, x + dx, 15, 4.4, 8);
      }
    }
    // central tower and ribbed dome
    block(g, 8, 15, 8, stone, 0, 0, 1);
    windows(g, { y: 8, z: 5.02, width: 7, height: 6, cols: 4, rows: 1, frame: light });
    clockFace(g, 1.3, 0, 7, 5.1);
    block(g, 8.8, 0.7, 8.8, light, 0, 15, 1);
    for (const x of [-4, 4]) for (const z of [-3, 5]) { drum(g, 0.5, 0.5, 4, light, x, 15.7, z, 8); spire(g, 0.65, 2.4, tile, x, 19.7, z, 8); }
    drum(g, 3.6, 3.8, 3.4, light, 0, 15.7, 1, 8);
    dome(g, 3.6, mat(0xb7a384), 0, 19.1, 1, { squash: 1.3, ribs: 8 });
    drum(g, 0.5, 0.7, 2.2, light, 0, 23.6, 1, 8);
    ball(g, 0.5, GOLD, 0, 26.4, 1);
  });
}

function tajHotel() {
  return model((g) => {
    const wall = 0xcbb9a0;
    const red = 0xa8483a;
    const trim = 0xf2e8d5;
    block(g, 24, 12, 8, wall);
    windows(g, { y: 1, z: 4.02, width: 23, height: 10.6, cols: 15, rows: 4, frame: trim });
    windows(g, { x: 12.02, y: 1, z: 0, width: 7, height: 10.6, cols: 4, rows: 4, turn: Math.PI / 2, frame: trim });
    for (let y = 3.6; y < 12; y += 2.65) block(g, 24.4, 0.2, 8.6, trim, 0, y);
    gable(g, 24, 2, 8.2, red, 0, 12);
    for (const x of [-12, 12]) {
      for (const z of [-4, 4]) {
        drum(g, 1.7, 1.7, 14, wall, x, 0, z, 12);
        drum(g, 2, 2, 0.4, trim, x, 14, z, 12);
        onionDome(g, 1.7, mat(red), x, 14.4, z);
      }
    }
    block(g, 8, 3.6, 8.4, wall, 0, 12);
    drum(g, 3.8, 4, 1.6, trim, 0, 15.6);
    dome(g, 3.8, mat(red), 0, 17.2, 0, { squash: 1.15, ribs: 14 });
    drum(g, 0.6, 0.8, 1.8, trim, 0, 21.4, 0, 8);
    ball(g, 0.45, GOLD, 0, 23.6);
  });
}

function seaLink() {
  return model((g) => {
    const concrete = 0xdedbd2;
    block(g, 110, 0.7, 4, concrete, 0, 3.2);
    block(g, 110, 0.12, 3.2, 0x5f6266, 0, 3.9);
    for (let x = -52; x <= 52; x += 8) block(g, 1, 3.2, 2.4, concrete, x, 0);
    for (const tx of [-18, 18]) {
      // diamond-shaped pylons
      for (const s of [-1, 1]) {
        path(g, [[tx, 0, s * 1.6], [tx, 8, s * 3.4], [tx, 22, s * 0.5], [tx, 28, s * 0.4]], 0.65, concrete);
        for (let i = 1; i <= 10; i++) {
          for (const dir of [-1, 1]) strut(g, [tx, 17 + i * 0.95, s * 0.7], [tx + dir * i * 1.7, 4, s * 1.8], 0.06, 0xf5f1e6, 4);
        }
      }
      block(g, 1.4, 1, 7.4, concrete, tx, 7.4);
    }
  });
}

// ---------- Bangalore ----------

function vidhanaSoudha() {
  return model((g) => {
    const granite = 0xe4dac4;
    const light = 0xf3ecdb;
    steps(g, 36, 17, 5, 0xc4baa4, 0, 0, 0);
    block(g, 32, 9, 9, granite, 0, 1.7, -1.5);
    windows(g, { y: 2.4, z: 3.02, width: 31, height: 7.6, cols: 17, rows: 3, frame: light });
    colonnade(g, { from: -7, to: 7, count: 10, y: 1.7, z: 5, h: 8.6, r: 0.42, m: light });
    block(g, 16, 1, 3.4, light, 0, 10.3, 4.4);
    pediment(g, 16, 2.6, 3, granite, 0, 11.3, 4.4);
    block(g, 33, 0.8, 10.4, light, 0, 10.7, -1.5);
    for (let x = -16; x <= 16; x += 1) block(g, 0.45, 0.8, 0.45, light, x, 11.5, 3.4);
    block(g, 10, 3, 8, granite, 0, 11.5, -1.5);
    arcade(g, 10, 2.8, 5, light, 0, 11.6, 3.4);
    drum(g, 4.4, 4.6, 2.8, granite, 0, 14.5, -1);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      drum(g, 0.24, 0.24, 2.6, light, Math.cos(a) * 4.55, 14.6, -1 + Math.sin(a) * 4.55, 8);
    }
    onionDome(g, 4, mat(light), 0, 17.3, -1);
    for (const x of [-14.2, -8.6, 8.6, 14.2]) chhatri(g, Math.abs(x) > 10 ? 1.6 : 1.1, mat(light), x, 11.5, -1);
  });
}

function glassHouse() {
  return model((g) => {
    const white = 0xf4f4ee;
    const vault = (w, r, x, y, z, turn = 0) => {
      const bay = new THREE.Group();
      bay.position.set(x, y, z);
      bay.rotation.y = turn;
      put(bay, new THREE.CylinderGeometry(r, r, w, 24, 1, false, 0, Math.PI).rotateZ(Math.PI / 2), glass);
      for (let i = 0; i <= w; i += w / 8) {
        put(bay, new THREE.TorusGeometry(r + 0.05, 0.14, 6, 24, Math.PI), white, i - w / 2, 0, 0).rotation.y = Math.PI / 2;
      }
      for (let k = 1; k < 6; k++) {
        const a = (k / 6) * Math.PI;
        strut(bay, [-w / 2, Math.sin(a) * r, Math.cos(a) * r], [w / 2, Math.sin(a) * r, Math.cos(a) * r], 0.08, white);
      }
      g.add(bay);
    };
    block(g, 22, 0.6, 14, 0xc9c0aa);
    for (let x = -10; x <= 10; x += 2) for (const z of [-3.6, 3.6]) block(g, 0.3, 3, 0.3, white, x, 0.6, z);
    block(g, 20, 2.8, 7, glass, 0, 0.6);
    vault(20, 3.7, 0, 3.5, 0);
    vault(12, 3.4, 0, 3.5, 0, Math.PI / 2);
    dome(g, 2.2, glass, 0, 6.6, 0, { ribs: 12, ribColor: white });
    spire(g, 0.3, 2.4, white, 0, 8.6);
  });
}

function ubTower() {
  return model((g) => {
    block(g, 9, 34, 9, glass);
    for (let y = 0; y <= 34; y += 2) block(g, 9.3, 0.3, 9.3, 0xd8c9a6, 0, y);
    for (const x of [-4.5, 4.5]) for (const z of [-4.5, 4.5]) block(g, 0.9, 36, 0.9, 0xd8c9a6, x, 0, z);
    // domed crown, modelled on the Empire State style of the original
    block(g, 6.6, 4, 6.6, 0xd8c9a6, 0, 34);
    windowsAround(g, { y: 34.6, w: 6.6, d: 6.6, height: 2.8, cols: 4, rows: 1 });
    dome(g, 3.2, mat(0x8fa8a2), 0, 38, 0, { ribs: 8 });
    drum(g, 0.1, 0.35, 8, 0xe5e5e0, 0, 40.8);
  });
}

// ---------- Nagpur ----------

function deekshabhoomi() {
  return model((g) => {
    const white = 0xf4f2ea;
    const cream = 0xe4ddcb;
    steps(g, 30, 30, 3, 0xc9c2b0, 0, 0, 0);
    drum(g, 12, 12.4, 4, white, 0, 1, 0, 48);
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      archWindow(g, 1.1, 2.6, Math.cos(a) * 12.3, 1.6, Math.sin(a) * 12.3, { turn: Math.PI / 2 - a });
    }
    drum(g, 13, 13, 0.5, cream, 0, 5, 0, 48);
    drum(g, 9, 9, 4, white, 0, 5.5, 0, 48);
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      drum(g, 0.25, 0.25, 4, cream, Math.cos(a) * 9.6, 5.5, Math.sin(a) * 9.6, 8);
    }
    drum(g, 10, 10, 0.5, cream, 0, 9.5, 0, 48);
    dome(g, 9, mat(white), 0, 10, 0, { ribs: 24, ribColor: cream });
    block(g, 3.6, 1.8, 3.6, cream, 0, 18.7);
    for (let i = 0; i < 4; i++) drum(g, 1.6 - i * 0.35, 1.7 - i * 0.35, 0.5, GOLD, 0, 20.5 + i * 0.9);
    spire(g, 0.45, 3.6, GOLD, 0, 23.6);
    // the four gateways
    for (let i = 0; i < 4; i++) {
      const gate = new THREE.Group();
      gate.rotation.y = (i * Math.PI) / 2;
      for (const x of [-2.2, 2.2]) block(gate, 0.7, 6.4, 0.7, cream, x, 0.6, 15.5);
      for (const y of [4.8, 6, 7.2]) block(gate, 6.4, 0.45, 0.6, cream, 0, y, 15.5);
      ball(gate, 0.5, GOLD, 0, 8.2, 15.5);
      g.add(gate);
    }
  });
}

function zeroMile() {
  return model((g) => {
    const stone = 0xc4a584;
    steps(g, 11, 9, 3, stone, 0, 0, 0);
    drum(g, 0.7, 1.4, 11, stone, 0, 1, -1.5, 4);
    spire(g, 0.9, 2, stone, 0, 12, -1.5, 4);
    // the four horses beside the pillar
    for (const [x, turn] of [[-3, -0.4], [-1.1, -0.15], [1.1, 0.15], [3, 0.4]]) {
      const horse = new THREE.Group();
      horse.position.set(x, 1, 1.6);
      horse.rotation.y = turn;
      const coat = 0x8a5f45;
      put(horse, new THREE.CapsuleGeometry(0.55, 1.2, 6, 12).rotateX(Math.PI / 2), coat, 0, 2, 0);
      strut(horse, [0, 2.2, 0.7], [0, 3.5, 1.4], 0.28, coat, 8);
      block(horse, 0.45, 0.5, 1, coat, 0, 3.3, 1.7);
      for (const dx of [-0.35, 0.35]) {
        strut(horse, [dx, 2, -0.7], [dx, 0, -0.8], 0.15, coat);
        strut(horse, [dx, 2, 0.7], [dx, dx > 0 ? 0 : 1, dx > 0 ? 0.8 : 1.6], 0.15, coat);
      }
      strut(horse, [0, 2.3, -1], [0, 1.2, -1.7], 0.16, 0x3b2a20);
      g.add(horse);
    }
  });
}

function vidhanBhavan() {
  return model((g) => {
    const wall = 0xf0e6d2;
    const red = 0xa95a42;
    steps(g, 24, 11, 3, 0xc9bca0, 0, 0, 0);
    block(g, 21, 7.5, 7, wall, 0, 1, -1);
    windows(g, { y: 1.6, z: 2.52, width: 20, height: 6.6, cols: 11, rows: 2, frame: red });
    colonnade(g, { from: -3.6, to: 3.6, count: 5, y: 1, z: 4, h: 7.6, r: 0.45, m: wall });
    block(g, 9, 0.9, 3, red, 0, 8.6, 3.4);
    block(g, 22, 0.6, 8, red, 0, 8.5, -1);
    drum(g, 2.6, 2.8, 2, wall, 0, 9.1, -1);
    dome(g, 2.6, mat(wall), 0, 11.1, -1, { ribs: 10, ribColor: red });
    drum(g, 0.1, 0.1, 3, 0xdddddd, 0, 13.4, -1);
  });
}

// ---------- Pune ----------

function shaniwarWada() {
  return model((g) => {
    const stone = 0x9a8774;
    const cap = 0x7f6e5e;
    const wood = 0x5b3a29;
    const wall = (length, x, z, turn) => {
      const side = new THREE.Group();
      side.position.set(x, 0, z);
      side.rotation.y = turn;
      block(side, length, 6, 1.6, stone);
      block(side, length, 0.4, 2, cap, 0, 6);
      for (let i = -length / 2 + 0.8; i < length / 2; i += 1.7) block(side, 0.9, 1, 0.5, stone, i, 6.4, 0.6);
      g.add(side);
    };
    wall(28, 0, -11, Math.PI);
    wall(28, 0, 11, 0);
    wall(22, -14, 0, -Math.PI / 2);
    wall(22, 14, 0, Math.PI / 2);
    for (const x of [-14, 0, 14]) {
      for (const z of [-11, 11]) {
        if (x === 0 && z > 0) continue;
        drum(g, 2.7, 3.3, 8, stone, x, 0, z, 16);
        drum(g, 3, 3, 0.5, cap, x, 8, z, 16);
      }
    }
    // Delhi Darwaza, the spiked main gate
    for (const x of [-5, 5]) {
      drum(g, 3, 3.6, 11, stone, x, 0, 11.5, 16);
      drum(g, 3.3, 3.3, 0.6, cap, x, 11, 11.5, 16);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        block(g, 0.8, 1, 0.8, stone, x + Math.cos(a) * 2.9, 11.6, 11.5 + Math.sin(a) * 2.9);
      }
    }
    archedWall(g, 6.4, 10, 3, [{ x: 0, y: 0.1, w: 4, h: 7.4 }], stone, 0, 0, 11.6);
    block(g, 3.9, 6, 0.3, wood, 0, 0, 12);
    for (let y = 1.2; y < 5.5; y += 1) {
      for (let x = -1.5; x <= 1.5; x += 0.75) spire(g, 0.16, 0.6, 0x2f2a28, x, y, 12.35, 6).rotation.x = Math.PI / 2;
    }
    // wooden pavilion over the gate
    block(g, 9, 0.5, 4.4, wood, 0, 10, 11.4);
    for (let x = -4; x <= 4; x += 1.6) for (const z of [9.6, 13.2]) block(g, 0.3, 2.6, 0.3, wood, x, 10.5, z);
    block(g, 8, 2.4, 2.6, 0xe5d3b0, 0, 10.5, 11.4);
    windows(g, { y: 10.8, z: 12.72, width: 7.4, height: 2, cols: 5, rows: 1, frame: wood });
    pyramid(g, 10.4, 2.4, 5.6, 0xa4553c, 0, 13.1, 11.4);
    // gardens and foundations inside the walls
    block(g, 24, 0.3, 18, 0x7d9a58);
    block(g, 10, 1, 7, cap, 0, 0, -3);
    drum(g, 3, 3, 0.6, 0x6fa8bd, 7, 0.1, 4);
  });
}

function parvatiTemple() {
  return model((g) => {
    const white = 0xf2e6d0;
    const saffron = 0xd98a4b;
    block(g, 16, 2, 12, 0xa8957a, 0, -1);
    block(g, 9, 4, 6, white, -1, 1);
    arcade(g, 9, 3.4, 5, white, -1, 1, 4);
    for (let i = 0; i < 6; i++) drum(g, 2.4 - i * 0.37, 2.7 - i * 0.37, 1.2, saffron, -1, 5 + i * 1.2, 0, 8);
    onionDome(g, 0.8, mat(GOLD), -1, 12.2, 0);
    for (let i = 0; i < 3; i++) drum(g, 1.3 - i * 0.35, 1.5 - i * 0.35, 1, saffron, 5, 1 + i, 0, 8);
    spire(g, 0.5, 1.6, GOLD, 5, 4);
    drum(g, 0.08, 0.08, 6, 0x6e523b, 6.5, 1, 4);
    block(g, 2, 1.1, 0.1, 0xf28c28, 7.5, 5.8, 4);
  });
}

function agaKhanPalace() {
  return model((g) => {
    const cream = 0xf0dcae;
    const red = 0xb0614a;
    steps(g, 27, 12, 2, 0xc9bca0, 0, 0, 0);
    block(g, 23, 9, 6, cream, 0, 0.7, -2);
    arcade(g, 24, 4.2, 11, cream, 0, 0.7, 3);
    arcade(g, 24, 4, 11, cream, 0, 5.2, 3);
    block(g, 24.6, 0.4, 7.6, red, 0, 9.5, -1);
    for (let x = -11.5; x <= 11.5; x += 1.15) block(g, 0.35, 0.8, 0.35, cream, x, 9.9, 2.6);
    block(g, 7, 3, 5, cream, 0, 9.9, -1.5);
    windows(g, { y: 10.4, z: 1.02, width: 6, height: 2.3, cols: 4, rows: 1, frame: red });
    pyramid(g, 8, 2, 6, red, 0, 12.9, -1.5);
  });
}

// ---------- Chennai ----------

function gopuram() {
  return model((g) => {
    const tiers = [0xd9694f, 0x4f9d8f, 0xe5b84b, 0x7a8fc4, 0xd9789a, 0x6fae6a, 0xe08a45, 0x58a6b8];
    const trim = 0xf3e3c0;
    block(g, 15, 6, 10, 0xc9a37c);
    for (let x = -6.6; x <= 6.6; x += 1.2) block(g, 0.45, 6, 0.3, x % 2.4 ? 0xb5523f : trim, x, 0, 5.05);
    archWindow(g, 3.2, 4.8, 0, 0.1, 5.25, { frame: trim, fill: mat(DARK) });
    tiers.forEach((color, i) => {
      const w = 13.4 - i * 1.12;
      const d = 8.8 - i * 0.65;
      const y = 6 + i * 2.7;
      block(g, w, 2.3, d, color, 0, y);
      block(g, w + 0.9, 0.4, d + 0.9, trim, 0, y + 2.3);
      archWindow(g, 1, 1.7, 0, y + 0.2, d / 2 + 0.03, { frame: trim, fill: mat(DARK) });
      // rows of carved figures
      for (let x = -w / 2 + 0.5; x <= w / 2 - 0.4; x += 0.75) {
        if (Math.abs(x) < 1) continue;
        const figure = tiers[Math.abs(Math.round(x * 3) + i * 3) % tiers.length];
        for (const s of [-1, 1]) {
          block(g, 0.38, 0.9, 0.34, figure === color ? trim : figure, x, y + 0.2, s * (d / 2 + 0.2));
          ball(g, 0.2, trim, x, y + 1.35, s * (d / 2 + 0.22));
        }
      }
      for (const x of [-w / 2, w / 2]) onionDome(g, 0.42, mat(trim), x, y + 2.7, 0);
    });
    // barrel-shaped crown with golden pots
    const y = 6 + tiers.length * 2.7;
    put(g, new THREE.CylinderGeometry(1.7, 1.7, 5.4, 24).rotateZ(Math.PI / 2), 0xe5b84b, 0, y + 1.3);
    for (const x of [-2.75, 2.75]) put(g, new THREE.TorusGeometry(1.7, 0.3, 8, 24), 0xd9694f, x, y + 1.3).rotation.y = Math.PI / 2;
    for (const x of [-2, -1, 0, 1, 2]) {
      ball(g, 0.35, GOLD, x, y + 3.2);
      spire(g, 0.18, 1, GOLD, x, y + 3.4);
    }
    // temple tank with steps
    block(g, 12, 0.6, 8, 0xb9ad95, 0, 0, 11);
    block(g, 9, 0.2, 5.4, 0x4f93a8, 0, 0.55, 11);
  });
}

function lighthouse() {
  const g = model((t) => {
    drum(t, 3.4, 3.8, 1.4, 0xd8cfc0);
    for (let i = 0; i < 9; i++) drum(t, 2.1 - (i + 1) * 0.1, 2.1 - i * 0.1, 3, i % 2 ? 0xf4f0e8 : 0xc4473c, 0, 1.4 + i * 3);
    for (let y = 5; y < 26; y += 6) archWindow(t, 0.6, 1.2, 0, y, 2.15 - y * 0.034);
    drum(t, 2.1, 2.1, 0.4, 0x333b42, 0, 28.4);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      block(t, 0.1, 1, 0.1, 0x333b42, Math.cos(a) * 1.95, 28.8, Math.sin(a) * 1.95);
    }
    put(t, new THREE.TorusGeometry(1.95, 0.08, 6, 32), 0x333b42, 0, 29.8).rotation.x = Math.PI / 2;
    drum(t, 1.2, 1.2, 2.2, bright, 0, 28.8, 0, 16);
    dome(t, 1.5, mat(0xc4473c), 0, 31, 0);
    spire(t, 0.15, 1.6, 0x333b42, 0, 32.4);
  });
  const beam = new THREE.Mesh(
    new THREE.ConeGeometry(3.4, 42, 20, 1, true).rotateZ(Math.PI / 2).translate(21, 0, 0),
    new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
  );
  beam.position.y = 30;
  g.add(beam);
  return {
    object: g,
    update: (t, night) => {
      beam.rotation.y = t * 0.5;
      beam.material.opacity = night * 0.16;
    },
  };
}

function chennaiCentral() {
  return model((g) => {
    const brick = 0xb84a3a;
    const white = 0xf2ebdd;
    block(g, 26, 7.5, 7, brick);
    arcade(g, 26, 3.8, 12, white, 0, 0.2, 4.6);
    windows(g, { y: 4.4, z: 3.52, width: 25, height: 3, cols: 15, rows: 1, frame: white });
    block(g, 26.6, 0.5, 7.6, white, 0, 7.5);
    for (const x of [-12.5, -7, 7, 12.5]) {
      block(g, 3, 11, 3.4, brick, x, 0, 2);
      windows(g, { x, y: 7.6, z: 3.72, width: 2.2, height: 3, cols: 2, rows: 1, frame: white });
      block(g, 3.5, 0.4, 3.9, white, x, 11, 2);
      pyramid(g, 3.4, 3.4, 3.8, 0x7e3229, x, 11.4, 2);
    }
    block(g, 5, 19, 5, brick, 0, 0, 1.5);
    for (const y of [8, 12.4, 19]) block(g, 5.6, 0.45, 5.6, white, 0, y, 1.5);
    windows(g, { y: 8.8, z: 4.02, width: 4, height: 3.4, cols: 3, rows: 1, frame: white });
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      clockFace(g, 1.7, Math.sin(a) * 2.56, 16, 1.5 + Math.cos(a) * 2.56, a);
    }
    for (const x of [-2.4, 2.4]) for (const z of [-0.9, 3.9]) { drum(g, 0.45, 0.45, 2.4, white, x, 19.4, z, 8); spire(g, 0.6, 1.6, brick, x, 21.8, z, 8); }
    pyramid(g, 4.6, 5.4, 4.6, 0x7e3229, 0, 19.4, 1.5);
    spire(g, 0.2, 2.4, GOLD, 0, 24.4, 1.5);
  });
}

export const indore = () => [
  landmark('Rajwada Palace', rajwada(), 0, 0, { clear: [17, 9] }),
  landmark('Gandhi Hall Clock Tower', gandhiHall(), -30, 22, { clear: [11, 7] }),
  landmark('Lal Bagh Palace', lalBagh(), -28, -28, { clear: [15, 9] }),
];

export const mumbai = () => [
  landmark('Gateway of India', gatewayOfIndia(), 4, 30, { clear: [14, 8] }),
  landmark('Taj Mahal Palace Hotel', tajHotel(), 36, 26, { clear: [16, 8] }),
  landmark('Chhatrapati Shivaji Terminus', victoriaTerminus(), -26, -16, { clear: [20, 9] }),
  landmark('Bandra–Worli Sea Link', seaLink(), -18, 70),
];

export const bangalore = () => [
  landmark('Vidhana Soudha', vidhanaSoudha(), -2, -4, { clear: [20, 12] }),
  landmark('Lalbagh Glass House', glassHouse(), -28, 28, { clear: [15, 11] }),
  landmark('UB Tower', ubTower(), 34, -32, { clear: [8, 8] }),
];

export const nagpur = () => [
  landmark('Deekshabhoomi', deekshabhoomi(), -16, -8, { clear: [18, 18] }),
  landmark('Zero Mile Stone', zeroMile(), 14, 14, { clear: [7, 6] }),
  landmark('Vidhan Bhavan', vidhanBhavan(), 24, -26, { clear: [14, 8] }),
];

export const pune = () => [
  landmark('Shaniwar Wada', shaniwarWada(), -4, -6, { clear: [19, 18] }),
  landmark('Parvati Temple', parvatiTemple(), 40, -82, { onHill: true }),
  landmark('Aga Khan Palace', agaKhanPalace(), 34, 4, { clear: [15, 8] }),
];

export function chennai() {
  const light = lighthouse();
  return [
    landmark('Kapaleeshwarar Temple', gopuram(), -4, -8, { clear: [10, 18] }),
    landmark('Marina Lighthouse', light.object, 34, 30, { clear: [6, 6], update: light.update }),
    landmark('Chennai Central', chennaiCentral(), -34, 14, { clear: [15, 8] }),
  ];
}
