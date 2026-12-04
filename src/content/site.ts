/**
 * All public copy lives in this file.
 * Edit the strings here. Do not hard-code sentences in components.
 *
 * Describe the work: audits, standards, provenance, evals, measurement.
 * Do not announce the firm, the practice, or the engagement. Do not name
 * clients, metrics, a location, or a person.
 */
export const site = {
	name: "Covelo Intelligence",
	legalName: "Covelo Advisors Limited",
	url: "https://covelointelligence.com",
	domain: "covelointelligence.com",
	email: "contact@covelointelligence.com",
	title: "Covelo Intelligence — Data standards and model evaluation",
	description:
		"Covelo audits training and evaluation data, defines standards and provenance, and measures how models perform on a team's real tasks.",
	nav: [
		{ href: "#services", label: "Services" },
		{ href: "#approach", label: "Approach" },
	],
	cta: {
		label: "Work with us",
	},
	hero: {
		eyebrow: "Covelo Advisors Limited",
		title: "A standard for the data. A real test for the model.",
		lede: "We audit training and evaluation data, define the standards and provenance behind it, and design the tests that measure a model on a team's real tasks.",
	},
	services: {
		id: "services",
		label: "Services",
		title: "What we do",
		intro:
			"For the teams building and buying the models: what is in the data, what it is allowed to stand for, and how a model does on their tasks.",
		items: [
			{
				title: "Data quality",
				text: "We audit the data a team uses to train and to test models: what the records contain, where they are thin, stale, or distorted, and whether they are fit for the task.",
			},
			{
				title: "Data standards",
				text: "We define the standard a dataset has to meet, and the provenance behind each record. Scope, freshness, and the line between a source and a claim drawn from it. The same bar applies to a team's own data and to data from its suppliers.",
			},
			{
				title: "Model evaluation",
				text: "We design domain-specific evals and benchmarks around a team's real tasks, and measure how a model performs: the task, the standard of correctness, and how an answer is graded.",
			},
		],
	},
	approach: {
		id: "approach",
		label: "Point of view",
		title: "A score is not a standard.",
		paragraphs: [
			"A score is easy to produce and easy to misuse. A body of data can be large and still be the wrong record of the work. An evaluation can be difficult and still test something other than the job a model will be asked to do.",
			"Name what the data is allowed to stand for. Write the test so someone else can inspect it. Keep both close to the work they describe, rather than to a demonstration built for the sake of a number.",
		],
		lines: [
			"State the standard before you grow the set.",
			"Write the method before you use the score.",
			"Judge the model on the work, not on a stage set of the work.",
		],
		close: "Provenance on the data. A written method on the test. The task taken from the work itself.",
	},
	contact: {
		id: "contact",
		label: "Work with us",
		title: "Write to us.",
		text: "Tell us about the data, the standard, or the tasks you want measured.",
	},
	notFound: {
		title: "Page not found",
		text: "That address is not on this site.",
		home: "Back to the homepage",
	},
} as const;

export const mailto = `mailto:${site.email}`;
