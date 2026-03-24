import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
  news: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
    schema: z.object({
      title: z.string(),
      date: z.date(),
      draft: z.boolean().optional().default(false),
    })
  }),
  recent: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/recent" }),
    schema: z.object({
      title: z.string(),
      date: z.date(),
      draft: z.boolean().optional().default(false),
    })
  })
};
