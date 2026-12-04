import { getCollection, type CollectionEntry } from "astro:content";

export type WritingPost = CollectionEntry<"writing">;

export async function publishedWriting(): Promise<WritingPost[]> {
	const posts = await getCollection("writing");
	return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
