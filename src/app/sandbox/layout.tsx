import type { Metadata } from "next";

import { Sidebar, type SidebarItem } from "@/components/layout/sidebar";

export const metadata: Metadata = {
  title: "Sandbox",
  description: "Preview design tokens, typography, and base UI components.",
};

const sandboxItems: SidebarItem[] = [
  { href: "#tokens", label: "Color Tokens" },
  { href: "#typography", label: "Typography" },
  { href: "#buttons", label: "Buttons" },
  { href: "#inputs", label: "Inputs" },
  { href: "#form", label: "Form (RHF + Zod)" },
  { href: "#cards", label: "Cards" },
  { href: "#table", label: "Table" },
  { href: "#overlays", label: "Overlays & Toast" },
];

export default function SandboxLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:gap-10">
      <Sidebar title="Sandbox" items={sandboxItems} />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
