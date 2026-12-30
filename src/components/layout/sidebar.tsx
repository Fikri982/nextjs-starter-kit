"use client";

import { PanelLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export type SidebarItem = {
  href: string;
  label: string;
};

type SidebarProps = {
  title?: string;
  items: SidebarItem[];
  className?: string;
};

function SidebarNav({
  items,
  onNavigate,
}: {
  items: SidebarItem[];
  onNavigate?: () => void;
}) {
  return (
    <nav className="flex flex-col gap-1">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function Sidebar({ title = "Menu", items, className }: SidebarProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="mb-4 md:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm">
              <PanelLeft className="size-4" />
              {title}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-4">
            <SheetHeader className="px-0 pt-0">
              <SheetTitle>{title}</SheetTitle>
            </SheetHeader>
            <SidebarNav items={items} onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
      </div>

      <aside
        className={cn(
          "hidden w-52 shrink-0 md:sticky md:top-20 md:block md:self-start",
          className,
        )}
      >
        <p className="mb-2 px-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {title}
        </p>
        <SidebarNav items={items} />
      </aside>
    </>
  );
}
