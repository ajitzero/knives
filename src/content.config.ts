import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { snippetTagSchema } from './snippets/tags';
import { snippetStageSchema } from './snippets/stages';
import { snippetVariantSchema } from './snippets/variants';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
		}),
});

const guides = defineCollection({
	// Flat collection: nested folders are allowed and become part of the id
	// (and therefore the /guides/<id>/ route), but there is no hierarchy.
	loader: glob({ base: './src/content/guides', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string().trim().min(1),
		// Manual pin; lower comes first. Unpinned guides sort newest-first.
		order: z.number().int().optional(),
		pubDate: z.coerce.date().optional(),
		// Curated: only guides opted in appear in the sidebar.
		sidebar: z.boolean().default(false),
		updatedDate: z.coerce.date().optional(),
	}),
});

const snippets = defineCollection({
	loader: glob({
		base: './src/content/snippets',
		pattern: '**/README.md',
		generateId: ({ entry }) => entry.replace(/\/README\.md$/, ''),
	}),
	schema: z.object({
		title: z.string(),
		description: z.string().trim().min(1),
		stage: snippetStageSchema,
		tag: z.array(snippetTagSchema),
		size: z.number().min(1).optional(),
		placeItems: z.string().optional(),
		variants: z.array(snippetVariantSchema).optional(),
	}),
});

const snippetDocs = defineCollection({
	loader: glob({
		base: './src/content/snippets',
		pattern: '**/*.md',
	}),
});

export const collections = { blog, guides, snippets, snippetDocs };
