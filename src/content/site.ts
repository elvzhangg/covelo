/**
 * All public copy lives in this file.
 * Edit the strings here. Do not hard-code sentences in components.
 *
 * Describe the work. Do not announce the firm or the engagement.
 * The Speak note is the only case on the site. Do not add metrics,
 * quotes, outcomes, dates, or named people to it.
 */
export const site = {
	name: "Covelo Intelligence",
	legalName: "Covelo Advisors Limited",
	url: "https://covelointelligence.com",
	domain: "covelointelligence.com",
	email: "contact@covelointelligence.com",
	title: "Covelo Intelligence — Data, evaluation, and applied alignment",
	description:
		"Covelo audits training and evaluation data, designs the tests that measure models on real tasks, and turns how a product is used into research priorities, alignment targets, and launch criteria.",
	nav: [
		{ href: "#work", label: "Work" },
		{ href: "#selected", label: "Selected" },
		{ href: "#approach", label: "Approach" },
	],
	cta: {
		label: "Work with us",
	},
	hero: {
		eyebrow: "Covelo Advisors Limited",
		title: "A standard for the data. A target for the use.",
		lede: "We audit training and evaluation data, set its standards and provenance, and design the tests that measure a model on real tasks. With application teams, we turn how a product is actually used — the language, the market, the user — into research priorities, alignment targets, and the criteria a launch has to meet.",
	},
	practices: {
		id: "work",
		label: "Work",
		title: "Two lines of work",
		items: [
			{
				title: "Data and evaluation",
				text: "Audits of the data used to train and to test models, the standard and provenance that data has to meet, and evals that measure a model on real tasks.",
				points: [
					"Audit training and evaluation sets for what the records contain, and where they are thin, stale, or distorted.",
					"Define scope, freshness, and provenance, including the line between a source and a claim drawn from it.",
					"Design the task, the standard of correctness, and the grader, then measure how a model does.",
				],
			},
			{
				title: "Applied AI research alignment",
				text: "With application teams, turn how a product is used by real people — in a language, in a market — into what the research should chase and what the model is aligned to.",
				points: [
					"Translate that use into research priorities.",
					"Set alignment targets and evaluation criteria from the use, not from a generic benchmark.",
					"Carry the same criteria into go-to-market decisions: what the model has to get right for a launch.",
				],
			},
		],
	},
	selected: {
		id: "selected",
		label: "Selected work",
		title: "Speak",
		text: "Speak is an AI language-learning app: phrases people actually use, practiced until they are natural, then tried in conversation with a tutor model. Covelo works with Speak on Chinese-language alignment and evaluation of those models, and on the criteria behind a China go-to-market.",
		href: "/work/speak",
		link: "Read the note",
	},
	speak: {
		path: "/work/speak",
		title: "Speak — Covelo Intelligence",
		description:
			"Covelo works with Speak on Chinese-language alignment and evaluation of its tutoring models, and on the criteria behind a China go-to-market.",
		eyebrow: "Selected work",
		name: "Speak",
		context: [
			"Speak is an AI language-learning app built to get people speaking. Lessons teach the phrases people actually use, practice repeats those patterns until they are natural, and a tutor model then holds a conversation and comments on pronunciation and phrasing.",
			"English speakers can study several languages on it, including Simplified Chinese. Speak also publishes a site for mainland China.",
		],
		workTitle: "The work",
		work: [
			"Covelo supports Speak on aligning its models with Chinese, and on the China go-to-market.",
			"The work is Chinese-language alignment and evaluation of the tutoring models, and a definition of what good looks like for Chinese learners and speakers: the phrases, the pronunciation, the conversation.",
			"That picture of use — how people practice and speak, and what a China launch has to get right — is turned into research priorities, alignment targets, evaluation criteria, and go-to-market decisions.",
		],
		back: "Back to the homepage",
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
		text: "Tell us about the data, the eval, or the use you want a model held to.",
	},
	notFound: {
		title: "Page not found",
		text: "That address is not on this site.",
		home: "Back to the homepage",
	},
} as const;

export const mailto = `mailto:${site.email}`;
