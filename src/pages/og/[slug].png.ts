import type { APIRoute, GetStaticPaths } from "astro";
import { ogCards, renderOgPng, type OgCard } from "../../lib/og";

export const getStaticPaths = (async () =>
	(await ogCards()).map((card) => ({
		params: { slug: card.slug },
		props: { card },
	}))) satisfies GetStaticPaths;

export const GET: APIRoute<{ card: OgCard }> = async ({ props }) =>
	new Response(new Uint8Array(await renderOgPng(props.card)), {
		headers: { "Content-Type": "image/png" },
	});
