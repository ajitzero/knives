import { z } from 'astro/zod';

export const snippetTagLabels = {
	button: 'Button',
	card: 'Card',
	input: 'Input',
	popover: 'Popover',
	group: 'Group',
	list: 'List',
	tabs: 'Tabs',
	visualization: 'Visualization',
} as const satisfies Record<string, string>;

export type SnippetTag = keyof typeof snippetTagLabels;

const snippetTagIds = Object.keys(snippetTagLabels) as [SnippetTag, ...SnippetTag[]];

export const snippetTagSchema = z.enum(snippetTagIds);
