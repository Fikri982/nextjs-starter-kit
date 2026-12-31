"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const contactSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter."),
  email: z.email("Format email tidak valid."),
  role: z.string().min(1, "Pilih role terlebih dahulu."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function FormDemo() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "",
    },
  });

  const onSubmit = (values: ContactFormValues) => {
    toast.success(`Terkirim: ${values.name} (${values.role})`);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid gap-4 rounded-lg border p-6 sm:grid-cols-2"
    >
      <div className="space-y-1.5">
        <Label htmlFor="form-name">Nama</Label>
        <Input
          id="form-name"
          placeholder="Budi Santoso"
          aria-invalid={Boolean(errors.name)}
          {...register("name")}
        />
        {errors.name && (
          <p className="text-xs text-destructive">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="form-email">Email</Label>
        <Input
          id="form-email"
          type="email"
          placeholder="budi@domain.com"
          aria-invalid={Boolean(errors.email)}
          {...register("email")}
        />
        {errors.email && (
          <p className="text-xs text-destructive">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-1.5 sm:col-span-2">
        <Label htmlFor="form-role">Role</Label>
        <select
          id="form-role"
          aria-invalid={Boolean(errors.role)}
          className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40"
          {...register("role")}
        >
          <option value="">Pilih role...</option>
          <option value="developer">Developer</option>
          <option value="designer">Designer</option>
          <option value="product">Product Manager</option>
        </select>
        {errors.role && (
          <p className="text-xs text-destructive">{errors.role.message}</p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
        <Button type="submit" disabled={isSubmitting}>
          Kirim
        </Button>
        <Button type="button" variant="outline" onClick={() => reset()}>
          Reset
        </Button>
      </div>
    </form>
  );
}
