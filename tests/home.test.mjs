import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const html = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
const cname = readFileSync(new URL("../dist/CNAME", import.meta.url), "utf8").trim();
const source = readFileSync(new URL("../src/content/site.ts", import.meta.url), "utf8");

test("custom domain file", () => {
	assert.equal(cname, "covelointelligence.com");
});

test("home page states the position and the contact", () => {
	assert.match(html, /A standard for the data\. A real test for the model\./);
	assert.match(
		html,
		/We audit training and evaluation data, define the standards and provenance behind it, and design the tests that measure a model on a team(?:'|&#39;)s real tasks\./,
	);
	assert.match(html, /Work with us/);
	assert.match(html, /mailto:contact@covelointelligence\.com/);
	assert.match(html, /Data quality/);
	assert.match(html, /Data standards/);
	assert.match(html, /Model evaluation/);
	assert.match(html, /Covelo Advisors Limited/);
});

test("copy stays off the retired lines", () => {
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
	for (const pattern of banned) {
		assert.doesNotMatch(source, pattern);
		assert.doesNotMatch(html, pattern);
	}
});

test("canonical and title", () => {
	assert.match(html, /<title>Covelo Intelligence — Data standards and model evaluation<\/title>/);
	assert.match(html, /rel="canonical" href="https:\/\/covelointelligence\.com\/"/);
});
