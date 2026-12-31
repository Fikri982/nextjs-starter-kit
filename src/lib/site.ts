export const siteConfig = {
  name: "Next.js Starter Kit",
  shortName: "Next.js Starter",
  description:
    "Reusable Next.js App Router starter template with Tailwind CSS v4, shadcn/ui, dark mode, and Biome.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  links: {
    nextjsDocs: "https://nextjs.org/docs",
  },
} as const;

export type SiteConfig = typeof siteConfig;
