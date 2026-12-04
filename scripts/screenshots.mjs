// Full-page screenshots of the key pages at desktop and mobile widths.
//
//   npm run build && npm run screenshots
//
// Serves dist/ with `astro preview` unless BASE_URL points at a running server.
// Writes PNGs to screenshots/ (or OUT_DIR). Reduced motion is emulated so the
// conveyor and reveal animations hold still and shots are comparable run to run.
// Set CHROME_PATH to use an installed Chrome instead of Playwright's Chromium.

import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright";

const pages = [
	["home", "/"],
	["data-evaluation", "/data-evaluation"],
	["applied-research", "/applied-research"],
	["work-speak", "/work/speak"],
	["writing", "/writing"],
	["writing-post", "/writing/zero-out-of-eight"],
];

const viewports = {
	desktop: { width: 1440, height: 900 },
	mobile: { width: 390, height: 844, isMobile: true, deviceScaleFactor: 2 },
};

const port = Number(process.env.PORT ?? 4329);
const outDir = process.env.OUT_DIR ?? "screenshots";
let baseUrl = process.env.BASE_URL;
let server;

async function waitFor(url, timeoutMs = 20000) {
	const start = Date.now();
	while (Date.now() - start < timeoutMs) {
		try {
			const res = await fetch(url);
			if (res.ok) return;
		} catch {
			// not up yet
		}
		await new Promise((r) => setTimeout(r, 250));
	}
	throw new Error(`Timed out waiting for ${url}`);
}

if (!baseUrl) {
	baseUrl = `http://localhost:${port}`;
	server = spawn("npx", ["astro", "preview", "--port", String(port)], { stdio: "ignore" });
	await waitFor(baseUrl);
}

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch(
	process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
);

try {
	for (const [vpName, viewport] of Object.entries(viewports)) {
		const { isMobile, deviceScaleFactor, ...size } = viewport;
		const context = await browser.newContext({
			viewport: size,
			isMobile,
			deviceScaleFactor,
			reducedMotion: "reduce",
		});
		const page = await context.newPage();
		for (const [name, path] of pages) {
			await page.goto(new URL(path, baseUrl).href, { waitUntil: "networkidle" });
			await page.evaluate(() => document.fonts.ready);
			const file = join(outDir, `${name}-${vpName}.png`);
			await page.screenshot({ path: file, fullPage: true });
			console.log(file);
		}
		await context.close();
	}
} finally {
	await browser.close();
	server?.kill();
}
