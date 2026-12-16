// Further landmarks for Montreal, Toronto, Vancouver and San Jose.
import * as THREE from 'three';
import { mat, glass, bright, put, block, drum, spire, ball, pyramid, gable, strut, path, dome, archWindow, windows, windowsAround, colonnade, pediment, steps, clockFace, bake } from '../world/kit.js';
import { model, landmark } from './common.js';

// ---------- Montreal ----------

function bonsecoursMarket() {
  return model((g) => {
    const stone = 0xd5cdbb;
    const tin = 0xb8c4ca;
    block(g, 28, 6, 7, stone);
    windows(g, { y: 0.6, z: 3.52, width: 27, height: 5, cols: 19, rows: 2, frame: 0xf0e9d8 });
    gable(g, 28, 1.8, 7.4, tin, 0, 6);
    for (const x of [-12.5, 12.5]) {
      block(g, 4, 7.4, 8, stone, x);
      gable(g, 8.4, 1.8, 4.4, tin, x, 7.4).rotation.y += Math.PI / 2;
    }
    colonnade(g, { from: -3, to: 3, count: 6, y: 0, z: 4.8, h: 5.6, r: 0.3, m: 0xf0e9d8 });
    pediment(g, 7.4, 1.8, 2, stone, 0, 5.8, 4.4);
    // the silver dome
    block(g, 8, 8.4, 8, stone);
    drum(g, 3.4, 3.4, 3, stone, 0, 8.4, 0, 8);
    windowsAround(g, { y: 8.8, w: 5.6, d: 6.6, height: 2.2, cols: 3, rows: 1 });
    dome(g, 3.5, mat(tin), 0, 11.4, 0, { squash: 1.25, ribs: 8 });
    drum(g, 0.9, 0.9, 1.8, stone, 0, 15.4, 0, 8);
    dome(g, 1, mat(tin), 0, 17.2);
    spire(g, 0.15, 2, 0xd9ab36, 0, 18, 0, 8);
  });
}

function grandeRoue() {
  const g = new THREE.Group();
  const wheel = new THREE.Group();
  wheel.userData.dynamic = true;
  const R = 12;
  const hubY = 14.5;
  wheel.position.y = hubY;
  const white = 0xf2f4f5;
  for (const z of [-0.6, 0.6]) put(wheel, new THREE.TorusGeometry(R, 0.22, 8, 72), white, 0, 0, z);
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const c = Math.cos(a) * R;
    const s = Math.sin(a) * R;
    strut(wheel, [0, 0, 0], [c, s, i % 2 ? 0.6 : -0.6], 0.07, white);
    block(wheel, 1.3, 1.4, 1.6, glass, c * 1.1, s * 1.1 - 0.7);
    block(wheel, 1.4, 0.2, 1.7, white, c * 1.1, s * 1.1 + 0.7);
  }
  put(wheel, new THREE.SphereGeometry(1, 16, 12), 0xc8485a);
  bake(wheel);
  g.add(wheel);
  for (const x of [-6, 6]) for (const z of [-3.5, 3.5]) strut(g, [x, 0, z], [0, hubY, z * 0.4], 0.35, white, 10);
  block(g, 15, 0.8, 8, 0x8d9498);
  bake(g);
  return { object: g, update: (t) => (wheel.rotation.z = -t * 0.06) };
}

// Blocky capital letters for the rooftop sign, 3 wide by 5 tall.
const LETTERS = {
  F: ['111', '100', '110', '100', '100'], A: ['010', '101', '111', '101', '101'], R: ['110', '101', '110', '101', '101'],
  I: ['111', '010', '010', '010', '111'], N: ['101', '111', '111', '111', '101'], E: ['111', '100', '110', '100', '111'],
  V: ['101', '101', '101', '101', '010'], O: ['111', '101', '101', '101', '111'], S: ['111', '100', '111', '001', '111'],
};

function fiveRoses() {
  return model((g) => {
    const concrete = 0xbfb7a8;
    for (let x = -9; x <= 9; x += 3.6) for (const z of [-1.8, 1.8]) drum(g, 1.8, 1.8, 12, concrete, x, 0, z, 20);
    block(g, 23, 1, 8, 0x8f887b, 0, 12);
    block(g, 8, 6, 6, 0xa8503c, -14);
    windows(g, { x: -14, y: 0.8, z: 3.02, width: 7, height: 4.6, cols: 4, rows: 3 });
    const red = new THREE.MeshBasicMaterial({ color: 0xe8352c });
    const write = (word, y) => {
      const size = 0.46;
      const width = word.length * 4 * size - size;
      [...word].forEach((letter, k) => {
        LETTERS[letter]?.forEach((row, j) => {
          [...row].forEach((cell, i) => {
            if (cell === '1') block(g, size, size, 0.3, red, -width / 2 + (k * 4 + i) * size, y + (4 - j) * size, 1);
          });
        });
      });
      for (let x = -width / 2; x <= width / 2; x += 2.4) block(g, 0.12, 2.5, 0.12, 0x44484c, x, y - 0.2, 0.7);
    };
    write('FARINE', 16.4);
    write('FIVE ROSES', 13.4);
  });
}

// ---------- Toronto ----------

function casaLoma() {
  return model((g) => {
    const stone = 0xbcae96;
    const roof = 0xa84a38;
    block(g, 28, 0.4, 14, 0x7f9a58);
    block(g, 19, 7, 7, stone, 0, 0, -1);
    windows(g, { y: 0.8, z: 2.52, width: 18, height: 5.6, cols: 9, rows: 2, frame: 0xe8ddc4 });
    gable(g, 19, 3, 7.4, roof, 0, 7, -1);
    for (const [x, w] of [[-5, 4], [4.5, 5]]) {
      block(g, w, 9, 3, stone, x, 0, 2);
      windows(g, { x, y: 1, z: 3.52, width: w - 0.6, height: 7.4, cols: 2, rows: 3, frame: 0xe8ddc4 });
      gable(g, 3.4, 3, w + 0.4, roof, x, 9, 2).rotation.y += Math.PI / 2;
    }
    // round turret with a conical roof, and a square battlemented tower
    drum(g, 2.4, 2.6, 13, stone, -11, 0, 1, 20);
    windowsAround(g, { x: -11, y: 7, z: 1, w: 3.6, d: 4.9, height: 4.4, cols: 1, rows: 2 });
    drum(g, 2.8, 2.8, 0.5, 0xe8ddc4, -11, 13, 1);
    spire(g, 2.9, 5.4, roof, -11, 13.5, 1, 20);
    block(g, 5, 14, 5, stone, 11, 0, 0);
    windowsAround(g, { x: 11, y: 6, w: 5, d: 5, height: 7, cols: 2, rows: 3 });
    for (let i = -2; i <= 2; i += 1.3) {
      for (const s of [-2.4, 2.4]) {
        block(g, 0.7, 1, 0.5, stone, 11 + i, 14, s);
        block(g, 0.5, 1, 0.7, stone, 11 + s, 14, i);
      }
    }
    drum(g, 0.09, 0.09, 4, 0xdddddd, 11, 15, 0, 6);
    block(g, 2, 1.2, 0.1, 0xc8102e, 12.1, 17.8);
  });
}

function legislature() {
  return model((g) => {
    const sandstone = 0xbb7a68;
    const trim = 0xd9a692;
    const copper = 0x6f9c8a;
    steps(g, 30, 11, 3, 0xa8998a, 0, 0, 0);
    block(g, 28, 7, 7, sandstone, 0, 1, -1);
    windows(g, { y: 1.8, z: 2.52, width: 27, height: 5.6, cols: 17, rows: 2, frame: trim });
    gable(g, 28, 2.4, 7.4, copper, 0, 8, -1);
    block(g, 9, 11, 8.6, sandstone, 0, 1, 0);
    for (const x of [-2.6, 0, 2.6]) archWindow(g, 1.8, 4, x, 1.2, 4.32, { frame: trim, fill: mat(0x3d2a22) });
    windows(g, { y: 6.4, z: 4.32, width: 8, height: 4.6, cols: 5, rows: 1, frame: trim });
    put(g, new THREE.CircleGeometry(1.1, 24), glass, 0, 12.8, 4.36);
    pediment(g, 9.4, 3.6, 8.4, sandstone, 0, 12, 0);
    for (const x of [-5.4, 5.4]) {
      drum(g, 1.4, 1.4, 14, sandstone, x, 1, 3.4, 8);
      dome(g, 1.6, mat(copper), x, 15, 3.4, { squash: 1.5 });
      spire(g, 0.15, 1.5, 0xd9ab36, x, 17.2, 3.4, 8);
    }
    for (const x of [-13, 13]) {
      block(g, 5, 9.4, 8.4, sandstone, x, 1, -0.6);
      pyramid(g, 5.6, 3.6, 9, copper, x, 10.4, -0.6);
      windows(g, { x, y: 2, z: 3.62, width: 4.2, height: 7.4, cols: 3, rows: 3, frame: trim });
    }
  });
}

function romCrystal() {
  return model((g) => {
    const brick = 0xd8bc8c;
    block(g, 20, 8, 7, brick, 0, 0, -3);
    windows(g, { y: 0.8, z: 0.52, width: 19, height: 6.4, cols: 11, rows: 2, frame: 0xf0e4c8 });
    gable(g, 20, 2, 7.4, 0x8a5a44, 0, 8, -3);
    // jagged glass-and-aluminium crystals bursting out of the front
    const metal = new THREE.MeshPhongMaterial({ color: 0xc4d0d8, emissive: 0x141d24, shininess: 90, flatShading: true });
    [[-5, 4.4, 2, 6, 0.3, -0.35], [1, 5.6, 2.6, 7, -0.25, 0.3], [6, 3.6, 2, 5, 0.4, 0.45], [-1, 2.6, 4, 4, -0.5, -0.2]].forEach(([x, y, z, r, turn, tilt]) => {
      const shard = put(g, new THREE.OctahedronGeometry(r, 0), metal, x, y, z);
      shard.scale.set(0.75, 1.05, 0.6);
      shard.rotation.set(0.15, turn, tilt);
      const edges = new THREE.EdgesGeometry(shard.geometry).attributes.position;
      shard.updateMatrix();
      for (let i = 0; i < edges.count; i += 2) {
        const a = new THREE.Vector3().fromBufferAttribute(edges, i).applyMatrix4(shard.matrix);
        const b = new THREE.Vector3().fromBufferAttribute(edges, i + 1).applyMatrix4(shard.matrix);
        strut(g, a.toArray(), b.toArray(), 0.12, 0x56646e);
      }
    });
    archWindow(g, 2.4, 3, 3.6, 0.1, 5.4, { fill: glass });
  });
}

// ---------- Vancouver ----------

function bcPlace() {
  return model((g) => {
    drum(g, 12, 11, 6, 0xcfd4d6, 0, 0, 0, 48);
    drum(g, 11.6, 11.6, 1.4, glass, 0, 6);
    drum(g, 12.2, 12.2, 0.5, 0xe9edee, 0, 7.4, 0, 48);
    dome(g, 10.5, mat(0xf4f5f3), 0, 7.9, 0, { squash: 0.28, ribs: 24, ribColor: 0xb9c0c3 });
    // the crown of leaning masts and cables
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      const tip = [c * 14.4, 17, s * 14.4];
      strut(g, [c * 11.6, 0, s * 11.6], tip, 0.3, 0xf2f2ee, 8);
      strut(g, tip, [c * 5, 10.4, s * 5], 0.07, 0x8f979c, 4);
      strut(g, tip, [c * 11.8, 7.8, s * 11.8], 0.07, 0x8f979c, 4);
      ball(g, 0.3, bright, ...tip);
    }
  });
}

function steamClock() {
  const g = model((t) => {
    const bronze = 0x6e5a36;
    const gold = 0xc9a24a;
    drum(t, 3.6, 4, 0.4, 0xa89a86);
    block(t, 2.8, 0.8, 2.8, 0x3a332a, 0, 0.4);
    block(t, 1.8, 5.4, 1.8, glass, 0, 1.2);
    for (const x of [-0.95, 0.95]) for (const z of [-0.95, 0.95]) block(t, 0.28, 5.6, 0.28, bronze, x, 1.2, z);
    for (const y of [1.2, 3.8, 6.6]) block(t, 2.4, 0.3, 2.4, gold, 0, y);
    block(t, 2.8, 2.8, 2.8, bronze, 0, 6.9);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      clockFace(t, 1.1, Math.sin(a) * 1.45, 8.3, Math.cos(a) * 1.45, a);
    }
    block(t, 3.3, 0.35, 3.3, gold, 0, 9.7);
    pyramid(t, 2.8, 1.4, 2.8, bronze, 0, 10);
    for (const x of [-1.2, 1.2]) for (const z of [-1.2, 1.2]) ball(t, 0.3, gold, x, 10.5, z);
    drum(t, 0.2, 0.3, 1, gold, 0, 11.2, 0, 8);
  });
  // puffs of steam rising from the top
  const steam = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false });
  const puffs = Array.from({ length: 5 }, () => {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.6, 10, 8), steam);
    g.add(puff);
    return puff;
  });
  return {
    object: g,
    update: (t) =>
      puffs.forEach((p, i) => {
        const age = (t * 0.35 + i / puffs.length) % 1;
        p.position.set(Math.sin(age * 5 + i) * 0.4, 12.2 + age * 6, 0);
        p.scale.setScalar((0.4 + age * 1.8) * (1 - age ** 4));
      }),
  };
}

function marineBuilding() {
  return model((g) => {
    const brick = 0xd2ad7c;
    const trim = 0xf0dcb4;
    const sea = 0x4f9183;
    const tiers = [[10, 8, 14], [8, 6.6, 9], [6, 5.4, 7], [4, 3.6, 4]];
    let y = 0;
    for (const [w, d, h] of tiers) {
      block(g, w, h, d, brick, 0, y);
      windowsAround(g, { y: y + 0.6, w, d, height: h - 1.2, cols: Math.round(w / 1.6), rows: Math.round(h / 2) });
      for (let x = -w / 2; x <= w / 2; x += w / 4) for (const z of [-d / 2, d / 2]) block(g, 0.3, h + 0.6, 0.3, trim, x, y, z);
      y += h;
      block(g, w + 0.5, 0.45, d + 0.5, sea, 0, y);
    }
    archWindow(g, 3, 4.6, 0, 0.1, 4.2, { frame: sea, fill: mat(0x3a2c1c) });
    pyramid(g, 3.4, 3.6, 3, sea, 0, y + 0.4);
    spire(g, 0.15, 2, 0xd9ab36, 0, y + 3.8, 0, 8);
  });
}

// ---------- San Jose ----------

function sapCenter() {
  return model((g) => {
    const panel = 0xc9d2d8;
    block(g, 22, 7, 15, panel);
    for (let y = 1.2; y < 7; y += 2) block(g, 22.2, 0.8, 15.2, glass, 0, y);
    // curved roof
    const roof = put(g, new THREE.CylinderGeometry(7.8, 7.8, 22.6, 48, 1, false, 0, Math.PI).rotateZ(Math.PI / 2), 0x8fa3b0, 0, 7);
    roof.scale.y = 0.45;
    for (let x = -9; x <= 9; x += 3) {
      const rib = put(g, new THREE.TorusGeometry(7.85, 0.18, 6, 32, Math.PI), 0xeef1f2, x, 7);
      rib.rotation.y = Math.PI / 2;
      rib.scale.y = 0.45;
    }
    // glass entrance with its pointed canopy, in team teal
    block(g, 8, 8.4, 3, glass, 0, 0, 8);
    pediment(g, 10, 3, 3.6, 0x1f8a92, 0, 8.4, 8);
    for (const x of [-5, -2.5, 0, 2.5, 5]) drum(g, 0.2, 0.2, 8.4, 0xeef1f2, x, 0, 9.7, 8);
    for (const x of [-10, 10]) block(g, 2.4, 11, 2.4, 0x1f8a92, x, 0, 7);
  });
}

function winchesterHouse() {
  return model((g) => {
    const cream = 0xe9d9a8;
    const red = 0xa8483a;
    const green = 0x5b7a52;
    const white = 0xf6f0e0;
    block(g, 26, 0.3, 15, 0x86a860);
    // a rambling Victorian: wings of different heights and many gables
    [[-8, -1, 8, 5, 6], [0, -2, 9, 8, 7], [8, 0, 7, 6, 8], [-4, 3, 5, 4, 4], [5, 4, 4, 3.4, 3.4]].forEach(([x, z, w, h, d], i) => {
      block(g, w, h, d, cream, x, 0, z);
      windowsAround(g, { x, y: 0.6, z, w, d, height: h - 1, cols: Math.round(w / 1.8), rows: Math.max(1, Math.round(h / 2.8)), frame: white });
      if (i % 2) pyramid(g, w + 0.8, 3, d + 0.8, red, x, h, z);
      else gable(g, w + 0.6, 2.8, d + 0.6, red, x, h, z);
    });
    for (const [x, z, h] of [[-11.5, 2, 9], [3.5, 1.5, 12], [11, 2.6, 8]]) {
      drum(g, 1.5, 1.5, h, cream, x, 0, z, 8);
      for (let y = 2; y < h; y += 2.6) drum(g, 1.65, 1.65, 0.25, green, x, y, z, 8);
      windowsAround(g, { x, y: h - 2.4, z, w: 2.8, d: 2.8, height: 1.8, cols: 1, rows: 1, frame: white });
      spire(g, 2, 3.4, red, x, h, z, 8);
      ball(g, 0.25, 0xd9ab36, x, h + 3.6, z);
    }
    for (let x = -10; x <= 10; x += 1.6) drum(g, 0.14, 0.14, 2.2, white, x, 0, 6.4, 8);
    block(g, 21, 0.25, 1.8, green, 0, 2.2, 5.8);
  });
}

function techMuseum() {
  return model((g) => {
    const mango = 0xe99a3a;
    const azure = 0x3f86b8;
    block(g, 17, 8, 9, mango);
    windows(g, { y: 0.8, z: 4.52, width: 10, height: 5, cols: 5, rows: 2, frame: azure });
    block(g, 17.4, 0.6, 9.4, 0xf2e8d5, 0, 8);
    block(g, 4, 11, 10, mango, -6);
    pyramid(g, 4.6, 2, 10.6, azure, -6, 11);
    drum(g, 4, 4, 9, mango, 6, 0, 1.5);
    dome(g, 4, mat(azure), 6, 9, 1.5, { ribs: 14, ribColor: 0x8fc4e0 });
    colonnade(g, { from: -3, to: 2, count: 4, y: 0, z: 5.6, h: 4.4, r: 0.35, m: 0xf2e8d5 });
    block(g, 7, 0.5, 2, azure, -0.5, 4.4, 5.2);
  });
}

export const moreAmericas = {
  montreal() {
    const roue = grandeRoue();
    return [
      landmark('Bonsecours Market', bonsecoursMarket(), -34, 2, { clear: [15, 7] }),
      landmark('La Grande Roue', roue.object, -44, 48, { clear: [14, 8], update: roue.update }),
      landmark('Farine Five Roses Sign', fiveRoses(), -76, 38, { clear: [17, 6] }),
    ];
  },
  toronto: () => [
    landmark('Casa Loma', casaLoma(), -48, -22, { clear: [15, 9] }),
    landmark('Ontario Legislature', legislature(), 30, -28, { clear: [17, 8] }),
    landmark('Royal Ontario Museum', romCrystal(), -46, 18, { clear: [12, 9] }),
  ],
  vancouver() {
    const clock = steamClock();
    return [
      landmark('BC Place', bcPlace(), 32, -22, { clear: [16, 16] }),
      landmark('Gastown Steam Clock', clock.object, 10, 25, { clear: [5, 5], update: clock.update }),
      landmark('Marine Building', marineBuilding(), -40, 18, { clear: [7, 7] }),
    ];
  },
  sanjose: () => [
    landmark('SAP Center', sapCenter(), -48, -30, { clear: [13, 12] }),
    landmark('Winchester Mystery House', winchesterHouse(), 48, -10, { clear: [14, 9] }),
    landmark('The Tech Interactive', techMuseum(), -8, 30, { clear: [11, 8] }),
  ],
};
