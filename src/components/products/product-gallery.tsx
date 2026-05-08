"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function ProductGallery({
  alt,
  images,
}: {
  alt: string;
  images: string[];
}) {
  const [index, setIndex] = React.useState(0);
  const safe =
    images.length > 0
      ? images
      : [
          "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=1200&q=80",
        ];

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border bg-muted shadow-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0.2, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            <Image
              src={safe[index]}
              alt={alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex flex-wrap gap-2">
        {safe.map((src, i) => (
          <button
            key={src + i}
            type="button"
            onClick={() => setIndex(i)}
            className={cn(
              "relative h-16 w-20 overflow-hidden rounded-md border-2 transition-all sm:h-20 sm:w-28",
              i === index
                ? "border-primary ring-2 ring-primary/30"
                : "border-transparent opacity-70 hover:opacity-100",
            )}
          >
            <Image
              src={src}
              alt=""
              fill
              className="object-cover"
              sizes="120px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
