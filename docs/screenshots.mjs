// Regenerates the README screenshots (docs/images/) and GIFs (docs/gifs/).
//   cd docs && npm install && npx playwright install chromium && npm run screenshots
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import GIFEncoder from 'gif-encoder-2';
import { PNG } from 'pngjs';

const root = join(fileURLToPath(import.meta.url), '..', '..');
const out = join(root, 'docs', 'images');
const gifs = join(root, 'docs', 'gifs');
await mkdir(out, { recursive: true });
await mkdir(gifs, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

const server = createServer(async (req, res) => {
  try {
    const path = normalize(new URL(req.url, 'http://x').pathname).replace(/^(\.\.[/\\])+/, '');
    const file = join(root, path.endsWith('/') ? path + 'index.html' : path);
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404).end();
  }
}).listen(0);
const base = `http://localhost:${server.address().port}/`;

// name, query string, what to capture
const shots = [
  ['hero', 'city=montreal&time=17.5&weather=clear', 'page'],
  ['london-rain', 'city=london&time=18.5&weather=rain', 'page'],
  ['montreal-snow', 'city=montreal&time=21&weather=snow', 'page'],
  ['mumbai-storm', 'city=mumbai&time=16&weather=storm', 'page'],
  ['landmark', 'city=london&time=15&weather=clear&focus=0', 'page'],
  ['controls', 'city=montreal&time=17.5&weather=clear', '#panel'],
];

const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
page.on('pageerror', (e) => console.error('page error:', e.message));
// Weather presets are used, so block the live weather request to keep shots deterministic.
await page.route('**/api.open-meteo.com/**', (route) => route.abort());

for (const [name, query, target] of shots) {
  await page.goto(`${base}?${query}`);
  await page.waitForTimeout(3500); // let the scene build and animations settle
  const path = join(out, `${name}.png`);
  if (target === 'page') await page.screenshot({ path });
  else await page.locator(target).screenshot({ path });
  console.log('wrote', path);
}

// ---- GIFs ----
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const GIF = { width: 720, height: 450 };
await page.setViewportSize(GIF);

// frames: [{ buf, delay }] -> animated gif
async function writeGif(name, frames) {
  const encoder = new GIFEncoder(GIF.width, GIF.height, 'neuquant', false);
  encoder.setRepeat(0);
  encoder.setQuality(25);
  encoder.start();
  for (const { buf, delay } of frames) {
    encoder.setDelay(delay);
    encoder.addFrame(PNG.sync.read(buf).data);
  }
  encoder.finish();
  const path = join(gifs, `${name}.gif`);
  await writeFile(path, encoder.out.getData());
  console.log('wrote', path, `${frames.length} frames`);
}

const open = async (query) => {
  await page.goto(`${base}?${query}`);
  await page.waitForTimeout(3000);
};

// Shots from URL presets (software rendering is too slow to film camera flights smoothly,
// so these are cuts between deterministic views).
async function tour(name, queries, delay) {
  const frames = [];
  for (const q of queries) {
    await open(q);
    frames.push({ buf: await page.screenshot(), delay });
  }
  await writeGif(name, frames);
}

// 1. Switching city.
await tour('cities', ['montreal', 'london', 'mumbai', 'vancouver', 'chennai', 'sanjose'].map((c) => `city=${c}&time=15&weather=clear`), 1500);

// 1b. Landmarks, close up.
await tour('landmarks', [0, 1, 2, 3, 4, 5].map((i) => `city=london&time=15&weather=clear&focus=${i}`), 1500);

// 2. A full day in Montreal.
await open('city=montreal&time=0&weather=clear');
const day = [];
for (let h = 0; h < 24; h += 1) {
  await page.$eval('#time', (el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, h);
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  await sleep(120);
  day.push({ buf: await page.screenshot(), delay: 160 });
}
await writeGif('day-cycle', day);

// 3. Weather presets in London.
await open('city=london&time=14&weather=clear');
const weather = [];
for (const w of ['clear', 'cloudy', 'fog', 'rain', 'snow', 'storm']) {
  await page.selectOption('#weather', w);
  await sleep(3500);
  weather.push({ buf: await page.screenshot(), delay: 1300 });
}
await writeGif('weather', weather);

await browser.close();
server.close();
