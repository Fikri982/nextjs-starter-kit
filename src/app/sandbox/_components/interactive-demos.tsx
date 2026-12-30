"use client";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function InteractiveDemos() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-3">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open Dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Contoh Dialog</DialogTitle>
              <DialogDescription>
                Dialog ini memakai Radix UI dan mengikuti token light/dark mode
                secara otomatis.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Tutup</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button
                  onClick={() => toast.success("Perubahan berhasil disimpan.")}
                >
                  Simpan
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">Open Sheet</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Contoh Sheet</SheetTitle>
              <SheetDescription>
                Drawer panel samping yang responsif untuk menu mobile atau
                detail data.
              </SheetDescription>
            </SheetHeader>
            <SheetFooter>
              <SheetClose asChild>
                <Button variant="outline">Tutup</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Open Dropdown</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuLabel>Aksi</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => toast.info("Lihat detail")}>
              Detail
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast.info("Salin tautan")}>
              Salin tautan
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={() => toast.error("Item dihapus (simulasi).")}
            >
              Hapus
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => toast.success("Toast success tampil dengan benar.")}
        >
          Toast Success
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => toast.info("Toast info untuk pemberitahuan ringan.")}
        >
          Toast Info
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => toast.warning("Toast warning untuk perhatian.")}
        >
          Toast Warning
        </Button>
        <Button
          size="sm"
          variant="destructive"
          onClick={() => toast.error("Toast error untuk kegagalan proses.")}
        >
          Toast Error
        </Button>
      </div>
    </div>
  );
}
