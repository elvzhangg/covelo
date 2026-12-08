import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const html = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
const data = readFileSync(new URL("../dist/data-evaluation/index.html", import.meta.url), "utf8");
const applied = readFileSync(
	new URL("../dist/applied-research/index.html", import.meta.url),
	"utf8",
);
const speak = readFileSync(new URL("../dist/work/speak/index.html", import.meta.url), "utf8");
const cname = readFileSync(new URL("../dist/CNAME", import.meta.url), "utf8").trim();
const source = readFileSync(new URL("../src/content/site.ts", import.meta.url), "utf8");

const banned = [
	/Hong Kong/i,
	/Elvis/i,
	/elvis@/i,
	/consulting engagement/i,
	/the practice is/i,
	/we advise/i,
	/leaves with/i,
	/the engagement is/i,
	/behind the advice/i,
	/do not sell/i,
	/do not hand over/i,
	/not offering a benchmark/i,
	/trusted by/i,
	/our clients/i,
	/customers include/i,
	/leaderboard/i,
	/team of/i,
	/years of experience/i,
];

test("custom domain file", () => {
	assert.equal(cname, "covelointelligence.com");
});

test("home hero spans both lines and the tabs are top-level links", () => {
	assert.match(html, /Evaluating and Aligning AI for Real-World Use/);
	assert.match(html, /Audits, standards, and evals for the data/);
	assert.match(html, /language, market, and users/);
	assert.match(html, /href="\/data-evaluation"/);
	assert.match(html, /href="\/applied-research"/);
	assert.match(html, /Data &amp; Evaluation/);
	assert.match(html, /Applied AI Research/);
	assert.match(html, /Selected work/);
	assert.match(html, /Taking Speak to China/);
	assert.match(html, /href="\/work\/speak"/);
	assert.match(html, /Work alongside teams at/);
	assert.match(html, /alt="Speak"/);
	assert.match(html, /alt="Simplify"/);
	assert.match(html, /simplify\.jobs/);
	assert.match(html, /alt="Symbal"/);
	assert.match(html, /alt="Midjourney"/);
	assert.match(html, /alt="UniPat AI"/);
	assert.match(html, /Zero Out of Eight Is Not a Hard Task/);
	assert.match(html, /Hard Is Not the Same as Relevant/);
	assert.match(html, /mailto:contact@covelointelligence\.com/);
});

test("each area page marks its own tab", () => {
	assert.match(data, /href="\/data-evaluation" aria-current="page"/);
	assert.match(data, /Data audits/);
	assert.doesNotMatch(data, /href="\/applied-research" aria-current="page"/);
	assert.match(applied, /href="\/applied-research" aria-current="page"/);
	assert.match(applied, /Research priorities/);
	assert.match(applied, /Selected work/);
	assert.match(applied, /href="\/work\/speak"/);
	assert.doesNotMatch(applied, /href="\/data-evaluation" aria-current="page"/);
});

test("Speak note stays concrete and tied to applied research", () => {
	assert.match(speak, /Taking Speak to China/);
	assert.match(speak, /mainland China/);
	assert.match(speak, /Positioning/);
	assert.match(speak, /Sequencing the launch/);
	assert.match(speak, /Chinese-language tests/);
	assert.match(speak, /code-switching/);
	assert.match(speak, /alignment targets/);
	assert.match(speak, /shared standard/);
	assert.match(speak, /src="\/logos\/speak.svg"/);
	assert.match(speak, /src="\/_astro\/speak-study\.[^"]+\.svg"/);
	assert.match(speak, /href="\/applied-research"/);
	assert.doesNotMatch(speak, /speak\.com\/.+\.(png|jpg|webp)/i);
	for (const pattern of banned) {
		assert.doesNotMatch(speak, pattern);
	}
});

test("copy stays off the retired lines", () => {
	for (const pattern of banned) {
		assert.doesNotMatch(source, pattern);
		assert.doesNotMatch(html, pattern);
		assert.doesNotMatch(data, pattern);
		assert.doesNotMatch(applied, pattern);
	}
});

test("canonical and title", () => {
	assert.match(
		html,
		/<title>Covelo Intelligence — Evaluating and Aligning AI for Real-World Use<\/title>/,
	);
	assert.match(html, /rel="canonical" href="https:\/\/covelointelligence\.com\/"/);
});

test("every page has its own open graph image", () => {
	const pages = {
		"index.html": "home",
		"data-evaluation/index.html": "data-evaluation",
		"applied-research/index.html": "applied-research",
		"work/speak/index.html": "work-speak",
		"writing/index.html": "writing",
		"writing/zero-out-of-eight/index.html": "writing-zero-out-of-eight",
		"writing/hard-is-not-relevant/index.html": "writing-hard-is-not-relevant",
	};
	for (const [file, slug] of Object.entries(pages)) {
		const page = readFileSync(new URL(`../dist/${file}`, import.meta.url), "utf8");
		const url = `https://covelointelligence.com/og/${slug}.png`;
		assert.ok(page.includes(`property="og:image" content="${url}"`), file);
		assert.ok(page.includes(`name="twitter:image" content="${url}"`), file);
		const png = readFileSync(new URL(`../dist/og/${slug}.png`, import.meta.url));
		assert.equal(png.subarray(1, 4).toString(), "PNG");
		assert.equal(png.readUInt32BE(16), 1200);
		assert.equal(png.readUInt32BE(20), 630);
	}
});
