/**
 * All public copy lives in this file.
 * Edit the strings here. Do not hard-code sentences in components.
 *
 * This site describes a consultancy. Do not add product, platform, or
 * dataset-for-sale language. Do not add clients, metrics, or team members
 * unless they are real and have been explicitly approved.
 */
export const site = {
	name: "Covelo Intelligence",
	legalName: "Covelo Advisors Limited",
	url: "https://covelointelligence.com",
	domain: "covelointelligence.com",
	email: "elvis@covelointelligence.com",
	contactName: "Elvis Zhang",
	location: "Hong Kong",
	title: "Covelo Intelligence — Consulting on AI data and evaluation",
	description:
		"Covelo Advisors Limited is a Hong Kong consultancy. We advise companies on AI data quality, data standards, and model evaluation.",
	nav: [
		{ href: "#services", label: "Services" },
		{ href: "#approach", label: "Approach" },
	],
	cta: {
		label: "Work with us",
	},
	hero: {
		eyebrow: "Covelo Advisors Limited · Hong Kong",
		title: "Consulting on AI data and evaluation.",
		lede: "We help companies with AI data quality, data standards, and model evaluation. Covelo is an advisory firm. The engagement is the work. We do not sell a software platform or datasets.",
	},
	services: {
		id: "services",
		label: "Services",
		title: "Consulting engagements",
		intro:
			"Companies hire Covelo Advisors Limited for the advice. An engagement ends in a judgment, a written standard, or an evaluation design the company can use. We do not hand over software, and we do not supply a dataset.",
		items: [
			{
				title: "Data quality",
				text: "A consulting engagement on the data a company uses, or plans to use, for AI. We look at what the records actually contain, where they are thin, stale, or distorted, and whether they are fit for the decision or the system the company has in mind.",
			},
			{
				title: "Data standards",
				text: "A consulting engagement to set down the standard that data has to meet. Scope, provenance, freshness, and the line between a source record and a claim drawn from it, written so the company can hold its own data, and its suppliers' data, to something explicit.",
			},
			{
				title: "Model evaluation",
				text: "A consulting engagement on how a model should be tested against the company's own work. We help define the task, the standard of correctness, how an answer is graded, and what a result is allowed to mean. The company keeps the design. We are not offering a benchmark as a product.",
			},
		],
	},
	approach: {
		id: "approach",
		label: "Point of view",
		title: "The thinking behind the advice",
		paragraphs: [
			"A score is easy to produce and easy to misuse. A body of data can be large and still be the wrong record of the work. An evaluation can be difficult and still test something other than the job a model will be asked to do.",
			"The advice starts from the other end. Name what the data is allowed to stand for. Write the test so someone else can inspect it. Keep both close to the work they describe, rather than to a demonstration built for the sake of a number.",
		],
		lines: [
			"State the standard before you grow the set.",
			"Write the method before you use the score.",
			"Judge the model on the work, not on a stage set of the work.",
		],
		close: "That is the expertise behind the consultancy. It is how we advise.",
	},
	contact: {
		id: "contact",
		label: "Work with us",
		title: "Start a consulting conversation.",
		text: "Covelo Advisors Limited is based in Hong Kong. Write to Elvis Zhang and say what you want advice on.",
	},
	notFound: {
		title: "Page not found",
		text: "That address is not on this site.",
		home: "Back to the homepage",
	},
} as const;

export const mailto = `mailto:${site.email}`;
