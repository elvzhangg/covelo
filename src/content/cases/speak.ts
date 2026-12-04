/**
 * Speak case study. No metrics, quotes, named people, or other customers.
 * Covelo worked alongside Speak's team. The product engineering stayed with Speak.
 */
import speakStudy from "../../assets/cases/speak-study.svg";

export const speakCase = {
	id: "selected",
	label: "Selected work",
	kicker: "Applied AI Research",
	title: "Aligning Speak for Chinese learners and the China market",
	summary:
		"Covelo worked alongside Speak's team on model evaluation and alignment for Chinese learners, and on how that evidence informed a China go-to-market.",
	href: "/work/speak",
	link: "Read the note",
	image: speakStudy,
	imageAlt: "Abstract study: a spoken waveform beside the character for speech",
	logo: "/logos/speak.svg",
	logoAlt: "Speak",
	pageTitle: "Aligning Speak for Chinese learners and the China market — Covelo Intelligence",
	description:
		"How Covelo worked alongside Speak's team on Chinese-language evaluation, alignment, and a China go-to-market.",
	eyebrow: "Applied AI Research",
	eyebrowHref: "/applied-research",
	back: "Back to the homepage",
	sections: [
		{
			heading: "Context",
			paragraphs: [
				"Speak is an AI app for learning to speak English. Lessons are built from phrases people actually use, practiced until those patterns feel natural, then tried in conversation with a tutor model that responds and comments on pronunciation and phrasing. It grew up in other markets, and those learners shaped what the models were asked to do.",
				"The work with Covelo was about a different setting. Speak was expanding into mainland China, where the learners, the language around them, and what people expect of a speaking product are not the same. Many learners are Mandarin speakers meeting English, and the product has to make sense to people whose daily language and sense of tone are Chinese. A model that holds up in Speak's existing markets can still miss the errors a Mandarin speaker actually makes, the way a learner mixes Chinese and English in one attempt, the feedback they will trust, and the content that belongs in a lesson for this market.",
				"Covelo worked alongside Speak's team. The engineering of the product stayed with Speak. Covelo's part was evaluation of the models, alignment of those models to how Chinese learners use the product, and market judgment drawn from the same evidence.",
			],
		},
		{
			heading: "The work",
			paragraphs: [] as string[],
			subsections: [
				{
					heading: "Evaluation",
					paragraphs: [
						"The evaluation was a design for Chinese-language tests that measure model behavior on real learner tasks, rather than a generic score of language ability. The tasks follow what people do in the product: attempt a phrase, receive a correction, try again, and hold a short conversation.",
						"The tests look at errors Mandarin speakers tend to make in English, and at whether the model notices those errors rather than some other set of mistakes. They look at code-switching, when a learner moves between Chinese and English inside a single attempt. They look at feedback quality: whether a correction is specific enough to use, and whether it points at what the learner just did. Tone and register sit in the same measure, because a correction can be accurate and still be too blunt, too familiar, or too stiff. They also look at cultural and content appropriateness: whether examples and assumptions fit mainland China or have been carried over from somewhere else.",
						"Together, that design is a shared way for Speak's team and Covelo to look at a model: the same tasks, the same kinds of failure, the same words for what went wrong.",
					],
				},
				{
					heading: "Alignment",
					paragraphs: [
						"Alignment turns that picture of use into targets the models are held to. The question is not an abstract idea of fluency. It is what Chinese learners actually do: which prompts they attempt, where they hesitate, how they mix languages, and what kind of response lets them go on.",
						"Those observations become alignment targets. A change to a model is pointed at those targets, and a launch is judged by criteria that come from the same use. If a behavior matters in practice and the tests do not cover it, the tests are incomplete. If a test rewards something learners do not encounter, it does not belong in the bar for release. Covelo worked with Speak's team so the use and the criteria stay tied together.",
					],
				},
				{
					heading: "Market",
					paragraphs: [
						"The China go-to-market work uses the same evidence. What to emphasize, what a learner in mainland China should meet first, and what the product should not promise were informed by how people use the speaking experience, not by a separate story about the market. Evaluation, alignment, and go-to-market are one thread. Usage tells the tests what to measure. The tests tell the models what they are held to. Both inform how the product should meet the market.",
					],
				},
			],
		},
		{
			heading: "What it changed",
			paragraphs: [
				"The change is qualitative. There is a shared standard for what good means in Chinese for this product: which errors matter, how mixed-language speech should be handled, what feedback should feel like, and what content fits the market. Launch criteria are tied to that real use. A model is not treated as ready because it looks strong in another market, or because a general impression improved. It is ready when it meets the criteria that came from Chinese learners using the product.",
				"That shared standard is what the work produced.",
			],
		},
	],
};
