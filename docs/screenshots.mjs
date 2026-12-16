// Regenerates the README screenshots in docs/images/.
//   cd docs && npm install && npx playwright install chromium && npm run screenshots
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = join(fileURLToPath(import.meta.url), '..', '..');
const out = join(root, 'docs', 'images');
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

await browser.close();
server.close();
