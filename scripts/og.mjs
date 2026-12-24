/*
  Pictures for shared links and app icons, taken from the finished build:
  public/og/<name>.jpg at 1200 x 630 and the PNG icons from public/icon.svg.
  Run "npm run build", then "npm run og", then build again. CHROME_PATH selects
  the browser as in prerender.mjs.
*/
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const build = path.join(root, "build");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".json": "application/json" };
const PAGES = { home: "/", workouts: "/workouts/", "one-rep-max": "/one-rep-max/", calories: "/calories/", timetable: "/timetable/", about: "/about/", blog: "/blog/" };
const CLEAN = `
  .a11yp, .supb, .nav, .site-header__end, .crumbs, .stage__buttons, .board__play, .board__load { display: none !important }
  main > .wrap { margin-top: 32px !important }
  .page-head__row { min-height: 300px !important }
  .page-head__text { padding-block: 24px 32px !important }
  .stage { --height: 440px !important }
`;

const server = http.createServer((request, response) => {
  let file = path.join(build, decodeURIComponent(new URL(request.url, "http://localhost").pathname));
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!fs.existsSync(file)) return response.writeHead(404).end();
  response.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
  return fs.createReadStream(file).pipe(response);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" });

fs.mkdirSync(path.join(root, "public/og"), { recursive: true });
const context = await browser.newContext({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce", colorScheme: "light", bypassCSP: true, serviceWorkers: "block" });
for (const [name, address] of Object.entries(PAGES)) {
  const page = await context.newPage();
  await page.goto(origin + address, { waitUntil: "load" });
  await page.addStyleTag({ content: CLEAN });
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(root, `public/og/${name}.jpg`), type: "jpeg", quality: 84 });
  await page.close();
}

const icon = fs.readFileSync(path.join(root, "public/icon.svg"), "utf8");
for (const [file, size, scale] of [["apple-touch-icon.png", 180, 0.84], ["icon-192.png", 192, 1], ["icon-512.png", 512, 1], ["icon-maskable-512.png", 512, 0.72]]) {
  const page = await context.newPage();
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>body{margin:0;background:#0f7b5a}svg{display:block;width:${size}px;height:${size}px;transform:scale(${scale})}</style>${icon}`);
  await page.screenshot({ path: path.join(root, "public", file) });
  await page.close();
}
await browser.close();
server.close();
console.log(`og: wrote ${Object.keys(PAGES).length} pictures and 4 icons.`);
