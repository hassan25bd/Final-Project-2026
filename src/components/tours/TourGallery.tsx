"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

export function TourGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative h-72 w-full overflow-hidden rounded-2xl sm:h-96">
        <Image src={images[active]} alt={title} fill priority className="object-cover" />
      </div>
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={img}
              onClick={() => setActive(i)}
              className={cn(
                "relative h-16 w-24 shrink-0 overflow-hidden rounded-lg ring-2 ring-offset-2",
                active === i ? "ring-teal-700" : "ring-transparent"
              )}
              aria-label={`Show image ${i + 1}`}
            >
              <Image src={img} alt="" fill className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
