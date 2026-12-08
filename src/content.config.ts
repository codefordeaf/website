import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const webUrl = z.url({ protocol: /^https?$/ });

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: ({ image }) => z.strictObject({
    name: text,
    japaneseName: text.optional(),
    summary: text,
    platform: text,
    category: text,
    status: z.enum(['coming-soon', 'released']),
    repository: webUrl.optional(),
    website: webUrl.optional(),
    license: text.optional(),
    maintainer: text.optional(),
    icon: image().optional(),
  }),
});

export const collections = { projects };
