import sharp from "sharp";
import { speakCase } from "../content/cases/speak";
import { site } from "../content/site";
import { publishedWriting } from "./writing";

export interface OgCard {
	slug: string;
	path: string;
	eyebrow: string;
	title: string;
}

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

export async function ogCards(): Promise<OgCard[]> {
	const posts = await publishedWriting();
	return [
		{ slug: "home", path: "/", eyebrow: site.legalName, title: site.hero.title },
		...site.areas.map((area) => ({
			slug: area.href.slice(1),
			path: area.href,
			eyebrow: site.name,
			title: area.title,
		})),
		{
			slug: "work-speak",
			path: speakCase.href,
			eyebrow: speakCase.kicker,
			title: speakCase.title,
		},
		{ slug: "writing", path: "/writing", eyebrow: site.name, title: "Writing" },
		...posts.map((post) => ({
			slug: `writing-${post.id}`,
			path: `/writing/${post.id}`,
			eyebrow: post.data.category,
			title: post.data.title,
		})),
	];
}

/** Pages without their own card (such as the 404 page) share the home card. */
export async function ogImagePath(pathname: string): Promise<string> {
	const path = pathname.replace(/\/+$/, "") || "/";
	const card = (await ogCards()).find((c) => c.path === path);
	return `/og/${card?.slug ?? "home"}.png`;
}

const escape = (text: string) =>
	text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function wrap(text: string, maxChars: number): string[] {
	const lines: string[] = [];
	let line = "";
	for (const word of text.split(/\s+/)) {
		if (line && (line + " " + word).length > maxChars) {
			lines.push(line);
			line = word;
		} else {
			line = line ? `${line} ${word}` : word;
		}
	}
	if (line) lines.push(line);
	return lines;
}

export async function renderOgPng(card: OgCard): Promise<Buffer> {
	const lines = wrap(card.title, 30).slice(0, 4);
	const fontSize = lines.length > 3 ? 60 : 68;
	const lineHeight = fontSize * 1.12;
	const top = 330 - ((lines.length - 1) * lineHeight) / 2;
	const serif = "Newsreader, Georgia, 'DejaVu Serif', serif";
	const sans = "Inter, 'Helvetica Neue', Arial, 'DejaVu Sans', sans-serif";

	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_WIDTH}" height="${OG_HEIGHT}" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}">
	<rect width="100%" height="100%" fill="#ffffff"/>
	<rect x="0" y="${OG_HEIGHT - 12}" width="${OG_WIDTH}" height="12" fill="#123C38"/>
	<g transform="translate(80 72) scale(0.875)">
		<rect width="64" height="64" rx="12" fill="#F3F0EA"/>
		<path fill="#123C38" d="M41.89 46.58A18.5 18.5 0 1 1 41.89 17.42L36.9 23.8A10.4 10.4 0 1 0 36.9 40.2Z"/>
		<rect x="44.6" y="24.2" width="8" height="15.6" fill="#123C38"/>
	</g>
	<text x="152" y="112" font-family="${sans}" font-size="28" font-weight="500" fill="#191917">${escape(site.name)}</text>
	<text x="80" y="${top - lineHeight}" font-family="${sans}" font-size="22" letter-spacing="3" fill="#6B665F">${escape(card.eyebrow.toUpperCase())}</text>
	${lines
		.map(
			(line, i) =>
				`<text x="80" y="${top + i * lineHeight}" font-family="${serif}" font-size="${fontSize}" fill="#191917">${escape(line)}</text>`,
		)
		.join("\n\t")}
	<text x="80" y="${OG_HEIGHT - 60}" font-family="${sans}" font-size="24" fill="#6B665F">${escape(site.domain)}</text>
</svg>`;

	return sharp(Buffer.from(svg)).png().toBuffer();
}
