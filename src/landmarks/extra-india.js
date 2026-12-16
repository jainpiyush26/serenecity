// Later landmarks (to bring every city to twelve) for Indore, Mumbai, Bangalore, Nagpur, Pune and Chennai.
import * as THREE from 'three';
import { bright, put, block, drum, spire, ball, steps } from '../world/kit.js';
import { model, landmark } from './common.js';
import { tower, hall, stadium, temple, bridge, station, fort, GOLD } from './shapes.js';

function badaGanpati() {
  return model((g) => {
    const orange = 0xe8731f;
    steps(g, 14, 14, 3, 0xd8c6a4, 0, 0, 0);
    drum(g, 3.6, 4.6, 8, orange, 0, 1, 0, 14); // seated body
    ball(g, 2.6, orange, 0, 10.4); // head
    drum(g, 0.9, 1.1, 5, 0xe08a3a, 0, 9.6, 3.0, 8).rotation.x = -1.1; // trunk
    for (const s of [-1, 1]) {
      put(g, new THREE.SphereGeometry(1.8, 10, 8), 0xf0a45a, s * 3.2, 10.6, 0.3).scale.set(0.35, 1, 0.9);
      ball(g, 0.4, bright, s * 1.1, 11.2, 2.3);
    }
    drum(g, 0.2, 2.2, 3, GOLD, 0, 12.4, 0, 12); // crown
    ball(g, 0.3, GOLD, 0, 15.6);
  });
}

function dhobiGhat() {
  return model((g) => {
    block(g, 26, 0.2, 20, 0xb9b09a);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) {
      block(g, 3.2, 0.5, 1.7, 0x8aa0a8, -11.2 + i * 4.4, 0.2, -8.4 + j * 2.4);
      block(g, 3.0, 0.1, 1.5, j % 2 ? 0x4f86a6 : 0x6f9fb5, -11.2 + i * 4.4, 0.7, -8.4 + j * 2.4);
    }
    for (let i = 0; i < 6; i++) block(g, 0.12, 2.4, 20, i % 2 ? 0xf2efe6 : 0xd35f4a, -12.5 + i * 5, 0.7, 0).scale.z = 0.02;
    block(g, 3, 5, 3, 0xc9a27a, 13.5, 0, 0);
  });
}

function windmill() {
  return model((g) => {
    drum(g, 2, 3.6, 12, 0xeee8da, 0, 0, 0, 12);
    spire(g, 2.8, 3.4, 0x6a5a48, 0, 12, 0, 12);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + 0.4;
      const mx = Math.sin(a) * 4.6;
      const my = 11 + Math.cos(a) * 4.6;
      put(g, new THREE.BoxGeometry(1.7, 8, 0.1), 0xf2ecd9, mx, my, 3.6).rotation.z = -a;
      put(g, new THREE.BoxGeometry(0.25, 9.4, 0.18), 0x7a5a3c, Math.sin(a) * 4.7, 11 + Math.cos(a) * 4.7, 3.5).rotation.z = -a;
    }
    ball(g, 0.6, 0x5a4a3a, 0, 11, 3.5);
    block(g, 2, 3, 1.2, 0x7a5a3c, 0, 0, 3.4);
  });
}

export const extraIndia = {
  indore: () => [
    landmark('Annapurna Temple', temple({ color: 0xf4e2c9, spireColor: 0xe8c58a, tiers: 6, spireH: 12 }), 46, 10, { clear: [10, 10] }),
    landmark('Central Museum', hall({ w: 22, d: 9, h: 6, color: 0xe3cfa4, roof: 'hip', roofColor: 0x9a5a42, portico: 8 }), 28, -8, { clear: [12, 7] }),
    landmark('IIM Indore', hall({ w: 30, d: 9, h: 7, color: 0xc98f6f, wings: 6, rows: 2 }), -60, -52, { clear: [16, 8] }),
    landmark('Bada Ganpati', badaGanpati(), -62, -30, { clear: [9, 9] }),
    landmark('Holkar Stadium', stadium({ r: 11, color: 0xe2ddd0 }), 52, -48, { clear: [18, 14] }),
    landmark('Indore Junction', station({ w: 34, color: 0xd9a27a }), -4, -50, { clear: [18, 7] }),
  ],
  mumbai: () => [
    landmark('Bombay High Court', hall({ w: 34, d: 9, h: 7, color: 0xa9a393, roof: 'flat', towerH: 14, towerColor: 0xa9a393, cornerTowers: 4 }), -8, -36, { clear: [18, 7] }),
    landmark('BSE Tower', tower({ w: 8, d: 8, h: 46, body: 0xb8c4c9, bands: 4, crown: 0xd8dde0, mast: 5 }), 24, -30, { clear: [7, 7] }),
    landmark('Wankhede Stadium', stadium({ r: 11, stretch: 1.1, color: 0xd2d6d9, roof: 0x3d6fa8 }), -46, -46, { clear: [16, 14] }),
    landmark('Siddhivinayak Temple', temple({ color: 0xf0d9b5, spireColor: 0xd9a53a, tiers: 6, spireH: 10 }), 54, -26, { clear: [10, 10] }),
    landmark('Dhobi Ghat', dhobiGhat(), 56, 2, { clear: [14, 11] }),
  ],
  bangalore: () => [
    landmark('Attara Kacheri', hall({ w: 30, d: 10, h: 8, color: 0xb5433a, roof: 'flat', portico: 10 }), 24, -8, { clear: [16, 8] }),
    landmark('St. Mark’s Cathedral', hall({ w: 18, d: 12, h: 8, color: 0xe6dcc4, domeR: 4, portico: 8 }), -30, 6, { clear: [11, 8] }),
    landmark('Bull Temple', temple({ color: 0xcdb79a, spireColor: 0xb89a6c, tiers: 5, spireH: 8, w: 8 }), 54, -8, { clear: [9, 9] }),
    landmark('Chinnaswamy Stadium', stadium({ r: 11, color: 0xdadde0, roof: 0xc4473c }), -48, -52, { clear: [17, 14] }),
    landmark('Visvesvaraya Museum', hall({ w: 24, d: 9, h: 7, color: 0xe8d9b8, cornerTowers: 2, portico: 8 }), 38, 8, { clear: [13, 7] }),
    landmark('Tipu’s Fort Gate', fort({ size: 12, h: 5, color: 0xb8825a }), -62, 10, { clear: [9, 9] }),
  ],
  nagpur: () => [
    landmark('Ramtek Temple', temple({ color: 0xc5663f, spireColor: 0xe8a35a, tiers: 6, spireH: 10 }), -40, -84, { onHill: true }),
    landmark('Raman Science Centre', hall({ w: 16, d: 10, h: 5, color: 0xe6e0d4, domeR: 6, domeColor: 0xe9edf0 }), -56, -30, { clear: [11, 9] }),
    landmark('Nagpur Railway Station', station({ w: 36, color: 0xc9795a }), 18, -48, { clear: [19, 7] }),
    landmark('Nagpur High Court', hall({ w: 30, d: 10, h: 8, color: 0xb56a4a, towerH: 10, clock: true, towerRoof: 'dome' }), 54, -30, { clear: [16, 8] }),
    landmark('VCA Stadium', stadium({ r: 12, color: 0xdcd8cc, roof: 0xe8731f }), -24, -58, { clear: [18, 15] }),
    landmark('Telangkhedi Hanuman Temple', temple({ color: 0xf08a3a, spireColor: 0xf4d58a, tiers: 5, spireH: 8, w: 7 }), -28, 42, { clear: [9, 9] }),
  ],
  pune: () => [
    landmark('Pune Railway Station', station({ w: 32, color: 0xd9b38a }), 8, -44, { clear: [17, 7] }),
    landmark('Vishrambaug Wada', hall({ w: 26, d: 12, h: 9, color: 0xc39a6b, roof: 'gable', roofColor: 0x7a4a36, rows: 3 }), -30, -34, { clear: [14, 8] }),
    landmark('Fergusson College', hall({ w: 28, d: 9, h: 7, color: 0xa8523f, towerH: 11, clock: true, wings: 5 }), -66, -24, { clear: [15, 8] }),
    landmark('Shinde Chhatri', temple({ color: 0xf2dfc0, spireColor: 0xe5c48a, tiers: 4, spireH: 7 }), 56, -20, { clear: [9, 9] }),
    landmark('Sambhaji Bridge', bridge({ len: 26, width: 7, arches: 4, archColor: 0xc9bfa6 }), -20, 20.5, { clear: [6, 15] }),
    landmark('Sarasbaug Ganpati Temple', temple({ color: 0xf5e6d0, spireColor: 0xe5b56a, w: 7, tiers: 4, spireH: 6 }), 56, 10, { clear: [8, 8] }),
  ],
  chennai: () => [
    landmark('Madras High Court', hall({ w: 34, d: 10, h: 9, color: 0xc9684a, domeR: 3.5, towerH: 12, towerRoof: 'dome', cornerTowers: 2 }), -18, 30, { clear: [18, 7] }),
    landmark('Fort St. George', fort({ size: 22, color: 0xd8c7a0, trim: 0xf0e6d0, roof: 0x8a7d60, inner: 8 }), 56, 6, { clear: [13, 13] }),
    landmark('Government Museum', hall({ w: 26, d: 10, h: 8, color: 0xc5584a, domeR: 4, domeColor: 0xe2d6b8, portico: 10 }), -14, -42, { clear: [14, 8] }),
    landmark('M. A. Chidambaram Stadium', stadium({ r: 11, color: 0xe3e0d6, roof: 0x2f5fa0 }), -64, 0, { clear: [17, 13] }),
    landmark('Ashtalakshmi Temple', temple({ color: 0xf7efe2, spireColor: 0xe58a5a, tiers: 5, spireH: 8, w: 7 }), 62, 30, { clear: [8, 8] }),
    landmark('Anna Centenary Library', tower({ w: 14, d: 12, h: 30, bands: 5, trim: 0xe6e9ea, step: 3 }), 24, -44, { clear: [9, 8] }),
  ],
};
