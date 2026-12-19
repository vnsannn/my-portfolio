import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z
    .object({
      title: z.string().min(2).max(120),
      category: z.enum(['Java OOP', 'Systems']),
      year: z.string().min(4).max(20),
      summary: z.string().min(10).max(300),
      metric: z.string().min(3).max(120),
      stack: z.array(z.string().min(1)).min(1).max(8),
      repoUrl: z.string().url().optional(),
      liveUrl: z.string().url().optional(),
      playground: z.enum(['java-suite', 'python-lab7']).optional(),
      featured: z.boolean().default(false),
      order: z.number().int().min(0).default(0),
      draft: z.boolean().default(false),
    })
    .strict(),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: z
    .object({
      title: z.string().min(2).max(140),
      publishedAt: z.coerce.date(),
      excerpt: z.string().min(10).max(320),
      tags: z.array(z.string().min(1)).min(1).max(6),
      draft: z.boolean().default(false),
    })
    .strict(),
});

export const collections = { projects, blog };
