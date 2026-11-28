import { z } from 'astro/zod';

const snippetStageIds = ['alpha', 'not baseline', 'stable'] as const;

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
	},
	'not baseline': {
		label: 'Not Baseline',
		tooltip: 'Not baseline in all major browsers.',
		badge: {
			label: 'Experimental',
		},
	},
	stable: {
		label: 'Stable',
		badge: {
			label: 'Stable',
		},
	},
};
