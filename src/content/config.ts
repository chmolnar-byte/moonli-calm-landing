import { defineCollection, z } from "astro:content";

const guideLang = z.enum(["de", "en", "es", "fr", "ru", "pl", "tr"]);

const blogBase = {
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  author: z.string().default("Moonli Redaktion"),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  previewToken: z.string().nullable().optional(),
  seo: z
    .object({
      keywords: z.array(z.string()).optional(),
    })
    .optional(),
};

const news = defineCollection({
  type: "content",
  schema: z.object({
    ...blogBase,
    category: z.literal("news").default("news"),
    sources: z
      .array(
        z.object({
          name: z.string(),
          url: z.string().url(),
        }),
      )
      .optional(),
  }),
});

const features = defineCollection({
  type: "content",
  schema: z.object({
    ...blogBase,
    category: z.literal("features").default("features"),
    moonliFeature: z.string(),
    ctaText: z.string().optional(),
  }),
});

const partners = defineCollection({
  type: "content",
  schema: z.object({
    ...blogBase,
    category: z.literal("partner").default("partner"),
    partnerName: z.string(),
    partnerUrl: z.string().url().optional(),
    partnerLogo: z.string().optional(),
    featuredMonth: z.string(),
  }),
});

const guides = defineCollection({
  type: "content",
  schema: z.object({
    topic: z.string(),
    lang: guideLang,
    urlSlug: z.string(),
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default("Christian Molnar"),
    draft: z.boolean().default(false),
    related: z.array(z.string()).default([]),
    primaryFeatures: z.array(z.string()).default([]),
    sources: z
      .array(
        z.object({
          name: z.string(),
          url: z.string().url(),
        }),
      )
      .default([]),
    faq: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        }),
      )
      .min(3),
  }),
});

/**
 * Suchseiten aus echten Beschwerden über andere Apps (/de/vergleich/<Dateiname>/).
 * Regeln und Grenzen prüft scripts/generate/check-vergleich.ts vor jedem Build.
 */
const vergleich = defineCollection({
  type: "content",
  schema: z.object({
    kind: z.enum(["problem", "alternative", "zielgruppe"]),
    /** Überschrift bei Google. Wird wöchentlich geprüft, Änderungen in marketing/titel-log.md notieren. */
    seoTitle: z.string(),
    description: z.string(),
    h1: z.string(),
    /** Die Antwort. Steht direkt unter der H1, davor kommt nichts. */
    answer: z.string(),
    /** Satz unter den Download-Buttons: was Moonli hier kann und was nicht. */
    ctaNote: z.string(),
    /** Was nur auf dieser Seite steht. Pflicht, damit keine Seite bloß eine Kopie der Vorlage ist. */
    eigenerWert: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    table: z.object({ apps: z.array(z.string()).min(2), features: z.array(z.string()).min(1) }).optional(),
    sources: z.array(z.object({ name: z.string(), url: z.string().url() })).min(1),
    related: z.array(z.string()).min(2),
    /** Pfad der englischen Fassung, falls es eine gibt. Setzt hreflang und den Sprachwechsel. */
    enPath: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { news, features, partners, guides, vergleich };
