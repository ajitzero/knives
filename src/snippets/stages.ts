import { z } from 'astro/zod';

const snippetStageIds = ['alpha', 'beta', 'not baseline', 'stable', 'dropped'] as const;

export type SnippetStage = (typeof snippetStageIds)[number];

export const snippetStageSchema = z.enum(snippetStageIds);

export interface SnippetStageBadge {
	label: string;
}

export interface SnippetStageMeta {
	label: string;
	/** Shown as a Pico tooltip beside the stage on the snippet page. */
	tooltip?: string;
	/** Short marker in the sidebar; stages without one show no badge. */
	badge?: SnippetStageBadge;
}

export const snippetStages: Record<SnippetStage, SnippetStageMeta> = {
	alpha: {
		label: 'Alpha',
		tooltip: 'Works, but early API. Subject to change when I get better ideas.',
		badge: {
			label: 'Alpha',
		},
	},
	beta: {
		label: 'Beta',
		tooltip: 'Practically production-ready, but still needs testing in more scenarios.',
		badge: {
			label: 'Beta',
		},
	},
	'not baseline': {
		label: 'Progressive',
		tooltip: 'Not baseline in all major browsers, but stable otherwise.',
		badge: {
			label: 'Progressive',
		},
	},
	stable: {
		label: 'Stable',
		tooltip: 'Production-ready.',
	},
	dropped: {
		label: 'Dropped',
		tooltip: 'Not recommended for use. Left in as a reference.',
		badge: {
			label: 'Dropped',
		},
	},
};
