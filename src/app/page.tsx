import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const highlights = [
  {
    title: "Tailwind CSS v4 + Tokens",
    description:
      "Tema light & dark terpusat di src/styles/tokens.css dengan next-themes.",
  },
  {
    title: "shadcn/ui Ready",
    description:
      "Komponen dasar siap pakai: button, input, dialog, table, sonner, card, dropdown-menu, dan sheet.",
  },
  {
    title: "Biome + TypeScript Strict",
    description:
      "Lint, format, organize imports, dan typecheck cepat menggunakan Bun.",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-16 sm:px-6 sm:py-24">
      <section className="flex max-w-2xl flex-col gap-6">
        <span className="w-fit rounded-full border bg-muted px-3 py-1 font-mono text-xs text-muted-foreground">
          Next.js 16 · React 19 · Bun
        </span>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Fondasi bersih untuk memulai project Next.js baru.
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          Mulai dalam hitungan menit dengan design system dasar, dark mode,
          layout responsif, dan konfigurasi Biome tanpa over-engineering.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link href="/sandbox">
              Buka Sandbox
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
            >
              Dokumentasi Next.js
            </a>
          </Button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {highlights.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <CardTitle className="text-base">{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>
    </div>
  );
}
