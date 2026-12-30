import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = (folder: string) =>
  defineCollection({
    loader: glob({ base: `./src/content/${folder}`, pattern: "*.md" }),
    schema: ({ image }) =>
      z.object({
        title: z.string(),
        /** Shown under the title, and in the list. */
        summary: z.string(),
        /** Shown by search engines, and when the page is shared. */
        description: z.string().min(1),
        image: image(),
        imageAlt: z.string().min(1),
        background: z.string(),
        /** Colour of the text on that background. */
        text: z.enum(["black", "white"]),
        /** Position in the list, starting with 1. */
        order: z.number(),
        link: z.url().optional()
      })
  });

export const collections = {
  projects: posts("projects"),
  art: posts("art"),
  blog: posts("blog")
};
