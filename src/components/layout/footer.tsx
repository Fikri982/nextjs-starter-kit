import Link from "next/link";

import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:px-6">
        <p>Built with Next.js, Tailwind CSS v4, shadcn/ui, and Biome.</p>
        <div className="flex items-center gap-4">
          <Link
            href="/sandbox"
            className="transition-colors hover:text-foreground"
          >
            Sandbox
          </Link>
          <a
            href={siteConfig.links.nextjsDocs}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Next.js Docs
          </a>
        </div>
      </div>
    </footer>
  );
}
