import { LightGallery, LightGalleryItem } from "@lightgallery/react";
import "lightgallery/css/lightgallery.css";
import React from "react";

type Variant = "entry" | "lead" | "card";

interface Props {
  images: number;
  restaurantId: number;
  /** entry: one large and two small frames; lead and card: a single frame showing `lead` */
  variant?: Variant;
  /** which photo the single-frame variants show (1-based) */
  lead?: number;
  /** the hero frame: load eagerly with high priority */
  priority?: boolean;
  name?: string;
}

const IMAGEKIT_BASE = "https://ik.imagekit.io/bomberg/";

// ImageKit transform and intrinsic size for each frame kind
const FRAMES = {
  main: { tr: "tr:w-1200,h-800/", w: 1200, h: 800 },
  side: { tr: "tr:w-600,h-600/", w: 600, h: 600 },
  lead: { tr: "tr:w-1500,h-1200/", w: 1500, h: 1200 },
  card: { tr: "tr:w-800,h-1000/", w: 800, h: 1000 },
} as const;

function frameFor(
  variant: Variant,
  n: number,
  lead: number,
): keyof typeof FRAMES | null {
  if (variant === "entry") return n === 1 ? "main" : n <= 3 ? "side" : null;
  return n === lead ? variant : null;
}

export function Swiper({
  images,
  restaurantId,
  variant = "entry",
  lead = 1,
  priority = false,
  name = "Photo",
}: Readonly<Props>) {
  const base = IMAGEKIT_BASE + restaurantId + "/";

  return (
    <div className={"gallery gallery--" + variant}>
      <LightGallery speed={500} download={false}>
        {Array.from({ length: images }, (_, i) => i + 1).map((n) => {
          const kind = frameFor(variant, n, lead);
          const full = base + "tr:q-50,w-1600/" + n + ".jpeg";
          const alt = `${name}, photo ${n} of ${images}`;
          return (
            <LightGalleryItem
              key={n}
              item={{ src: full, alt }}
              className={kind ? "shot shot--" + kind : "shot shot--hidden"}
            >
              {kind && (
                <img
                  src={base + FRAMES[kind].tr + n + ".jpeg"}
                  alt={alt}
                  width={FRAMES[kind].w}
                  height={FRAMES[kind].h}
                  loading={priority ? "eager" : "lazy"}
                  fetchPriority={priority ? "high" : "auto"}
                />
              )}
            </LightGalleryItem>
          );
        })}
      </LightGallery>
    </div>
  );
}
