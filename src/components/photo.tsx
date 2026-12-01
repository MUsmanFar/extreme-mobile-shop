"use client";
import Image from "next/image";
import { photos } from "@/data/photos";
export function Photo({
  name,
  alt,
  sizes = "100vw",
  priority = false,
  className = "",
}: {
  name: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const src = name.startsWith("/") ? name : "/images/" + name + ".webp";
  const key = src.split("/").pop()?.replace(".webp", "") as keyof typeof photos;
  const metadata = photos[key];
  return (
    <Image
      src={src}
      unoptimized={src.startsWith("/lineup/")}
      loader={
        metadata
          ? ({ width }) => {
              const variants = metadata.srcSet
                .split(", ")
                .map((entry) => entry.split(" "));
              return (
                variants.find(([, size]) => parseInt(size, 10) >= width)?.[0] ??
                metadata.src
              );
            }
          : undefined
      }
      alt={alt}
      fill
      sizes={sizes}
      preload={priority}
      fetchPriority={priority ? "high" : undefined}
      placeholder={metadata && priority ? "blur" : "empty"}
      blurDataURL={metadata?.blurDataURL}
      className={"photo " + className}
      quality={85}
    />
  );
}
