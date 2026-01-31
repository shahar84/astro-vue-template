import { defineCollection, z } from 'astro:content'

const docsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    lang: z.string().default('en'),
    draft: z.boolean().default(false)
  })
})

export const collections = {
  docs: docsCollection
}
