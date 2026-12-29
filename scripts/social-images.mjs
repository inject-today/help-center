// Renders the share image (public/og.png, 1200×630) and the home-screen icon
// (public/apple-touch-icon.png, 180×180) in headless Chrome, using the site's
// own fonts. Run after changing the copy or the brand: `npm run social`.
// Needs Google Chrome installed.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import products from '../src/data/products.json' with { type: 'json' };

const root = new URL('../', import.meta.url);
const font = (pkg, file) =>
	readFileSync(new URL(`node_modules/@fontsource-variable/${pkg}/files/${file}`, root)).toString('base64');
const geist = font('geist', 'geist-latin-wght-normal.woff2');
const geistMono = font('geist-mono', 'geist-mono-latin-wght-normal.woff2');

const shared = `
	@font-face { font-family: Geist; src: url(data:font/woff2;base64,${geist}) format('woff2'); font-weight: 100 900; }
	@font-face { font-family: 'Geist Mono'; src: url(data:font/woff2;base64,${geistMono}) format('woff2'); font-weight: 100 900; }
	* { margin: 0; box-sizing: border-box; }
	html, body { background: #0e0f12; }
`;

const mark = (size) => `
	<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">
		<rect width="64" height="64" rx="15" fill="#17181d"/>
		<rect x="26" y="27" width="12" height="25" rx="6" fill="#f2f3f6"/>
		<circle cx="32" cy="16" r="7" fill="#38c975"/>
	</svg>`;

const og = `<!doctype html><html><head><style>${shared}
	body { width: 1200px; height: 630px; overflow: hidden; font-family: Geist; color: #f2f3f6; position: relative; }
	.glow { position: absolute; inset: -260px auto auto -200px; width: 900px; height: 700px;
		background: radial-gradient(closest-side, rgb(56 201 117 / 0.16), transparent); }
	.frame { position: absolute; inset: 72px 80px; display: flex; flex-direction: column; }
	.brand { display: flex; align-items: center; gap: 18px; font-size: 34px; font-weight: 650; letter-spacing: -0.035em; }
	.dot { display: inline-block; width: 9px; height: 9px; margin: 0 2px 0 3px; border-radius: 50%; background: #38c975;
		box-shadow: 0 0 0 4px rgb(56 201 117 / 0.22); }
	h1 { margin-top: auto; font-size: 76px; line-height: 1.02; font-weight: 640; letter-spacing: -0.04em; max-width: 920px; }
	h1 span { color: #8b8f9a; }
	.meta { margin-top: 36px; display: flex; gap: 28px; font: 500 22px/1 'Geist Mono'; color: #8b8f9a; letter-spacing: -0.01em; }
	.meta b { color: #38c975; font-weight: 500; }
</style></head><body>
	<div class="glow"></div>
	<div class="frame">
		<div class="brand">${mark(56)}<span>inject<span class="dot"></span>today</span></div>
		<h1>Community-driven help<br><span>for all things Roblox.</span></h1>
		<div class="meta"><span><b>●</b> Live status</span><span>${products.length} executors and tools</span><span>Written by the community</span></div>
	</div>
</body></html>`;

// iOS rounds the corners itself, so the icon is a full square.
const touch = `<!doctype html><html><head><style>${shared}
	body { width: 180px; height: 180px; background: #17181d; }
	svg { display: block; }
</style></head><body>
	<svg width="180" height="180" viewBox="0 0 64 64"><rect width="64" height="64" fill="#17181d"/>
	<rect x="26" y="27" width="12" height="25" rx="6" fill="#f2f3f6"/><circle cx="32" cy="16" r="7" fill="#38c975"/></svg>
</body></html>`;

const { chromium } = await import('playwright-core');
const browser = await chromium.launch({ channel: 'chrome' });
async function render(html, width, height, out) {
	const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
	await page.setContent(html);
	await page.evaluate(() => document.fonts.ready);
	writeFileSync(fileURLToPath(new URL(out, root)), await page.screenshot({ type: 'png' }));
	await page.close();
}
await render(og, 1200, 630, 'public/og.png');
await render(touch, 180, 180, 'public/apple-touch-icon.png');
await browser.close();
console.log('Wrote public/og.png and public/apple-touch-icon.png');
