// Melbourne.
import { glass, bright, block, drum, spire, ball, gable, dome, windows, colonnade, pediment, steps, clockFace } from '../world/kit.js';
import { model, landmark } from './common.js';

function eurekaTower() {
  return model((g) => {
    const blue = 0x2f4f6e;
    block(g, 9, 54, 9, glass, 0, 0);
    // gold crown and red stripe near the top, as on the real tower
    block(g, 9.2, 4, 9.2, 0xd9a93a, 0, 50);
    block(g, 9.3, 1, 9.3, 0xb8433a, 0, 38);
    for (let y = 2; y < 50; y += 3) block(g, 9.15, 0.3, 9.15, blue, 0, y);
    // stepped top with the antenna
    block(g, 6, 3, 6, 0xc99a2e, 0, 54);
    drum(g, 0.15, 0.4, 9, 0xd8d8d4, 0, 57, 0, 8);
    ball(g, 0.3, bright, 0, 66.2);
  });
}

function flindersStreet() {
  return model((g) => {
    const wall = 0xe3c27a;
    block(g, 50, 7, 12, wall);
    block(g, 50.6, 0.7, 12.6, 0xf1e7cf, 0, 7);
    windows(g, { y: 1.2, z: 6.02, width: 46, height: 5, cols: 14, rows: 2, frame: 0xf1e7cf });
    // green copper dome over the corner entrance
    drum(g, 3.2, 3.6, 4, 0xe9d9b0, -12, 7.7, 0, 16);
    dome(g, 3.4, 0x5f9a83, -12, 11.7, 0, { squash: 0.9 });
    spire(g, 0.25, 3, 0x5f9a83, -12, 14.7);
    // station clocks above the arched entrance
    block(g, 16, 3.4, 1.4, 0xe3c27a, 6, 7, 5.6);
    for (let i = 0; i < 5; i++) clockFace(g, 0.9, -1 + i * 3, 8, 6.4);
    // arched gateway
    block(g, 14, 1.2, 1.6, 0xf1e7cf, 6, 10.4, 5.6);
    gable(g, 4, 1.6, 1.6, 0xf1e7cf, 6, 11.6, 5.6);
  });
}

function exhibitionBuilding() {
  return model((g) => {
    const cream = 0xe7dcc2;
    block(g, 44, 5, 12, cream);
    block(g, 44.6, 0.6, 12.6, 0xd7c8a6, 0, 5);
    windows(g, { y: 1, z: 6.02, width: 40, height: 3.4, cols: 13, rows: 1, frame: 0xf4efe0 });
    for (const x of [-20, 20]) {
      block(g, 7, 9, 8, cream, x, 0, 0);
      spire(g, 3.6, 3.4, 0x7a8089, x, 9);
    }
    // entrance portico
    colonnade(g, { from: -4.5, to: 4.5, count: 4, y: 0, z: 7, h: 5, m: 0xf4efe0 });
    pediment(g, 12, 2.4, 1.2, cream, 0, 5, 7);
    // great octagonal drum and dome
    drum(g, 5.4, 6.4, 6, cream, 0, 5.6, 0, 8);
    drum(g, 5.6, 5.6, 0.7, 0xf4efe0, 0, 11.6, 0, 8);
    dome(g, 5.2, 0xd8d6cd, 0, 12.3, 0, { squash: 1.1, ribs: 16, ribColor: 0xf4efe0 });
    drum(g, 1.1, 1.4, 1.8, cream, 0, 18);
    spire(g, 0.9, 3.4, 0xc99a2e, 0, 19.8);
    spire(g, 0.08, 4, 0x4a4a44, 0, 23);
  });
}

function shrine() {
  return model((g) => {
    const stone = 0xd8cfb8;
    steps(g, 26, 26, 6, stone, 0, 0, 0);
    // square body ringed by columns
    block(g, 14, 7, 14, stone, 0, 2.1);
    for (let i = 0; i < 5; i++) {
      const t = -5 + i * 2.5;
      for (const [x, z] of [[t, 7.6], [t, -7.6], [7.6, t], [-7.6, t]]) drum(g, 0.4, 0.5, 6.4, 0xece5d2, x, 2.1, z, 12);
    }
    pediment(g, 9, 2.6, 1, stone, 0, 8.4, 7.6);
    pediment(g, 9, 2.6, 1, stone, 0, 8.4, -7.6);
    // stepped pyramid roof topped with a lantern
    for (let i = 0; i < 7; i++) block(g, 12 - i * 1.5, 1.1, 12 - i * 1.5, stone, 0, 9.1 + i * 1.1);
    block(g, 2, 3.6, 2, glass, 0, 16.8);
    spire(g, 1.6, 3.4, 0x8a8f94, 0, 20.4);
  });
}

export const melbourne = () => [
  landmark('Eureka Tower', eurekaTower(), 28, 4, { clear: [8, 8] }),
  landmark('Flinders Street Station', flindersStreet(), -10, 8, { clear: [27, 9] }),
  landmark('Royal Exhibition Building', exhibitionBuilding(), -8, -36, { clear: [25, 12] }),
  landmark('Shrine of Remembrance', shrine(), -52, -2, { clear: [15, 15] }),
];
