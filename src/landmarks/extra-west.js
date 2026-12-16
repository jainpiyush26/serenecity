// Later landmarks (to bring every city to twelve) for Melbourne, London, Milton Keynes,
// San Jose, Toronto and Vancouver.
import * as THREE from 'three';
import { glass, put, block, drum, spire, ball, strut, colonnade } from '../world/kit.js';
import { model, landmark } from './common.js';
import { tower, hall, stadium, church, bridge, wheel } from './shapes.js';

function federationSquare() {
  return model((g) => {
    block(g, 30, 0.4, 20, 0xc9c2b2);
    const shards = [
      [-9, 4, 9, 8, 0xd6a56a, 0.2], [0, 6, 7, 10, 0x8fa4ad, -0.25], [9, 3, 8, 7, 0xa65d47, 0.3],
      [-6, -5, 8, 6, 0xcfd6d9, -0.15], [6, -5, 9, 7, 0x7f9a8a, 0.35],
    ];
    for (const [x, h, w, d, c, rot] of shards) {
      const m = block(g, w, h, d, c, x, 0.4, x * 0.1);
      m.rotation.y = rot;
      block(g, w * 0.7, 0.3, d * 0.7, glass, x, h + 0.4, x * 0.1).rotation.y = rot;
    }
    block(g, 5, 14, 5, 0xd8dcde, -13, 0.4, -6).rotation.y = 0.2;
  });
}

function artsSpire() {
  return model((g) => {
    block(g, 14, 3, 14, 0x9aa09e);
    drum(g, 4, 5, 5, 0x8a8f90, 0, 3, 0, 12);
    const apex = [0, 28, 0];
    for (const [x, z] of [[-2.2, -2.2], [2.2, -2.2], [-2.2, 2.2], [2.2, 2.2]]) strut(g, [x, 8, z], apex, 0.1, 0xd0d4d8, 4);
    for (let y = 11; y < 26; y += 3.4) {
      const s = 2.2 * (1 - (y - 8) / 20);
      for (const [dx, dz, sx, sz] of [[0, s, s * 2, 0.1], [0, -s, s * 2, 0.1], [s, 0, 0.1, s * 2], [-s, 0, 0.1, s * 2]]) block(g, sx, 0.12, sz, 0xd0d4d8, dx, y, dz);
    }
    ball(g, 0.3, 0xd9ab36, 0, 28);
  });
}

function quarterMarket() {
  return model((g) => {
    for (let i = 0; i < 3; i++) {
      const z = -8 + i * 8;
      block(g, 34, 4.2, 6, 0xb9774f, 0, 0, z);
      put(g, new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-3.6, 0), new THREE.Vector2(3.6, 0), new THREE.Vector2(0, 2.6)]), { depth: 35, bevelEnabled: false }).translate(0, 0, -17.5).rotateY(Math.PI / 2), 0x7e8c92, 0, 4.2, z);
    }
    for (let x = -15; x <= 15; x += 5) block(g, 0.3, 4.2, 22, 0xe9e4d6, x, 0, 0).scale.x = 0.2;
  });
}

function windmill() {
  return model((g) => {
    drum(g, 2, 3.6, 12, 0xeee8da, 0, 0, 0, 12);
    spire(g, 2.8, 3.4, 0x6a5a48, 0, 12, 0, 12);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + 0.4;
      put(g, new THREE.BoxGeometry(1.7, 8, 0.1), 0xf2ecd9, Math.sin(a) * 4.6, 11 + Math.cos(a) * 4.6, 3.6).rotation.z = -a;
      put(g, new THREE.BoxGeometry(0.25, 9.4, 0.18), 0x7a5a3c, Math.sin(a) * 4.7, 11 + Math.cos(a) * 4.7, 3.5).rotation.z = -a;
    }
    ball(g, 0.6, 0x5a4a3a, 0, 11, 3.5);
    block(g, 2, 3, 1.2, 0x7a5a3c, 0, 0, 3.4);
  });
}

function rosicrucian() {
  return model((g) => {
    const sand = 0xd9b87a;
    block(g, 26, 6, 11, sand);
    block(g, 26.6, 0.8, 11.6, 0xc99a4a, 0, 6);
    for (const s of [-1, 1]) {
      put(g, new THREE.CylinderGeometry(2.6, 3.8, 10, 4, 1).rotateY(Math.PI / 4), 0xcfa964, s * 6, 5, 6.2);
      block(g, 6, 0.7, 2.4, 0xc99a4a, s * 6, 10, 6.2);
    }
    colonnade(g, { from: -2, to: 2, count: 2, y: 0, z: 6.4, h: 5.4, r: 0.55, m: 0xe0c27a });
    for (let i = -4; i <= 4; i++) block(g, 0.4, 3, 0.4, 0x8a6a3a, i * 2.6, 1, -5.7);
    block(g, 2.6, 4, 0.3, 0x3b5a7a, 0, 0, 5.6);
  });
}

function lickObservatory() {
  return model((g) => {
    block(g, 26, 5, 8, 0xeae4d6, 0, 0, 3);
    drum(g, 5, 5.6, 8, 0xf4f1ea, -6, 5, -3, 24);
    put(g, new THREE.SphereGeometry(5.1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), 0xdfe6ea, -6, 13, -3).scale.y = 0.9;
    block(g, 1.3, 5.4, 0.4, 0x2c3a44, -6, 8.8, 1.8);
    drum(g, 3, 3.4, 6, 0xf4f1ea, 7, 5, -3, 20);
    put(g, new THREE.SphereGeometry(3.1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0xdfe6ea, 7, 11, -3);
  });
}

function totemPoles() {
  return model((g) => {
    const colors = [0xc4473c, 0x2f6f6a, 0xe0b23a, 0x1e1e1e, 0xf2efe6];
    for (let i = 0; i < 5; i++) {
      const x = -8 + i * 4;
      const h = 13 + (i % 3) * 3;
      drum(g, 0.8, 1, h, 0x8a5a3a, x, 0, 0, 8);
      for (let y = 1.5; y < h - 1; y += 2.6) {
        block(g, 1.9, 1.6, 1.3, colors[(i + Math.round(y)) % 5], x, y, 0.2);
        ball(g, 0.35, 0xf2efe6, x - 0.5, y + 1, 0.9);
        ball(g, 0.35, 0xf2efe6, x + 0.5, y + 1, 0.9);
      }
      block(g, 4.4, 0.7, 0.4, colors[i], x, h - 4, 0.2);
      block(g, 1.4, 1.4, 1.4, colors[(i + 2) % 5], x, h, 0.1);
    }
  });
}

function convention() {
  return model((g) => {
    block(g, 44, 3, 14, 0xaeb6ba);
    block(g, 40, 2.4, 10, glass, 0, 3);
    block(g, 42, 0.5, 12, 0x6f9a5a, 0, 5.4);
    for (let i = 0; i < 4; i++) {
      const sail = put(g, new THREE.ConeGeometry(4.4, 8, 4).rotateY(Math.PI / 4), 0xeef2f2, -15 + i * 10, 9.4);
      sail.scale.z = 0.8;
    }
  });
}

function mallBlock() {
  return model((g) => {
    block(g, 34, 6, 12, 0xe9e5db);
    block(g, 34.6, 0.6, 12.6, 0xcfc9bb, 0, 6);
    block(g, 30, 4.4, 1.6, glass, 0, 1.2, 6.1);
    put(g, new THREE.CylinderGeometry(4.2, 4.2, 30, 14, 1, false, 0, Math.PI).rotateZ(Math.PI / 2), 0xaecbd4, 0, 6.6, 0).scale.set(1, 0.6, 1);
  });
}

function theatre() {
  return model((g) => {
    block(g, 22, 8, 12, 0xcfd6d9);
    block(g, 24, 1, 14, 0x8a99a2, 0, 8);
    block(g, 14, 11, 8, 0xe8ece9, -3, 0, -8);
    block(g, 18, 6, 1.4, glass, 0, 1, 6.2);
    for (let x = -8; x <= 8; x += 4) block(g, 0.3, 7, 0.3, 0xffffff, x, 0.5, 6.9);
  });
}

function linfordManor() {
  return model((g) => {
    block(g, 22, 7, 9, 0xc9a27a);
    block(g, 24, 0.6, 10, 0xe0cfa8, 0, 7);
    put(g, new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-5, 0), new THREE.Vector2(5, 0), new THREE.Vector2(0, 4)]), { depth: 23, bevelEnabled: false }).translate(0, 0, -11.5).rotateY(Math.PI / 2), 0x6b4a3a, 0, 7.6);
    for (const s of [-1, 1]) {
      block(g, 6, 9, 11, 0xc9a27a, s * 11, 0);
      put(g, new THREE.ConeGeometry(4.6, 4, 4).rotateY(Math.PI / 4), 0x6b4a3a, s * 11, 11);
    }
    for (let i = 0; i < 4; i++) block(g, 1.6, 2.2, 0.2, glass, -6 + i * 4, 3.4, 4.6);
    for (let i = 0; i < 5; i++) drum(g, 0.45, 0.5, 4, 0xece2c8, -4 + i * 2, 0, 6, 8);
  });
}

export const extraWest = {
  melbourne: () => [
    landmark('Melbourne Cricket Ground', stadium({ r: 14, stretch: 1.2, lights: 6, color: 0xd9dcdf, roof: 0x4f6f94 }), 50, -34, { clear: [22, 18] }),
    landmark('St Patrick’s Cathedral', church({ color: 0x9ea7ad, roof: 0x5c6a73, nave: 24, width: 9, h: 12, towers: 2, towerH: 22, spireH: 14, spireColor: 0x7b8890 }), -56, -34, { clear: [11, 14] }),
    landmark('Rialto Towers', tower({ w: 9, d: 9, h: 52, body: 0xcfd6d9, bands: 4, trim: 0xe6eaec, mast: 6 }), 8, -12, { clear: [7, 7] }),
    landmark('Federation Square', federationSquare(), 52, 8, { clear: [14, 10] }),
    landmark('Queen Victoria Market', quarterMarket(), -28, -16, { clear: [18, 12] }),
    landmark('Arts Centre Spire', artsSpire(), -14, 46, { clear: [8, 8] }),
    landmark('Princes Bridge', bridge({ len: 26, width: 9, arches: 3, archColor: 0xcfc2a5 }), 14, 28, { clear: [7, 15] }),
    landmark('Melbourne Star', wheel({ r: 15, pods: 20 }), 74, -8, { clear: [10, 6] }),
  ],
  london: () => [
    landmark('Westminster Abbey', church({ color: 0xc9bfa5, roof: 0x6b7480, nave: 26, width: 10, h: 13, towers: 2, towerH: 22, spireH: 4, spireColor: 0xb8ad90 }), -52, -8, { clear: [12, 14] }),
  ],
  miltonkeynes: () => [
    landmark('centre:mk', mallBlock(), 14, -8, { clear: [18, 8] }),
    landmark('Milton Keynes Theatre', theatre(), -14, -34, { clear: [13, 10] }),
    landmark('Bradwell Windmill', windmill(), -22, 44, { clear: [6, 6] }),
    landmark('Great Linford Manor', linfordManor(), -62, -6, { clear: [15, 8] }),
    landmark('The National Bowl', stadium({ r: 13, h: 3, rings: 1, lights: 6, color: 0x8aa070, pitch: 0x7fb06a, roof: 0xb8bcbf }), 62, -40, { clear: [20, 16] }),
  ],
  sanjose: () => [
    landmark('Rosicrucian Egyptian Museum', rosicrucian(), -60, -4, { clear: [15, 10] }),
    landmark('Mission Santa Clara de Asís', church({ color: 0xf1e8d6, roof: 0xa5593c, nave: 16, width: 8, h: 9, towers: 1, towerH: 14, spireH: 4, spireColor: 0xa5593c, rose: false }), 50, 28, { clear: [9, 10] }),
    landmark('Levi’s Stadium', stadium({ r: 14, stretch: 1.2, color: 0xd6d8da, roof: 0xc9a645 }), 60, -48, { clear: [22, 17] }),
    landmark('Lick Observatory', lickObservatory(), 30, -85, { onHill: true }),
    landmark('Hotel De Anza', tower({ w: 10, d: 8, h: 24, body: 0xe8dccb, trim: 0xc99a5a, crown: 0xc99a5a, mast: 4 }), 14, -32, { clear: [8, 8] }),
    landmark('Fairmont San Jose', tower({ w: 9, d: 9, h: 36, body: 0xd6c7ab, trim: 0xb59f7d, step: 2, mast: 3 }), 28, -6, { clear: [7, 7] }),
  ],
  toronto: () => [
    landmark('Union Station', hall({ w: 40, d: 10, h: 8, color: 0xdad2bd, portico: 22 }), -30, 34, { clear: [21, 8] }),
    landmark('First Canadian Place', tower({ w: 10, d: 10, h: 58, body: 0xeef0ef, trim: 0xdfe3e3, mast: 5 }), 14, -6, { clear: [8, 8] }),
    landmark('St. Lawrence Market', hall({ w: 28, d: 10, h: 5, color: 0xb5694f, roof: 'gable', roofColor: 0x7b8a8f }), 56, 26, { clear: [15, 7] }),
    landmark('Scotiabank Arena', stadium({ r: 10, stretch: 1.4, rings: 2, lights: 2, color: 0xcfd4d8, roof: 0x7c8a94 }), 62, -8, { clear: [16, 11] }),
    landmark('Old City Hall', hall({ w: 26, d: 10, h: 9, color: 0xb9a07a, roof: 'hip', roofColor: 0x6f8a80, towerH: 14, clock: true }), -26, -46, { clear: [14, 9] }),
  ],
  vancouver: () => [
    landmark('Vancouver Art Gallery', hall({ w: 28, d: 10, h: 8, color: 0xe3dccb, portico: 16, domeR: 3.2, domeColor: 0x6fa08a }), -10, -18, { clear: [15, 8] }),
    landmark('Vancouver Public Library', stadium({ r: 10, h: 12, stretch: 1.15, rings: 0, lights: 0, color: 0xd9cdb4, roof: 0x9aa0a0 }), 6, -40, { clear: [14, 12] }),
    landmark('Christ Church Cathedral', church({ color: 0xb9b3a4, roof: 0x5f6f66, nave: 16, width: 7, h: 8, towers: 1, towerH: 12, spireH: 7, spireColor: 0x4f6f60 }), -28, -4, { clear: [9, 10] }),
    landmark('Stanley Park Totem Poles', totemPoles(), -76, 32, { clear: [10, 6] }),
    landmark('Vancouver Convention Centre', convention(), 44, 52),
  ],
};
