import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const html = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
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
	/\d+%/,
	/team of/i,
	/years of experience/i,
];

test("custom domain file", () => {
	assert.equal(cname, "covelointelligence.com");
});

test("home page states both lines of work and the contact", () => {
	assert.match(html, /A standard for the data\. A target for the use\./);
	assert.match(html, /We audit training and evaluation data/);
	assert.match(html, /research priorities, alignment targets/);
	assert.match(html, /Data and evaluation/);
	assert.match(html, /Applied AI research alignment/);
	assert.match(html, /Selected work/);
	assert.match(html, /href="\/work\/speak"/);
	assert.match(html, /Work with us/);
	assert.match(html, /mailto:contact@covelointelligence\.com/);
});

test("Speak note stays concrete", () => {
	assert.match(speak, /Simplified Chinese/);
	assert.match(speak, /mainland China/);
	assert.match(speak, /Chinese-language alignment and evaluation/);
	assert.match(speak, /go-to-market decisions/);
	assert.doesNotMatch(speak, /<img[^>]+speak/i);
	for (const pattern of banned) {
		assert.doesNotMatch(speak, pattern);
	}
});

test("copy stays off the retired lines", () => {
	for (const pattern of banned) {
		assert.doesNotMatch(source, pattern);
		assert.doesNotMatch(html, pattern);
	}
});

test("canonical and title", () => {
	assert.match(html, /<title>Covelo Intelligence — Data, evaluation, and applied alignment<\/title>/);
	assert.match(html, /rel="canonical" href="https:\/\/covelointelligence\.com\/"/);
});
