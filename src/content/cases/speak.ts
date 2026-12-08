/**
 * Speak case study. No metrics, quotes, named people, or other customers.
 * Covelo worked alongside Speak's team. The product engineering stayed with Speak.
 */
import speakStudy from "../../assets/cases/speak-study.svg";

export const speakCase = {
	id: "selected",
	label: "Selected work",
	kicker: "Applied AI Research",
	title: "Taking Speak to China",
	summary:
		"Covelo worked alongside Speak's team on bringing an AI English tutor to mainland China: positioning, channels, localization, pricing, and launch sequencing, with Chinese-language evaluation behind the launch decision.",
	href: "/work/speak",
	link: "Read the note",
	image: speakStudy,
	imageAlt: "Abstract study: a spoken waveform beside the character for speech",
	logo: "/logos/speak.svg",
	logoAlt: "Speak",
	pageTitle: "Taking Speak to China — Covelo Intelligence",
	description:
		"How Covelo worked alongside Speak's team on a go-to-market for mainland China, with Chinese-language evaluation setting the bar for launch.",
	eyebrow: "Applied AI Research",
	eyebrowHref: "/applied-research",
	back: "Back to the homepage",
	sections: [
		{
			heading: "Context",
			paragraphs: [
				"Speak is an AI app for learning to speak English. Lessons are built from phrases people actually use, practiced until those patterns feel natural, then tried in conversation with a tutor model that responds and comments on pronunciation and phrasing. It grew up in other markets, and those learners shaped both the product and the way it was sold.",
				"The work with Covelo was about bringing that product into mainland China. English learning there is a crowded, long-established category, and the people deciding whether to try a speaking app, and whether to keep paying for it, are not the same as in Speak's existing markets. The question was not only whether the product works for Chinese learners, but how it should be presented, found, priced, and introduced so that it makes sense to them.",
				"Covelo worked alongside Speak's team. The engineering of the product stayed with Speak. Covelo's part was the go-to-market thinking for China, and the evaluation work that told the team when the product was ready to meet that market.",
			],
		},
		{
			heading: "The work",
			paragraphs: [] as string[],
			subsections: [
				{
					heading: "Positioning",
					paragraphs: [
						"Positioning started from who is choosing. Adult learners want to speak with confidence at work, while travelling, or in daily life, and many have studied English for years without much chance to say it out loud. For younger learners, a parent is often the one who judges the product and pays for it, and a parent weighs progress, structure, and trust differently from the learner. The work set out what Speak should mean to each group, and what it should not claim to be.",
					],
				},
				{
					heading: "How learners choose",
					paragraphs: [
						"Chinese users find, judge, and pay for learning apps in their own ways: through recommendations and content they already follow, through the platforms they use every day, and through comparisons with tutors, courses, and other apps they know. The work mapped how a learner or a parent moves from first hearing about a product to trusting it enough to pay, and where Speak needed to show up along that path. Channel and distribution choices followed from that map, weighing reach against the kind of trust each route builds.",
					],
				},
				{
					heading: "Localization",
					paragraphs: [
						"Localizing meant more than translating. The product experience, the onboarding, the lesson content, and the messaging around them were reviewed for whether they fit mainland China: the examples learners meet, the goals the product speaks to, the tone of its feedback, and the way it explains what speaking practice is for. Messaging was written for how Chinese learners and parents talk about learning English, rather than carried over from another market.",
					],
				},
				{
					heading: "Pricing and packaging",
					paragraphs: [
						"Pricing and packaging were shaped around how people in China expect to pay for learning, and what they compare a speaking app against. The work considered how to frame value for a learner paying for themselves and for a parent paying for a child, how trial and commitment should be structured, and how the offer should read next to familiar alternatives.",
					],
				},
				{
					heading: "Sequencing the launch",
					paragraphs: [
						"The launch was sequenced rather than switched on at once: which learners to reach first, which parts of the product to lead with, what to learn from early users before widening the audience, and what had to be true before each step. Each stage was tied to evidence from use, so the next decision rested on what learners actually did.",
					],
				},
				{
					heading: "Launch readiness",
					paragraphs: [
						"Supporting the market work, Covelo designed Chinese-language tests built from what learners do in the product: attempt a phrase, receive a correction, try again, and hold a short conversation. They look at the errors Mandarin speakers tend to make in English, at code-switching between Chinese and English inside a single attempt, at whether feedback is specific and pitched in the right tone, and at whether content fits mainland China.",
						"Those observations became alignment targets and launch-readiness criteria. A model was not treated as ready because it looked strong in another market. It was ready when it met a shared standard drawn from Chinese learners using the product, so the market launch rested on evidence rather than impression.",
					],
				},
			],
		},
		{
			heading: "What it shows",
			paragraphs: [
				"The go-to-market and the product were held to the same picture of Chinese learners: how they choose, how they speak, and what they need to hear. Positioning, channels, pricing, and the decision to launch all came from that picture.",
				"A launch shaped by the market, the language, and the users is the kind of work Covelo does.",
			],
		},
	],
};
