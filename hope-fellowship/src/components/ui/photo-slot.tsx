import Image from "next/image";
import { cn } from "@/lib/utils";
import type { RecommendedPhoto } from "@/data/homepage-images";

interface PhotoSlotProps extends RecommendedPhoto {
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * PhotoSlot — the single place homepage photography renders. When a real
 * photo is configured, it renders as an optimized Next.js Image. When one
 * isn't yet available, it shows a plain tinted panel. The recommended shot is
 * a note for editors only and is never displayed to visitors.
 */
export function PhotoSlot({ photo, className, sizes, priority }: PhotoSlotProps) {
  if (photo) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority={priority}
          sizes={sizes ?? "100vw"}
          style={{ objectFit: "cover", objectPosition: photo.focalPosition }}
        />
      </div>
    );
  }

  return <div className={cn("overflow-hidden bg-sand", className)} aria-hidden="true" />;
}
