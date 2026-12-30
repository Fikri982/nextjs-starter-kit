import { InteractiveDemos } from "@/app/sandbox/_components/interactive-demos";
import { Typography } from "@/components/typography";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const colorTokens = [
  { name: "background", swatch: "bg-background border" },
  { name: "foreground", swatch: "bg-foreground" },
  { name: "card", swatch: "bg-card border" },
  { name: "primary", swatch: "bg-primary" },
  { name: "secondary", swatch: "bg-secondary border" },
  { name: "muted", swatch: "bg-muted border" },
  { name: "accent", swatch: "bg-accent border" },
  { name: "destructive", swatch: "bg-destructive" },
  { name: "border", swatch: "bg-border" },
];

const typographySamples = [
  { variant: "h1", label: "h1 — Heading 1" },
  { variant: "h2", label: "h2 — Heading 2" },
  { variant: "h3", label: "h3 — Heading 3" },
  { variant: "h4", label: "h4 — Heading 4" },
  { variant: "h5", label: "h5 — Heading 5" },
  { variant: "h6", label: "h6 — Heading 6" },
  { variant: "t", label: "t — Title / Lead text" },
  { variant: "p", label: "p — Body paragraph text" },
  { variant: "b", label: "b — Body base text" },
  { variant: "bs", label: "bs — Body small text" },
  { variant: "c", label: "c — Caption text" },
] as const;

const tableRows = [
  { name: "Button", category: "Action", status: "Ready" },
  { name: "Input", category: "Form", status: "Ready" },
  { name: "Dialog", category: "Overlay", status: "Ready" },
  { name: "Table", category: "Data Display", status: "Ready" },
  { name: "Sonner", category: "Feedback", status: "Ready" },
  { name: "Card", category: "Layout", status: "Ready" },
  { name: "Dropdown Menu", category: "Overlay", status: "Ready" },
  { name: "Sheet", category: "Overlay", status: "Ready" },
];

export default function SandboxPage() {
  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-2 border-b pb-6">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Component Showcase
        </span>
        <h1 className="text-3xl font-semibold tracking-tight">Sandbox</h1>
        <p className="text-sm text-muted-foreground">
          Gunakan toggle tema di navbar untuk memeriksa tampilan semua token dan
          komponen di mode terang dan gelap.
        </p>
      </header>

      <section id="tokens" className="scroll-mt-20 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Color Tokens</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {colorTokens.map((token) => (
            <div
              key={token.name}
              className="flex items-center gap-3 rounded-lg border p-3"
            >
              <div className={`size-8 shrink-0 rounded-md ${token.swatch}`} />
              <span className="truncate font-mono text-xs">{token.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="typography" className="scroll-mt-20 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Typography</h2>
        <div className="divide-y rounded-lg border">
          {typographySamples.map((sample) => (
            <div key={sample.variant} className="overflow-x-auto p-4">
              <Typography
                as="p"
                variant={sample.variant}
                weight={sample.variant.startsWith("h") ? "semibold" : "regular"}
              >
                {sample.label}
              </Typography>
            </div>
          ))}
          <div className="p-4">
            <Typography as="p" font="mono" variant="bs">
              mono — const greeting = &quot;Hello, starter kit!&quot;;
            </Typography>
          </div>
        </div>
      </section>

      <section id="buttons" className="scroll-mt-20 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Buttons</h2>
        <div className="flex flex-col gap-4 rounded-lg border p-6">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button variant="destructive">Destructive</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
          </div>
        </div>
      </section>

      <section id="inputs" className="scroll-mt-20 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Inputs</h2>
        <div className="grid gap-4 rounded-lg border p-6 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="sandbox-name" className="text-sm font-medium">
              Nama
            </label>
            <Input id="sandbox-name" placeholder="Masukkan nama lengkap" />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="sandbox-email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="sandbox-email"
              type="email"
              placeholder="nama@domain.com"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="sandbox-disabled" className="text-sm font-medium">
              Disabled
            </label>
            <Input
              id="sandbox-disabled"
              disabled
              placeholder="Tidak dapat diubah"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="sandbox-invalid" className="text-sm font-medium">
              Invalid State
            </label>
            <Input
              id="sandbox-invalid"
              aria-invalid="true"
              defaultValue="input-tidak-valid"
            />
          </div>
        </div>
      </section>

      <section id="cards" className="scroll-mt-20 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Cards</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Starter Card</CardTitle>
              <CardDescription>
                Contoh kartu dasar untuk ringkasan informasi atau modul.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Menyesuaikan warna background, foreground, dan border pada mode
                terang maupun gelap.
              </p>
            </CardContent>
            <CardFooter className="justify-end gap-2">
              <Button variant="outline" size="sm">
                Batal
              </Button>
              <Button size="sm">Lanjut</Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Tema Terpusat</CardTitle>
              <CardDescription>
                Ubah warna brand atau radius cukup dari satu file.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="font-mono text-xs text-muted-foreground">
                src/styles/tokens.css
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="table" className="scroll-mt-20 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Table</h2>
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Komponen</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tableRows.map((row) => (
                <TableRow key={row.name}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {row.category}
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs">
                    {row.status}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section id="overlays" className="scroll-mt-20 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">
          Overlays &amp; Toast
        </h2>
        <div className="rounded-lg border p-6">
          <InteractiveDemos />
        </div>
      </section>
    </div>
  );
}
