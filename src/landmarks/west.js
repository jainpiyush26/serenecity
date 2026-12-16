// Toronto, Vancouver, San Jose and Milton Keynes.
import * as THREE from 'three';
import { mat, glass, bright, put, block, drum, spire, ball, pyramid, gable, strut, path, dome, archedWall, archWindow, windows, windowsAround, colonnade, pediment, steps } from '../world/kit.js';
import { model, landmark } from './common.js';

// ---------- Toronto ----------

function cnTower() {
  return model((g) => {
    const concrete = 0xd3d1ca;
    // hexagonal core with three tapering legs
    drum(g, 1.2, 2.2, 38, concrete, 0, 0, 0, 6);
    for (let i = 0; i < 3; i++) {
      const fin = new THREE.Shape([[0, 0], [5.6, 0], [2.6, 12], [1.2, 38], [0, 38]].map(([x, y]) => new THREE.Vector2(x, y)));
      put(g, new THREE.ExtrudeGeometry(fin, { depth: 0.8, bevelEnabled: false }).translate(0, 0, -0.4), concrete).rotation.y = (i * Math.PI * 2) / 3 + 0.5;
    }
    // main pod
    drum(g, 4.6, 1.8, 2.2, concrete, 0, 36);
    put(g, new THREE.TorusGeometry(4.4, 0.8, 12, 48), 0xf2f2ee, 0, 38.8).rotation.x = Math.PI / 2;
    drum(g, 4.5, 4.5, 1.4, glass, 0, 39.4);
    drum(g, 4.7, 4.7, 0.35, 0xc8485a, 0, 40.8);
    drum(g, 3.8, 3.8, 1, glass, 0, 41.1);
    drum(g, 2, 3.9, 1.4, concrete, 0, 42.1);
    drum(g, 0.85, 1.1, 10, concrete, 0, 43.5, 0, 6);
    drum(g, 2, 1.5, 0.8, concrete, 0, 53);
    drum(g, 1.8, 1.8, 0.9, glass, 0, 53.8);
    drum(g, 1.1, 2, 0.7, concrete, 0, 54.7);
    // antenna
    for (let i = 0; i < 6; i++) drum(g, 0.55 - i * 0.08, 0.6 - i * 0.08, 2.6, i % 2 ? 0xc8485a : 0xf2f2ee, 0, 55.4 + i * 2.6, 0, 8);
    ball(g, 0.25, bright, 0, 71.2);
  });
}

function rogersCentre() {
  return model((g) => {
    drum(g, 11, 11, 5, 0xc4c2bb, 0, 0, 0, 48);
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      block(g, 0.7, 5.4, 0.7, 0xa9a69e, Math.cos(a) * 11.1, 0, Math.sin(a) * 11.1);
      block(g, 1.3, 1.2, 0.2, glass, Math.cos(a + 0.098) * 11.05, 2.6, Math.sin(a + 0.098) * 11.05).rotation.y = Math.PI / 2 - a - 0.098;
    }
    drum(g, 11.4, 11.4, 0.6, 0x3d6fa8, 0, 5, 0, 48);
    dome(g, 11, mat(0xf3f3ef), 0, 5.6, 0, { squash: 0.55, ribColor: 0xc9ccca });
    // sliding roof panel seams
    for (const x of [-6, -2, 2, 6]) {
      const r = Math.sqrt(121 - x * x);
      const seam = [];
      for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI;
        seam.push([x, 5.65 + Math.sin(a) * r * 0.55, Math.cos(a) * r]);
      }
      path(g, seam, 0.14, 0xaeb4b6);
    }
  });
}

function torontoCityHall() {
  return model((g) => {
    const concrete = 0xdcd8cd;
    // two curved towers cupping a saucer
    const curved = (height, start) => {
      const shape = new THREE.Shape();
      shape.absarc(0, 0, 10, start, start + 2.1, false);
      shape.absarc(0, 0, 7.4, start + 2.1, start, true);
      const geometry = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false, curveSegments: 24 }).rotateX(-Math.PI / 2);
      put(g, geometry, concrete);
      for (let y = 1.5; y < height; y += 1.6) {
        const band = new THREE.Shape();
        band.absarc(0, 0, 7.45, start + 0.04, start + 2.06, false);
        band.absarc(0, 0, 7.2, start + 2.06, start + 0.04, true);
        put(g, new THREE.ExtrudeGeometry(band, { depth: 0.8, bevelEnabled: false, curveSegments: 24 }).rotateX(-Math.PI / 2), glass, 0, y);
      }
    };
    curved(28, 0.15);
    curved(21, Math.PI + 0.35);
    drum(g, 2, 2, 4, concrete);
    drum(g, 5.6, 3, 1.4, concrete, 0, 4);
    drum(g, 5.8, 5.8, 0.5, glass, 0, 5.4);
    dome(g, 5.6, mat(0xe9e6dd), 0, 5.9, 0, { squash: 0.35 });
    block(g, 24, 0.4, 22, 0xb9b5aa);
    // the TORONTO sign, one colour per letter
    [0xe5484d, 0xf28c28, 0xf0c53f, 0x58a65c, 0x3e8ed0, 0x7a5fc2, 0xd9579a].forEach((c, i) => block(g, 1.2, 1.8, 0.5, c, -5.4 + i * 1.8, 0.4, 13));
  });
}

function flatiron() {
  return model((g) => {
    const brick = 0xa9513c;
    const shape = new THREE.Shape([[-8, -4], [8, -0.9], [8, 0.9], [-8, 4]].map(([x, y]) => new THREE.Vector2(x, y)));
    put(g, new THREE.ExtrudeGeometry(shape, { depth: 10, bevelEnabled: false }).rotateX(-Math.PI / 2), brick);
    const slope = Math.atan2(3.1, 16);
    for (const s of [-1, 1]) windows(g, { y: 1, z: s * 2.5, width: 14.6, height: 8.4, cols: 10, rows: 4, turn: s > 0 ? slope : Math.PI - slope, frame: 0xe4d3b4 });
    drum(g, 1.1, 1.1, 11.4, brick, 8, 0, 0, 16);
    spire(g, 1.6, 3.6, 0x5f9a83, 8, 11.4);
    gable(g, 8, 1.4, 5, 0x5f9a83, -4, 10, 0);
  });
}

// ---------- Vancouver ----------

function canadaPlace() {
  return model((g) => {
    block(g, 42, 2.2, 13, 0x9aa4a8);
    block(g, 38, 3, 9, 0xe3e8e8, 0, 2.2);
    windows(g, { y: 2.6, z: 4.52, width: 36, height: 2.4, cols: 26, rows: 1 });
    // five white fabric sails with masts
    for (let i = 0; i < 5; i++) {
      const x = -14 + i * 7;
      const profile = [[4.4, 0], [2.9, 1.6], [1.7, 3.6], [0.8, 6], [0.05, 8.8]].map(([r, y]) => new THREE.Vector2(r, y));
      put(g, new THREE.LatheGeometry(profile, 8), 0xfbfbf8, x, 5.2).scale.z = 0.95;
      drum(g, 0.1, 0.1, 3, 0x7d878c, x, 13.6, 0, 6);
      for (const s of [-1, 1]) strut(g, [x, 16, 0], [x + s * 3.4, 5.2, s * 3.6], 0.05, 0x7d878c);
    }
    block(g, 6, 8, 9, 0xd5dbdc, 21, 2.2);
    windowsAround(g, { x: 21, y: 3, w: 6, d: 9, height: 6.6, cols: 4, rows: 3 });
  });
}

function scienceWorld() {
  return model((g) => {
    const R = 7.5;
    const shell = new THREE.IcosahedronGeometry(R, 2);
    put(g, shell, new THREE.MeshPhongMaterial({ color: 0xaebfc9, emissive: 0x1a2630, flatShading: true, shininess: 90 }), 0, 10);
    const edges = new THREE.EdgesGeometry(shell, 1).attributes.position;
    for (let i = 0; i < edges.count; i += 2) {
      const a = new THREE.Vector3().fromBufferAttribute(edges, i);
      const b = new THREE.Vector3().fromBufferAttribute(edges, i + 1);
      strut(g, [a.x, a.y + 10, a.z], [b.x, b.y + 10, b.z], 0.13, 0xf4f7f8, 5);
      if (i % 6 === 0) ball(g, 0.24, bright, a.x * 1.02, a.y * 1.02 + 10, a.z * 1.02);
    }
    drum(g, 6, 7, 3.4, 0xd8d4c8, 0, 0, 0, 24);
    block(g, 12, 3, 6, 0xc4473c, -9);
    windows(g, { x: -9, y: 0.6, z: 3.02, width: 11, height: 2, cols: 7, rows: 1 });
  });
}

function lionsGate() {
  return model((g) => {
    const green = 0x3f7a63;
    block(g, 80, 0.6, 3.6, 0x5f666a, 0, 5);
    for (let x = -38; x <= 38; x += 9) if (Math.abs(x) > 20) block(g, 0.8, 5, 2.4, green, x, 0);
    for (const x of [-18, 18]) {
      for (const z of [-2, 2]) block(g, 1.2, 24, 1.2, green, x, 0, z);
      for (const y of [10, 15, 20, 23.4]) block(g, 0.8, 0.7, 4.4, green, x, y);
      for (const y of [10, 15]) {
        strut(g, [x, y, -2], [x, y + 5, 2], 0.2, green);
        strut(g, [x, y, 2], [x, y + 5, -2], 0.2, green);
      }
      ball(g, 0.4, bright, x, 24.6);
    }
    const cableY = (x) => (Math.abs(x) <= 18 ? 7 + (x / 18) ** 2 * 17 : 24 - ((Math.abs(x) - 18) / 20) * 18.5);
    for (const z of [-2, 2]) {
      const cable = [];
      for (let x = -38; x <= 38; x += 2) {
        cable.push([x, cableY(x), z]);
        strut(g, [x, 5.4, z], [x, cableY(x), z], 0.05, 0x9fc4b4, 4);
      }
      path(g, cable, 0.22, green);
    }
  });
}

function harbourCentre() {
  return model((g) => {
    block(g, 8, 20, 8, 0xc8c2b4);
    for (let y = 1; y < 20; y += 1.8) block(g, 8.2, 0.7, 8.2, glass, 0, y);
    block(g, 2.6, 14, 2.6, 0xd8d3c6, 0, 20);
    drum(g, 5.4, 3, 1.8, 0xe6e2d8, 0, 33);
    drum(g, 5.6, 5.6, 1.6, glass, 0, 34.8);
    drum(g, 4, 5.6, 1.2, 0xe6e2d8, 0, 36.4);
    drum(g, 0.15, 0.4, 8, 0xc4473c, 0, 37.6);
  });
}

// ---------- San Jose ----------

function cityHall() {
  return model((g) => {
    const steel = 0xdfe5e8;
    drum(g, 10, 10.4, 1, 0xcfc4ad, 0, 0, 0, 48);
    // glass rotunda wrapped in a steel frame
    drum(g, 6, 6, 9, glass, 0, 1);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      block(g, 0.3, 9, 0.3, steel, Math.cos(a) * 6.1, 1, Math.sin(a) * 6.1);
    }
    for (const y of [3, 5.5, 8]) put(g, new THREE.TorusGeometry(6.1, 0.15, 6, 48), steel, 0, y).rotation.x = Math.PI / 2;
    drum(g, 6.6, 6.6, 0.7, steel, 0, 10);
    dome(g, 6.2, glass, 0, 10.7, 0, { squash: 0.9, ribs: 24, ribColor: steel });
    drum(g, 0.8, 1.2, 1.2, steel, 0, 16.2);
    // office tower and council wing
    block(g, 9, 32, 8, glass, 17, 0, -5);
    for (let y = 0; y <= 32; y += 2) block(g, 9.3, 0.4, 8.3, 0xc3d2d8, 17, y, -5);
    block(g, 1.4, 34, 8.8, 0xe8ecee, 21.8, 0, -5);
    block(g, 8, 6, 14, 0xd9d2c0, -13, 0, -5);
    windows(g, { x: -13, y: 0.8, z: 2.02, width: 7, height: 4.6, cols: 4, rows: 2 });
  });
}

function cathedralBasilica() {
  return model((g) => {
    const stone = 0xe8d9b8;
    const copper = 0x6f9c8a;
    steps(g, 17, 20, 2, 0xb9ac92, 0, 0, 0);
    block(g, 10, 8, 16, stone, 0, 0.7, -1);
    gable(g, 16, 2.8, 10.4, 0x9c5a44, 0, 8.7, -1).rotation.y += Math.PI / 2;
    colonnade(g, { from: -3.4, to: 3.4, count: 4, y: 0.7, z: 8, h: 6.6, r: 0.45, m: 0xf4ecda });
    pediment(g, 9, 2.4, 2.2, stone, 0, 7.3, 8);
    for (const x of [-6, 6]) {
      block(g, 3.2, 13, 3.2, stone, x, 0.7, 6);
      windows(g, { x, y: 8, z: 7.62, width: 2.4, height: 5, cols: 1, rows: 2 });
      dome(g, 1.8, mat(copper), x, 13.7, 6, { squash: 1.3 });
      spire(g, 0.2, 1.6, 0xd9ab36, x, 16, 6);
    }
    drum(g, 3.8, 4, 4, stone, 0, 10, -3);
    windowsAround(g, { y: 10.6, z: -3, w: 5.4, d: 5.4, height: 2.8, cols: 2, rows: 1 });
    dome(g, 3.8, mat(copper), 0, 14, -3, { squash: 1.2, ribs: 12 });
    drum(g, 0.6, 0.7, 1.8, stone, 0, 18.4, -3, 8);
    spire(g, 0.5, 1.8, 0xd9ab36, 0, 20.2, -3);
  });
}

function lightTower() {
  return model((g) => {
    const steel = 0xc9d4da;
    const H = 30;
    const leg = (t) => 7 * (1 - t) ** 1.25 + 0.5;
    const levels = 10;
    for (let i = 0; i < levels; i++) {
      const [a, b] = [i / levels, (i + 1) / levels];
      const corners = (t) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, z]) => [x * leg(t), t * H, z * leg(t)]);
      const low = corners(a);
      const high = corners(b);
      for (let k = 0; k < 4; k++) {
        strut(g, low[k], high[k], 0.25, steel);
        strut(g, high[k], high[(k + 1) % 4], 0.12, steel);
        strut(g, low[k], high[(k + 1) % 4], 0.08, steel);
        ball(g, 0.28, bright, ...high[k]);
      }
    }
    spire(g, 0.5, 5, steel, 0, H);
    ball(g, 0.6, bright, 0, H + 5);
  });
}

// ---------- Milton Keynes ----------

function thePoint() {
  return model((g) => {
    const shell = new THREE.MeshPhongMaterial({ color: 0x7fb6c9, emissive: 0x0d1f26, shininess: 90, transparent: true, opacity: 0.88 });
    // stepped glass ziggurat with its red exoskeleton
    for (let i = 0; i < 5; i++) {
      const w = 16 - i * 3;
      block(g, w, 2.4, w, shell, 0, i * 2.4);
      block(g, w + 0.4, 0.25, w + 0.4, 0xe6e8e8, 0, i * 2.4 + 2.4);
    }
    pyramid(g, 3, 2, 3, shell, 0, 12);
    for (const x of [-1, 1]) {
      for (const z of [-1, 1]) {
        strut(g, [x * 10, 0, z * 10], [0, 18, 0], 0.4, 0xd0433c, 10);
        for (const t of [0.25, 0.5, 0.75]) strut(g, [x * 10 * (1 - t), 18 * t, z * 10 * (1 - t)], [x * 6 * (1 - t), 18 * t - 1.6, z * 6 * (1 - t)], 0.15, 0xd0433c);
      }
    }
    ball(g, 0.9, 0xd0433c, 0, 18);
  });
}

function concreteCows() {
  return model((g) => {
    const white = 0xf3f1ea;
    const black = 0x2d2c2b;
    block(g, 20, 0.2, 14, 0x86b35f);
    [[-6, 0, 0.3, 1], [0, 3, -0.5, 1], [6, -1, 2.8, 1], [-1, -4, 1.4, 0.65], [5, 4, -2, 0.65], [-7, 4.5, 2.2, 0.65]].forEach(([x, z, turn, s]) => {
      const cow = new THREE.Group();
      put(cow, new THREE.CapsuleGeometry(0.95, 1.7, 8, 16).rotateZ(Math.PI / 2), white, 0, 2.1);
      for (const [px, py, pz, r] of [[-0.8, 2.5, 0.6, 0.6], [0.5, 1.9, -0.65, 0.55], [0.3, 2.7, 0.4, 0.45]]) {
        ball(cow, r, black, px, py, pz).scale.set(1.2, 0.9, 0.75);
      }
      put(cow, new THREE.CapsuleGeometry(0.45, 0.6, 6, 12).rotateZ(Math.PI / 2 - 0.5), white, 2.1, 2.7);
      ball(cow, 0.36, 0xd99a8c, 2.7, 2.4);
      for (const side of [-0.45, 0.45]) {
        spire(cow, 0.12, 0.5, 0xd8cba8, 2.1, 3.15, side * 0.7, 8);
        ball(cow, 0.22, black, 1.9, 3.1, side * 1.2);
      }
      for (const lx of [-1.1, 1.1]) for (const lz of [-0.5, 0.5]) drum(cow, 0.22, 0.18, 1.5, white, lx, 0.1, lz, 8);
      strut(cow, [-1.8, 2.4, 0], [-2.2, 1, 0], 0.08, black);
      cow.position.set(x, 0, z);
      cow.rotation.y = turn;
      cow.scale.setScalar(s);
      g.add(cow);
    });
    // post-and-rail fence
    for (let x = -10; x <= 10; x += 2) for (const z of [-7, 7]) block(g, 0.25, 1.2, 0.25, 0x8a6a4a, x, 0, z);
    for (const z of [-7, 7]) for (const y of [0.55, 1]) block(g, 20, 0.14, 0.14, 0x8a6a4a, 0, y, z);
  });
}

function snozone() {
  return model((g) => {
    // the long curved silver roof of the indoor ski slope
    const shape = new THREE.Shape();
    shape.moveTo(-14, 0);
    shape.lineTo(14, 0);
    shape.lineTo(14, 12);
    shape.quadraticCurveTo(2, 13, -14, 3.5);
    shape.lineTo(-14, 0);
    put(g, new THREE.ExtrudeGeometry(shape, { depth: 11, bevelEnabled: false, curveSegments: 24 }).translate(0, 0, -5.5), 0xc6d0d6);
    for (let z = -5.5; z <= 5.5; z += 1.57) {
      const rib = [];
      for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        rib.push([(1 - t) ** 2 * -14 + 2 * (1 - t) * t * 2 + t * t * 14, (1 - t) ** 2 * 3.5 + 2 * (1 - t) * t * 13 + t * t * 12 + 0.1, z]);
      }
      path(g, rib, 0.13, 0x8f9ca4);
    }
    windows(g, { y: 0.4, z: 5.52, width: 26, height: 2.6, cols: 16, rows: 1 });
  });
}

function cornerstoneChurch() {
  return model((g) => {
    const brick = 0xb9735a;
    block(g, 14, 7, 14, brick);
    windowsAround(g, { y: 0.8, w: 14, d: 14, height: 5.4, cols: 7, rows: 1, frame: 0xe8ddc8 });
    block(g, 15, 0.6, 15, 0xe8ddc8, 0, 7);
    drum(g, 5, 5.4, 3, brick, 0, 7.6);
    windowsAround(g, { y: 8, w: 7.4, d: 7.4, height: 2.2, cols: 3, rows: 1 });
    dome(g, 5, mat(0x6f9c8a), 0, 10.6, 0, { ribs: 16 });
    drum(g, 0.8, 1, 1.6, 0xe8ddc8, 0, 15.4);
    block(g, 0.25, 2.6, 0.25, 0xd9ab36, 0, 16.8);
    block(g, 1.4, 0.25, 0.25, 0xd9ab36, 0, 18.2);
  });
}

export const toronto = () => [
  landmark('CN Tower', cnTower(), -12, 24, { clear: [9, 9] }),
  landmark('Rogers Centre', rogersCentre(), 10, 24, { clear: [13, 13] }),
  landmark('Toronto City Hall', torontoCityHall(), -6, -22, { clear: [14, 16] }),
  landmark('Gooderham (Flatiron) Building', flatiron(), 38, 14, { clear: [11, 6] }),
];

export const vancouver = () => [
  landmark('Canada Place', canadaPlace(), 0, 49),
  landmark('Science World', scienceWorld(), 38, 22, { clear: [17, 10] }),
  landmark('Harbour Centre Lookout', harbourCentre(), -10, 6, { clear: [7, 7] }),
  landmark('Lions Gate Bridge', lionsGate(), -62, 58),
];

export const sanjose = () => [
  landmark('San José City Hall', cityHall(), -4, -4, { clear: [24, 13] }),
  landmark('Cathedral Basilica of St. Joseph', cathedralBasilica(), -38, 16, { clear: [11, 13] }),
  landmark('San José Light Tower', lightTower(), 22, 24, { clear: [10, 10] }),
];

export const miltonkeynes = () => [
  landmark('The Point', thePoint(), -12, -2, { clear: [13, 13] }),
  landmark('Concrete Cows', concreteCows(), 6, 22, { clear: [11, 8] }),
  landmark('Snozone', snozone(), 22, -26, { clear: [17, 9] }),
  landmark('Church of Christ the Cornerstone', cornerstoneChurch(), -36, 20, { clear: [10, 10] }),
];
