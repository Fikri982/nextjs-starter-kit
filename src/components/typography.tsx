import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/lib/utils";

const typographyVariants = cva("", {
  variants: {
    font: {
      sans: "font-sans",
      mono: "font-mono",
    },
    weight: {
      light: "font-light",
      regular: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
      extrabold: "font-extrabold",
    },
    variant: {
      h1: "text-[40px] leading-[48px] md:text-[80px] md:leading-[96px]",
      h2: "text-[36px] leading-[44px] md:text-[72px] md:leading-[90px]",
      h3: "text-[32px] leading-[40px] md:text-[60px] md:leading-[80px]",
      h4: "text-[28px] leading-[36px] md:text-[48px] md:leading-[60px]",
      h5: "text-[24px] leading-[30px] md:text-[32px] md:leading-[36px]",
      h6: "text-[20px] leading-[24px] md:text-[28px] md:leading-[32px]",
      t: "text-[18px] leading-[24px] md:text-[20px] md:leading-[24px]",
      p: "text-[16px] leading-[22px] md:text-[18px] md:leading-[24px]",
      b: "text-[14px] leading-[20px] md:text-[16px] md:leading-[20px]",
      bs: "text-[12px] leading-[18px] md:text-[14px] md:leading-[20px]",
      c: "text-[10px] leading-[14px] md:text-[12px] md:leading-[18px]",
    },
  },
  defaultVariants: {
    font: "sans",
    weight: "regular",
    variant: "p",
  },
});

type TypographyProps<T extends React.ElementType = "p"> = {
  as?: T;
  className?: string;
  children: React.ReactNode;
} & VariantProps<typeof typographyVariants> &
  Omit<
    React.ComponentPropsWithoutRef<T>,
    | "as"
    | "className"
    | "children"
    | keyof VariantProps<typeof typographyVariants>
  >;

export function Typography<T extends React.ElementType = "p">({
  as,
  font = "sans",
  weight = "regular",
  variant = "p",
  className,
  children,
  ...props
}: TypographyProps<T>) {
  const Component = as || "p";

  return (
    <Component
      className={cn(typographyVariants({ font, weight, variant }), className)}
      {...props}
    >
      {children}
    </Component>
  );
}

export { typographyVariants };
