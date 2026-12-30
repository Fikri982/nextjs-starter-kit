"use client";

import Image, { type ImageProps } from "next/image";
import * as React from "react";

import { cn } from "@/lib/utils";

type NextImageProps = ImageProps & {
  useSkeleton?: boolean;
  imgClassName?: string;
  blurClassName?: string;
};

export function NextImage({
  useSkeleton = false,
  src,
  alt,
  className,
  imgClassName,
  blurClassName,
  onLoad,
  ...rest
}: NextImageProps) {
  const [status, setStatus] = React.useState<"loading" | "complete">(
    useSkeleton ? "loading" : "complete",
  );

  return (
    <figure className={cn("relative overflow-hidden", className)}>
      <Image
        className={cn(
          imgClassName,
          status === "loading" && cn("animate-pulse bg-muted", blurClassName),
        )}
        src={src}
        alt={alt}
        onLoad={(event) => {
          setStatus("complete");
          onLoad?.(event);
        }}
        {...rest}
      />
    </figure>
  );
}
