/**
 * All public copy lives in this file.
 * Edit the strings here. Do not hard-code sentences in components.
 *
 * Covelo is an advisory practice. Say that in the supporting copy and the
 * call to action. Do not put "consulting" in the headline, and do not add
 * lines about what the firm does not sell. Do not add a location, a person's
 * name, clients, metrics, or team members.
 */
export const site = {
	name: "Covelo Intelligence",
	legalName: "Covelo Advisors Limited",
	url: "https://covelointelligence.com",
	domain: "covelointelligence.com",
	email: "contact@covelointelligence.com",
	title: "Covelo Intelligence — Data standards and model evaluation",
	description:
		"Covelo Advisors Limited advises on the quality of data used for AI, the standards that data should meet, and the evaluation of models.",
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
		lede: "We advise companies where those two meet: what their data is fit for, the standard it has to meet, and whether a model holds up against the work it is meant to do.",
	},
	services: {
		id: "services",
		label: "Services",
		title: "What we advise on",
		intro:
			"The practice is advice. A company leaves with a judgment, a written standard, or an evaluation design it can use.",
		items: [
			{
				title: "Data quality",
				text: "We look at the data a company uses, or plans to use, for AI: what the records actually contain, where they are thin, stale, or distorted, and whether they are fit for the decision or the system the company has in mind.",
			},
			{
				title: "Data standards",
				text: "We set down the standard that data has to meet. Scope, provenance, freshness, and the line between a source record and a claim drawn from it, so the company can hold its own data, and its suppliers' data, to something explicit.",
			},
			{
				title: "Model evaluation",
				text: "We design how a model should be tested against the company's own work: the task, the standard of correctness, how an answer is graded, and what a result is allowed to mean.",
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
		close: "That is the point of view behind the advice.",
	},
	contact: {
		id: "contact",
		label: "Work with us",
		title: "Write to us.",
		text: "Tell us what you want advice on.",
	},
	notFound: {
		title: "Page not found",
		text: "That address is not on this site.",
		home: "Back to the homepage",
	},
} as const;

export const mailto = `mailto:${site.email}`;
