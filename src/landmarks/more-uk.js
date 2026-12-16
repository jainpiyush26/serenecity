// Further landmarks for London and Milton Keynes.
import * as THREE from 'three';
import { mat, glass, bright, put, block, drum, spire, ball, pyramid, gable, strut, path, dome, archWindow, windows, windowsAround, colonnade, pediment, steps, clockFace } from '../world/kit.js';
import { model, landmark } from './common.js';

const GOLD = 0xd9ab36;

// ---------- London ----------

function buckinghamPalace() {
  return model((g) => {
    const stone = 0xe6dcc4;
    const trim = 0xf5eedc;
    block(g, 32, 0.4, 16, 0xc9a58a);
    block(g, 30, 8, 7, stone, 0, 0.4, -3);
    windows(g, { y: 1, z: 0.52, width: 29, height: 7, cols: 19, rows: 3, frame: trim });
    for (const x of [-13, 13]) {
      block(g, 5, 9, 9, stone, x, 0.4, -2.6);
      windows(g, { x, y: 1, z: 1.92, width: 4.4, height: 7.6, cols: 3, rows: 3, frame: trim });
      block(g, 5.5, 0.4, 9.5, trim, x, 9.4, -2.6);
    }
    colonnade(g, { from: -4, to: 4, count: 6, y: 3.2, z: 1.2, h: 5.2, r: 0.32, m: trim });
    block(g, 9.6, 3, 1.8, stone, 0, 0.4, 1);
    pediment(g, 9.8, 2, 1.6, trim, 0, 8.4, 1);
    block(g, 5, 0.25, 1.2, trim, 0, 3.4, 2.4); // the balcony
    block(g, 30.6, 0.4, 7.6, trim, 0, 8.4, -3);
    drum(g, 0.08, 0.08, 4.5, 0xdddddd, 0, 10, -3);
    block(g, 2.4, 1.4, 0.1, 0xc8102e, 1.3, 13, -3);
    // gates and railings
    for (let x = -15; x <= 15; x += 0.9) if (Math.abs(x) > 1.6) block(g, 0.12, 1.8, 0.12, 0x23262b, x, 0.4, 7.4);
    for (const x of [-15, -1.8, 1.8, 15]) {
      block(g, 0.8, 2.8, 0.8, trim, x, 0.4, 7.4);
      ball(g, 0.35, GOLD, x, 3.5, 7.4);
    }
    // Victoria Memorial
    drum(g, 2.6, 3, 1, trim, 0, 0.4, 5);
    drum(g, 0.8, 1.2, 3.6, trim, 0, 1.4, 5, 12);
    ball(g, 0.6, GOLD, 0, 5.6, 5);
    for (const s of [-1, 1]) strut(g, [0, 5.6, 5], [s * 1.2, 6.4, 5], 0.16, GOLD);
  });
}

function nelsonsColumn() {
  return model((g) => {
    const stone = 0xd8d2c4;
    drum(g, 7.4, 7.4, 0.4, 0xbcb6a8, 0, 0, 0, 48);
    steps(g, 6, 6, 4, stone, 0, 0.4, 0);
    block(g, 3, 3, 3, stone, 0, 1.8);
    drum(g, 0.75, 1.05, 18, stone, 0, 4.8, 0, 16);
    block(g, 2.4, 0.9, 2.4, 0x8d877a, 0, 22.8);
    // the admiral
    drum(g, 0.35, 0.65, 2.4, 0x77716a, 0, 23.7, 0, 10);
    ball(g, 0.42, 0x77716a, 0, 26.5);
    block(g, 0.9, 0.22, 0.4, 0x77716a, 0, 26.8);
    // four bronze lions and two fountains
    for (const x of [-3.6, 3.6]) {
      for (const z of [-3, 3]) {
        const bronze = 0x4a4438;
        block(g, 2.4, 0.5, 1.2, stone, x, 0.4, z);
        put(g, new THREE.CapsuleGeometry(0.42, 1.1, 6, 10).rotateZ(Math.PI / 2), bronze, x, 1.35, z);
        ball(g, 0.5, bronze, x + Math.sign(x) * 0.9, 1.9, z);
      }
    }
    for (const z of [-5.4, 5.4]) {
      drum(g, 1.7, 1.7, 0.7, stone, 0, 0.4, z);
      drum(g, 1.4, 1.4, 0.15, 0x6fb4cc, 0, 1.05, z);
      spire(g, 0.25, 2.2, 0xcfeaf2, 0, 1.1, z, 8);
    }
  });
}

function towerOfLondon() {
  return model((g) => {
    const stone = 0xded5c0;
    const wall = 0xb3a78e;
    const crenel = (length, x, z, turn, y) => {
      const side = new THREE.Group();
      side.position.set(x, y, z);
      side.rotation.y = turn;
      for (let i = -length / 2 + 0.5; i < length / 2; i += 1.3) block(side, 0.65, 0.7, 0.5, wall, i);
      g.add(side);
    };
    block(g, 22, 0.3, 19, 0x7f9a58);
    for (const z of [-9, 9]) {
      block(g, 20, 3.4, 1, wall, 0, 0, z);
      crenel(20, 0, z, 0, 3.4);
    }
    for (const x of [-10, 10]) {
      block(g, 1, 3.4, 18, wall, x, 0, 0);
      crenel(18, x, 0, Math.PI / 2, 3.4);
      for (const z of [-9, 9]) {
        drum(g, 1.7, 2, 5.4, wall, x, 0, z, 12);
        spire(g, 2, 1.8, 0x59636a, x, 5.4, z, 12);
      }
    }
    // the White Tower with its four turrets
    block(g, 10, 10, 9, stone);
    windowsAround(g, { y: 2, w: 10, d: 9, height: 7, cols: 5, rows: 3 });
    for (let i = -4; i <= 4; i += 1.6) for (const z of [-4.5, 4.5]) block(g, 0.8, 0.8, 0.5, stone, i, 10, z);
    for (const x of [-5, 5]) {
      for (const z of [-4.5, 4.5]) {
        drum(g, 1.2, 1.2, 13, stone, x, 0, z, 12);
        dome(g, 1.25, mat(0x59636a), x, 13, z, { squash: 1.5 });
        drum(g, 0.07, 0.07, 1.4, GOLD, x, 14.7, z, 6);
      }
    }
  });
}

function btTower() {
  return model((g) => {
    block(g, 8, 2, 8, 0x9aa0a4);
    drum(g, 1.7, 1.7, 36, 0xb7bec2, 0, 2);
    for (let y = 4; y < 26; y += 1.5) drum(g, 2.3, 2.3, 0.8, glass, 0, y);
    // ring galleries near the top
    for (const [y, r] of [[27, 2.9], [29, 3.4], [31, 3.4], [33, 2.6]]) {
      drum(g, r, r, 1, glass, 0, y);
      drum(g, r + 0.15, r + 0.15, 0.3, 0xe4e8ea, 0, y + 1);
    }
    drum(g, 3, 3, 1.6, 0xd8467a, 0, 35); // the wraparound screen
    drum(g, 1.2, 1.4, 3, 0xb7bec2, 0, 38);
    drum(g, 0.12, 0.3, 7, 0xc4473c, 0, 41, 0, 8);
    ball(g, 0.25, bright, 0, 48.2);
  });
}

// ---------- Milton Keynes ----------

function stadiumMK() {
  return model((g) => {
    block(g, 22, 0.4, 14, 0x4f9a4a);
    for (const x of [-10.6, 0, 10.6]) block(g, 0.18, 0.05, 13.4, 0xf2f2ee, x, 0.4);
    for (const z of [-6.7, 6.7]) block(g, 21.4, 0.05, 0.18, 0xf2f2ee, 0, 0.4, z);
    put(g, new THREE.TorusGeometry(2.4, 0.1, 6, 40), 0xf2f2ee, 0, 0.45).rotation.x = Math.PI / 2;
    // tiered red seating on all four sides, under a silver roof
    for (let side = 0; side < 4; side++) {
      const long = side % 2 === 0;
      const stand = new THREE.Group();
      stand.rotation.y = (side * Math.PI) / 2;
      const out = long ? 7.6 : 11.6;
      const span = long ? 22 : 14;
      for (let i = 0; i < 4; i++) block(stand, span + i * 1.8, 1.1 + i * 1.1, 1, i % 2 ? 0xb8352f : 0xd0433c, 0, 0, out + i);
      block(stand, span + 8, 5.4, 0.6, 0xd7dde0, 0, 0, out + 4);
      block(stand, span + 8, 0.3, 4, 0xeef1f2, 0, 6.8, out + 2.6);
      for (let x = -span / 2; x <= span / 2; x += span / 5) strut(stand, [x, 5.4, out + 4], [x, 6.9, out + 1], 0.12, 0x8f979c);
      g.add(stand);
    }
    for (const x of [-15.5, 15.5]) {
      for (const z of [-11.5, 11.5]) {
        drum(g, 0.18, 0.3, 12, 0x9aa0a4, x, 0, z, 8);
        block(g, 1.8, 1, 0.4, bright, x, 12, z).rotation.y = Math.atan2(x, z);
      }
    }
  });
}

function bletchleyPark() {
  return model((g) => {
    const brick = 0xa85a44;
    const stone = 0xe2d5bb;
    const copper = 0x6f9c8a;
    block(g, 26, 0.3, 13, 0x86b35f);
    block(g, 20, 6, 6, brick, 0, 0, -1);
    windows(g, { y: 0.8, z: 2.02, width: 19, height: 5, cols: 11, rows: 2, frame: stone });
    gable(g, 20, 2.4, 6.4, 0x5b5f66, 0, 6, -1);
    // mismatched gables and bays across the front
    for (const [x, w, h] of [[-7.5, 4.6, 7], [0.5, 3.6, 8], [7, 5, 6.4]]) {
      block(g, w, h, 2.4, brick, x, 0, 2.4);
      windows(g, { x, y: 0.8, z: 3.62, width: w - 0.8, height: h - 1.4, cols: 2, rows: 2, frame: stone });
      pediment(g, w + 0.5, w * 0.42, 2.6, stone, x, h, 2.4);
    }
    archWindow(g, 1.8, 3, -3.4, 0.1, 2.1, { frame: stone, fill: mat(0x3d2a22) });
    // the green copper dome
    drum(g, 1.9, 1.9, 8.6, brick, -10.5, 0, 0.6, 16);
    dome(g, 2, mat(copper), -10.5, 8.6, 0.6, { squash: 1.2, ribs: 8 });
    spire(g, 0.2, 1.4, GOLD, -10.5, 10.8, 0.6, 8);
    for (const x of [-5, -1, 4, 9]) block(g, 0.8, 3, 0.8, brick, x, 7, -1.5);
  });
}

function peacePagoda() {
  return model((g) => {
    const white = 0xf6f4ee;
    steps(g, 17, 17, 4, 0xcfc8b8, 0, 0, 0);
    drum(g, 5.6, 6, 2.4, white, 0, 1.4);
    drum(g, 5, 5, 0.5, GOLD, 0, 3.8);
    dome(g, 5, mat(white), 0, 4.3);
    block(g, 2.8, 1.4, 2.8, white, 0, 9);
    for (let i = 0; i < 6; i++) drum(g, 1.5 - i * 0.2, 1.6 - i * 0.2, 0.35, GOLD, 0, 10.4 + i * 0.7);
    drum(g, 0.1, 0.1, 2.6, GOLD, 0, 14.2, 0, 8);
    ball(g, 0.4, GOLD, 0, 17);
    // golden figures in niches on four sides
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const x = Math.sin(a) * 5.7;
      const z = Math.cos(a) * 5.7;
      block(g, 2.2, 3, 0.8, white, x, 2.2, z).rotation.y = a;
      ball(g, 0.6, GOLD, x * 1.09, 3.2, z * 1.09);
      ball(g, 0.35, GOLD, x * 1.09, 4.1, z * 1.09);
    }
  });
}

export const moreUk = {
  london: () => [
    landmark('Buckingham Palace', buckinghamPalace(), -34, -30, { clear: [18, 10] }),
    landmark('Nelson’s Column', nelsonsColumn(), -4, -23, { clear: [8, 8] }),
    landmark('Tower of London', towerOfLondon(), 73, 6, { clear: [13, 12] }),
    landmark('BT Tower', btTower(), 46, -48, { clear: [6, 6] }),
  ],
  miltonkeynes: () => [
    landmark('Stadium MK', stadiumMK(), -46, -28, { clear: [18, 14] }),
    landmark('Bletchley Park', bletchleyPark(), 48, -2, { clear: [14, 8] }),
    landmark('Peace Pagoda', peacePagoda(), 68, 36, { clear: [10, 10] }),
  ],
};
