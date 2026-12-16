import * as THREE from 'three';
import { mat, glass, bright, put, block, drum, spire, ball, pyramid, gable, strut, path, dome, windows, windowsAround, colonnade, pediment, steps, clockFace, archWindow, bake } from '../world/kit.js';
import { seededRandom } from '../core/shared.js';
import { model, landmark } from './common.js';

function olympicStadium() {
  return model((g) => {
    const concrete = 0xd9d2c3;
    const shade = 0xaaa293;
    // oval bowl with its ring of leaning ribs
    const bowl = new THREE.Group();
    bowl.scale.z = 0.78;
    drum(bowl, 13, 11.5, 6, concrete, 0, 0, 0, 48);
    drum(bowl, 13.3, 13.3, 0.7, shade, 0, 6, 0, 48);
    dome(bowl, 12.4, mat(0x6f8fa6), 0, 6.5, 0, { squash: 0.22, ribs: 18 });
    for (let i = 0; i < 34; i++) {
      const a = (i / 34) * Math.PI * 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      path(bowl, [[c * 16, 0, s * 16], [c * 14, 5.5, s * 14], [c * 11.5, 8, s * 11.5]], 0.45, concrete);
      block(bowl, 1, 1.4, 0.2, glass, c * 12.4, 2.5, s * 12.4).rotation.y = Math.PI / 2 - a;
    }
    g.add(bowl);
    // the inclined tower, curving up and over the roof
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(24, 0, 0), new THREE.Vector3(20, 34, 0), new THREE.Vector3(5, 43, 0));
    const n = 28;
    for (let i = 0; i < n; i++) {
      const a = curve.getPoint(i / n);
      const b = curve.getPoint((i + 1) / n);
      const t = i / n;
      const piece = put(g, new THREE.BoxGeometry(6.4 - t * 3.6, a.distanceTo(b) * 1.15, 7.5 - t * 3.5), concrete);
      piece.position.copy(a).lerp(b, 0.5);
      piece.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
      if (i % 2 === 0 && i < n - 2) {
        const slit = put(g, new THREE.BoxGeometry(6.5 - t * 3.6, 0.35, 2.4 - t), glass);
        slit.position.copy(piece.position);
        slit.quaternion.copy(piece.quaternion);
      }
    }
    block(g, 6, 3.4, 5.6, concrete, 4.5, 41.4);
    block(g, 6.1, 1.2, 5.7, glass, 4.5, 42.4);
    // roof cables
    for (const [x, z] of [[-6, -5], [-6, 5], [0, -7], [0, 7], [-9, 0], [3, -4], [3, 4]]) strut(g, [4, 42, 0], [x, 9, z], 0.07, 0x55595e);
    block(g, 9, 3, 9, shade, 24, 0);
  });
}

function notreDame() {
  return model((g) => {
    const stone = 0xbfae93;
    const light = 0xd8cab0;
    const copper = 0x6f9c8a;
    steps(g, 16, 20, 2, 0xa79a85, 0, 0, 0);
    block(g, 11, 12, 15, stone, 0, 0.7, -1.5);
    gable(g, 15, 4.5, 11.4, copper, 0, 12.7, -1.5).rotation.y += Math.PI / 2;
    for (const [x, turn] of [[5.5, Math.PI / 2], [-5.5, -Math.PI / 2]]) {
      windows(g, { x, y: 2, z: -1.5, width: 13, height: 9, cols: 5, rows: 1, turn, frame: light });
    }
    // twin towers
    for (const x of [-4.9, 4.9]) {
      block(g, 4.8, 22, 4.8, stone, x, 0.7, 6.8);
      for (const y of [8, 14, 22.2]) block(g, 5.4, 0.5, 5.4, light, x, y, 6.8);
      for (const dx of [-2.4, 2.4]) for (const dz of [-2.4, 2.4]) block(g, 0.6, 22, 0.6, light, x + dx, 0.7, 6.8 + dz);
      windowsAround(g, { x, y: 15, z: 6.8, w: 4.8, d: 4.8, height: 7, cols: 2, rows: 1, frame: light });
      archWindow(g, 1.6, 4, x, 8.8, 9.22, { frame: light });
      for (const dx of [-2.1, 2.1]) {
        for (const dz of [-2.1, 2.1]) {
          block(g, 0.7, 2, 0.7, light, x + dx, 22.7, 6.8 + dz);
          pyramid(g, 1, 3, 1, light, x + dx, 24.7, 6.8 + dz);
        }
      }
      drum(g, 1.7, 2, 2.2, light, x, 22.7, 6.8, 8);
      spire(g, 1.7, 5, copper, x, 24.9, 6.8, 8);
      block(g, 0.15, 1.6, 0.15, 0xd9ab36, x, 29.6, 6.8);
      block(g, 0.8, 0.15, 0.15, 0xd9ab36, x, 30.5, 6.8);
    }
    // west front: three portals, statues and a rose window
    block(g, 5.2, 15, 3.6, stone, 0, 0.7, 6.8);
    pediment(g, 5.6, 3.4, 3.4, light, 0, 15.7, 6.8);
    for (const x of [-4.9, 0, 4.9]) archWindow(g, 2.4, 5, x, 0.8, 9.25, { frame: light, fill: mat(0x4a352a) });
    for (const x of [-1.5, 0, 1.5]) {
      archWindow(g, 0.9, 2.6, x, 6.8, 8.65, { frame: light });
      ball(g, 0.3, light, x, 10.6, 8.8);
    }
    put(g, new THREE.CircleGeometry(1.6, 32), glass, 0, 13.2, 8.66);
    put(g, new THREE.TorusGeometry(1.65, 0.2, 8, 32), light, 0, 13.2, 8.7);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI;
      strut(g, [-Math.cos(a) * 1.6, 13.2 - Math.sin(a) * 1.6, 8.75], [Math.cos(a) * 1.6, 13.2 + Math.sin(a) * 1.6, 8.75], 0.07, light);
    }
  });
}

function oratory() {
  return model((g) => {
    const stone = 0xd9d3c4;
    const copper = 0x5f9a83;
    // long staircase up the terraces
    for (let i = 0; i < 12; i++) block(g, 6, 0.55, 1, 0xc2bcae, 0, i * 0.5, 17 - i);
    block(g, 22, 6, 14, 0x9d978a, 0, 0, -2);
    windows(g, { y: 1, z: 5, width: 20, height: 4, cols: 9, rows: 1 });
    block(g, 16, 7, 10, stone, 0, 6, -3);
    colonnade(g, { from: -4, to: 4, count: 6, y: 6, z: 3.4, h: 7, r: 0.42, m: stone });
    block(g, 10, 1, 3, stone, 0, 13, 2.8);
    pediment(g, 10, 2.8, 2.6, stone, 0, 14, 2.8);
    for (const x of [-6.5, 6.5]) {
      windows(g, { x, y: 7, z: 2.02, width: 3, height: 5, cols: 1, rows: 2, frame: stone });
      drum(g, 1.6, 1.8, 2, stone, x, 13, -2, 12);
      dome(g, 1.6, mat(copper), x, 15, -2);
    }
    drum(g, 5.2, 5.6, 6, stone, 0, 13, -4);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      drum(g, 0.35, 0.35, 5.4, stone, Math.cos(a) * 5.4, 13.2, -4 + Math.sin(a) * 5.4, 8);
      archWindow(g, 0.9, 3, Math.cos(a + 0.196) * 5.42, 14.2, -4 + Math.sin(a + 0.196) * 5.42, { turn: Math.PI / 2 - a - 0.196 });
    }
    drum(g, 5.8, 5.8, 0.7, stone, 0, 19, -4);
    dome(g, 5.3, mat(copper), 0, 19.7, -4, { squash: 1.5, ribs: 16, ribColor: 0x86b9a4 });
    drum(g, 1, 1.2, 2.6, stone, 0, 27.4, -4, 12);
    dome(g, 1, mat(copper), 0, 30, -4, { squash: 1.4 });
    block(g, 0.2, 2.4, 0.2, 0xd9ab36, 0, 31.2, -4);
    block(g, 1.3, 0.2, 0.2, 0xd9ab36, 0, 32.6, -4);
  });
}

function biosphere() {
  return model((g) => {
    const R = 11;
    const sphere = new THREE.IcosahedronGeometry(R, 3);
    const edges = new THREE.EdgesGeometry(sphere, 1).attributes.position;
    const lift = R * 0.72;
    for (let i = 0; i < edges.count; i += 2) {
      const a = new THREE.Vector3().fromBufferAttribute(edges, i);
      const b = new THREE.Vector3().fromBufferAttribute(edges, i + 1);
      if (a.y + lift < 0 || b.y + lift < 0) continue;
      strut(g, [a.x, a.y + lift, a.z], [b.x, b.y + lift, b.z], 0.11, 0xe3e9ec, 5);
    }
    sphere.dispose();
    // museum platforms inside the dome
    block(g, 9, 3, 7, 0xb9b4aa);
    block(g, 7, 2.4, 5, glass, 1, 3);
    block(g, 8, 0.4, 6, 0xe8e4da, 1, 5.4);
    block(g, 4, 2, 3, 0xd8d3c8, -2, 5.8);
    drum(g, 11, 11, 0.4, 0x8d9a8a, 0, 0, 0, 48);
  });
}

function placeVilleMarie() {
  const g = new THREE.Group();
  const frame = 0xc9cfd2;
  const tower = model((t) => {
    // cruciform plan: two crossed slabs with horizontal bands
    for (const [w, d] of [[12, 5.4], [5.4, 12]]) {
      block(t, w, 34, d, glass);
      for (let y = 0; y <= 34; y += 2) block(t, w + 0.2, 0.45, d + 0.2, frame, 0, y);
    }
    for (const x of [-6, 6]) for (const z of [-2.7, 2.7]) block(t, 0.4, 34, 0.4, frame, x, 0, z);
    for (const z of [-6, 6]) for (const x of [-2.7, 2.7]) block(t, 0.4, 34, 0.4, frame, x, 0, z);
    block(t, 5.4, 2, 5.4, 0x8d9498, 0, 34.4);
    drum(t, 0.8, 1, 1.4, 0x6d7478, 0, 36.4, 0, 12);
    block(t, 16, 1.4, 16, 0xaaa89f);
  });
  g.add(tower);
  // rotating rooftop searchlight
  const beacon = new THREE.Group();
  beacon.position.y = 38;
  const light = new THREE.MeshBasicMaterial({ color: 0xfff3cf, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  for (let i = 0; i < 4; i++) {
    const beam = new THREE.Mesh(new THREE.ConeGeometry(2, 32, 16, 1, true).rotateZ(Math.PI / 2).translate(16, 0, 0), light);
    beam.rotation.y = (i * Math.PI) / 2;
    beacon.add(beam);
  }
  g.add(beacon);
  return {
    object: g,
    update: (t, night) => {
      beacon.rotation.y = t * 0.35;
      light.opacity = night * 0.14;
    },
  };
}

function habitat67() {
  return model((g) => {
    const rand = seededRandom('habitat');
    const tones = [0xc9bca6, 0xbfb29c, 0xd4c8b2];
    // stacked, offset concrete boxes in a ragged hill shape
    for (let level = 0; level < 6; level++) {
      for (let i = 0; i < 9 - level; i++) {
        for (const z of [-1.7, 1.7]) {
          if (rand() < 0.22) continue;
          const x = (i - (8 - level) / 2) * 3 + (rand() - 0.5) * 1.4;
          const dz = z * (1 - level * 0.14) + (rand() - 0.5) * 1.6;
          const y = level * 2;
          block(g, 2.7, 1.9, 2.6, tones[Math.floor(rand() * 3)], x, y, dz);
          windows(g, { x, y: y + 0.3, z: dz + 1.31, width: 2.3, height: 1.4, cols: 2, rows: 1 });
          if (rand() < 0.3) ball(g, 0.5, 0x6a9455, x, y + 2.2, dz);
        }
      }
    }
  });
}

// Built along x, then turned to cross the river.
function jacquesCartier() {
  const bridge = model((g) => {
    const steel = 0x5d9182;
    block(g, 52, 0.7, 4.4, 0x6d7274, 0, 4);
    for (const x of [-22, -11, 11, 22]) block(g, 2, 4, 4, 0xb3ab9d, x, 0);
    const top = (x) => 6 + Math.max(0, 1 - ((Math.abs(x) - 11) / 9) ** 2) * 9 + (Math.abs(x) < 11 ? 1.5 : 0);
    for (const z of [-2.2, 2.2]) {
      const upper = [];
      for (let x = -24; x <= 24; x += 3) {
        const y = top(x);
        upper.push([x, y, z]);
        strut(g, [x, 4.4, z], [x, y, z], 0.17, steel);
        if (x < 24) strut(g, [x, 4.4, z], [x + 3, top(x + 3), z], 0.12, steel);
      }
      path(g, upper, 0.3, steel);
    }
    for (let x = -18; x <= 18; x += 6) strut(g, [x, top(x), -2.2], [x, top(x), 2.2], 0.14, steel);
    for (const x of [-11, 11]) {
      for (const z of [-2.2, 2.2]) {
        spire(g, 0.5, 3, steel, x, top(x), z, 8);
        ball(g, 0.3, bright, x, top(x) + 3.2, z);
      }
    }
  });
  bridge.rotation.y = Math.PI / 2;
  return bridge;
}

function clockTower() {
  return model((g) => {
    const white = 0xeae6da;
    block(g, 6, 2, 6, 0xaaa295);
    block(g, 3.6, 15, 3.6, white, 0, 2);
    for (const y of [7, 12, 17]) block(g, 4.1, 0.35, 4.1, white, 0, y);
    windows(g, { y: 3, z: 1.8, width: 2, height: 9, cols: 1, rows: 3 });
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      clockFace(g, 1.25, Math.sin(a) * 1.86, 15, Math.cos(a) * 1.86, a);
    }
    drum(g, 1.4, 1.6, 2, white, 0, 17.3, 0, 8);
    dome(g, 1.5, mat(0xa8432f), 0, 19.3, 0, { squash: 1.3 });
    spire(g, 0.2, 2, 0xd9ab36, 0, 21, 0, 8);
  });
}

function mountRoyalCross() {
  return model((g) => {
    block(g, 3, 1, 3, 0x8d8a80);
    for (const x of [-0.5, 0.5]) block(g, 0.25, 12, 0.5, bright, x, 1);
    for (const y of [8.3, 9.3]) block(g, 7, 0.25, 0.5, bright, 0, y);
    for (let y = 1; y < 13; y += 1.1) strut(g, [-0.5, y, 0], [0.5, y + 1.1, 0], 0.08, 0xcfcab8);
    for (let x = -3.5; x < 3.5; x += 1) strut(g, [x, 8.4, 0], [x + 1, 9.4, 0], 0.08, 0xcfcab8);
  });
}

export default function montreal() {
  const pvm = placeVilleMarie();
  return [
    landmark('Olympic Stadium', olympicStadium(), 46, -26, { clear: [30, 15] }),
    landmark('Notre-Dame Basilica', notreDame(), -6, 1, { clear: [10, 12] }),
    landmark('Saint Joseph’s Oratory', oratory(), -62, -22, { clear: [14, 18] }),
    landmark('Mount Royal Cross', mountRoyalCross(), -30, -72, { onHill: true }),
    landmark('Place Ville Marie', pvm.object, 6, -36, { clear: [10, 10], update: pvm.update }),
    landmark('Biosphere', biosphere(), 33, 56, { clear: [13, 13] }),
    landmark('Habitat 67', habitat67(), -10, 46, { clear: [15, 6] }),
    landmark('Jacques Cartier Bridge', jacquesCartier(), 52, 32, { clear: [6, 28] }),
    landmark('Old Port Clock Tower', clockTower(), 18, 13, { clear: [5, 5] }),
  ];
}
