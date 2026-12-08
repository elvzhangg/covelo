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
	title: "Covelo Intelligence — Evaluating and Aligning AI for Real-World Use",
	description:
		"Audits, standards, and evals for the data models train and get tested on. Research priorities, alignment targets, and launch criteria set by a product's language, market, and users.",
	cta: {
		label: "Work with us",
	},
	conveyor: {
		label: "Work alongside teams at",
		logos: [
			{
				name: "Speak",
				src: "/logos/speak.svg",
				href: "https://www.speak.com/",
				scale: 1.22,
			},
			{
				name: "Simplify",
				src: "/logos/simplify-ai.svg",
				href: "https://simplify.jobs/",
				scale: 1,
			},
			{
				name: "Symbal",
				src: "/logos/symbal.svg",
				href: "https://www.symbal.ai/",
				scale: 1.18,
			},
			{
				name: "Midjourney",
				src: "/logos/midjourney.svg",
				href: "https://www.midjourney.com/",
				scale: 1.06,
			},
			{
				name: "UniPat AI",
				src: "/logos/unipat-ai.svg",
				href: "https://www.unipat.ai/",
				scale: 1.38,
			},
		],
	},
	hero: {
		eyebrow: "Covelo Advisors Limited",
		title: "Evaluating and Aligning AI for Real-World Use",
		lede: "A consultancy for teams building with AI: audits, standards, and evals for the data models train and get tested on, plus research priorities, alignment targets, and launch criteria set by a product's language, market, and users.",
	},
	areas: [
		{
			id: "data",
			href: "/data-evaluation",
			nav: "Data & Evaluation",
			title: "Data & Evaluation",
			pageTitle: "Data & Evaluation — Covelo Intelligence",
			description:
				"Audits of training and evaluation data, standards and provenance, and tests that measure a model on real tasks.",
			lede: "Audits of the data used to train and to test models, the standard and provenance that data has to meet, and evals that measure a model on real tasks.",
			blurb: "Audits, standards, and tests on real tasks.",
			kinds: [
				{
					title: "Data audits",
					text: "We audit the sets a team trains and tests on: what the records contain, and where they are thin, stale, or distorted.",
				},
				{
					title: "Standards and provenance",
					text: "Scope, freshness, and the line between a source and a claim drawn from it, written so a team can hold its own data and its suppliers' data to the same bar.",
				},
				{
					title: "Evaluation design",
					text: "The task, the standard of correctness, and the grader. Then a measure of how a model does on that task.",
				},
			],
		},
		{
			id: "applied",
			href: "/applied-research",
			nav: "Applied AI Research",
			title: "Applied AI Research",
			pageTitle: "Applied AI Research — Covelo Intelligence",
			description:
				"How a product is used — language, market, users — turned into research priorities, alignment targets, evaluation criteria, and launch decisions.",
			lede: "How a product is actually used, by real people, in a language and a market, turned into what the research should chase and what the model is aligned to.",
			blurb: "Use, turned into research and launch criteria.",
			kinds: [
				{
					title: "Research priorities",
					text: "From the way a product is used to the questions the research takes up next.",
				},
				{
					title: "Alignment targets",
					text: "What the model is held to in that language and that market, rather than a generic score.",
				},
				{
					title: "Launch criteria",
					text: "The same targets carried into go-to-market decisions: what has to be true of the model before a launch.",
				},
			],
		},
	],
	selected: {
		id: "selected",
		label: "Selected work",
		kicker: "Applied AI Research",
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
		eyebrow: "Applied AI Research",
		eyebrowHref: "/applied-research",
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
		close:
			"Provenance on the data. A written method on the test. The task taken from the work itself.",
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

export function currentPath(pathname: string) {
	if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
	return pathname;
}
