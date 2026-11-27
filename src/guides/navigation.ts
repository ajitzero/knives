import type { CollectionEntry } from 'astro:content';

export type Guide = CollectionEntry<'guides'>;

/**
 * Guides can be pinned with `order` (lower first). Unpinned guides fall back
 * to newest-first by `pubDate`, then title, so a freshly written guide shows
 * up without extra bookkeeping.
 */
export function sortGuides(guides: Guide[]): Guide[] {
	return guides.toSorted((a, b) => {
		const aOrder = a.data.order ?? Number.POSITIVE_INFINITY;
		const bOrder = b.data.order ?? Number.POSITIVE_INFINITY;
		if (aOrder !== bOrder) return aOrder - bOrder;

		const date = (b.data.pubDate?.valueOf() ?? 0) - (a.data.pubDate?.valueOf() ?? 0);
		if (date !== 0) return date;

		return a.data.title.localeCompare(b.data.title);
	});
}

/** The curated subset shown in the sidebar, in reading order. */
export function sidebarGuides(guides: Guide[]): Guide[] {
	return sortGuides(guides.filter((guide) => guide.data.sidebar));
}
