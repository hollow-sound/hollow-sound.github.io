import { defineCollection, z } from "astro:content";

const productions = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    venue: z.string(),
    role: z.string(),
    roleType: z.enum(["designer", "engineer", "both"]),
    date: z.date(),
    description: z.string(),
    playbill: z.string(),
    gallery: z.array(z.string()).optional(),
    credits: z.string().optional(),
    tags: z.array(z.string()).optional(),
    featured: z.boolean().optional(),
    audioSamples: z.array(z.object({
      name: z.string(),
      description: z.string().optional(),
      file: z.string(),
    })).optional(),
  }),
});

const pages = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().optional(),
    showInNav: z.boolean().default(true),
    profileImage: z.string().optional(),
    galleryImages: z.array(z.object({
      url: z.string(),
      alt: z.string(),
    })).optional(),
    stats: z.array(z.object({
      value: z.string(),
      label: z.string(),
    })).optional(),
    socialLinks: z.array(z.object({
      platform: z.string(),
      url: z.string(),
      icon: z.string().optional(),
    })).optional(),
  }),
});

export const collections = {
  productions,
  pages,
};
