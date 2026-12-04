import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const html = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
const cname = readFileSync(new URL("../dist/CNAME", import.meta.url), "utf8").trim();
const source = readFileSync(new URL("../src/content/site.ts", import.meta.url), "utf8");

test("custom domain file", () => {
	assert.equal(cname, "covelointelligence.com");
});

test("home page states the consultancy and the contact", () => {
	assert.match(html, /Consulting on AI data and evaluation/);
	assert.match(html, /advisory firm/);
	assert.match(html, /Work with us/);
	assert.match(html, /mailto:elvis@covelointelligence\.com/);
	assert.match(html, /Data quality/);
	assert.match(html, /Data standards/);
	assert.match(html, /Model evaluation/);
	assert.match(html, /do not sell a software platform or datasets/);
	assert.match(html, /Covelo Advisors Limited/);
	assert.match(html, /Hong Kong/);
});

test("copy does not invent proof", () => {
	const banned = [
		/trusted by/i,
		/our clients/i,
		/customers include/i,
		/leaderboard/i,
		/\d+%/,
		/team of/i,
		/years of experience/i,
	];
	for (const pattern of banned) {
		assert.doesNotMatch(source, pattern);
		assert.doesNotMatch(html, pattern);
	}
});

test("canonical and title", () => {
	assert.match(html, /<title>Covelo Intelligence — Consulting on AI data and evaluation<\/title>/);
	assert.match(html, /rel="canonical" href="https:\/\/covelointelligence\.com\/"/);
});
