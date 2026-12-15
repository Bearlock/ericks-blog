// Import utilities from `astro:content`
import { glob } from "astro/loaders";
import { z, defineCollection } from "astro:content";
// Define a `loader` and `schema` for each collection
const postsCollection = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
    schema: z.object({
      title: z.string(),
      date: z.date(),
      draft: z.boolean(),
      description: z.string().optional(),
      image: z.object({
        url: z.string(),
        alt: z.string()
      }).optional(),
      tags: z.array(z.string())
    })
});
// Export a single `collections` object to register your collection(s)
export const collections = {
  posts: postsCollection,
};
