import { LightGallery, LightGalleryItem } from "@lightgallery/react"
import "lightgallery/css/lightgallery.css"
import React from "react"

interface Props {
  images: number
  restaurantId: number
}

const IMAGEKIT_BASE = "https://ik.imagekit.io/bomberg/"

function itemLayout(i: number): { wrapper: string; tr: string } {
  if (i === 1) {
    return { wrapper: "h-56 col-span-2", tr: "tr:w-800,h-400,c-maintain_ratio/" }
  } else if (i <= 3) {
    return { wrapper: "h-48", tr: "tr:w-400,h-400/" }
  } else return { wrapper: "hidden", tr: "" }
}

export function Swiper({ images, restaurantId }: Readonly<Props>) {
  const { PUBLIC_LIGHTGALLERY_LICENSE_KEY } = import.meta.env
  const base = IMAGEKIT_BASE + restaurantId + "/"

  return (
    <div className="photo-grid grid grid-cols-2 gap-5">
      <LightGallery speed={500} download={false} licenseKey={PUBLIC_LIGHTGALLERY_LICENSE_KEY}>
        {Array.from({ length: images }, (_, i) => i + 1).map((n) => {
          const { wrapper, tr } = itemLayout(n)
          const full = base + "tr:q-50,w-1600/" + n + ".jpeg"
          return (
            <LightGalleryItem key={n} item={{ src: full, alt: "Image " + n }} className={wrapper}>
              {n <= 3 && (
                <img
                  className="object-cover w-full h-full rounded shadow-lg cursor-pointer duration-500 hover:scale-105"
                  src={base + tr + n + ".jpeg"}
                  alt={"Image " + n}
                  loading="lazy"
                />
              )}
            </LightGalleryItem>
          )
        })}
      </LightGallery>
    </div>
  )
}
