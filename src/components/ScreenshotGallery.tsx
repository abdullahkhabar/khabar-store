
"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  X,
} from "lucide-react";

type Props = {
  name: string;
  screenshots: string[];
};

export default function ScreenshotGallery({
  name,
  screenshots,
}: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const images = screenshots.filter(Boolean);

  const close = () => setActiveIndex(null);

  const previous = () => {
    if (activeIndex === null || images.length === 0) return;
    setActiveIndex((activeIndex - 1 + images.length) % images.length);
  };

  const next = () => {
    if (activeIndex === null || images.length === 0) return;
    setActiveIndex((activeIndex + 1) % images.length);
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  if (images.length === 0) {
    return (
      <div className="mt-5 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-[#101827] px-6 py-12 text-center">
        <ImageIcon size={34} className="text-slate-600" />
        <p className="mt-4 text-sm font-semibold text-slate-300">
          No screenshots available
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Screenshots will appear here when uploaded.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mt-5 flex snap-x gap-4 overflow-x-auto pb-4">
        {images.map((src, index) => (
          <button
            key={`${src}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View screenshot ${index + 1}`}
            className="group relative w-[72%] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-[#101827] text-left sm:w-[45%] md:w-[38%]"
          >
            <img
              src={src}
              alt={`${name} screenshot ${index + 1}`}
              loading="lazy"
              className="aspect-[9/16] w-full object-cover transition duration-500 group-hover:scale-105"
            />

            <span className="absolute inset-0 grid place-items-center bg-black/0 text-white opacity-0 transition group-hover:bg-black/30 group-hover:opacity-100">
              <span className="rounded-full border border-white/20 bg-black/50 px-4 py-2 text-xs font-bold backdrop-blur">
                View image
              </span>
            </span>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${name} screenshot viewer`}
          onClick={close}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/10 text-white transition hover:bg-white/20"
          >
            <X size={22} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              previous();
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
          >
            <ChevronLeft size={25} />
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[90vh] max-w-[85vw] flex-col items-center"
          >
            <img
              src={images[activeIndex]}
              alt={`${name} screenshot ${activeIndex + 1}`}
              className="max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl"
            />

            <p className="mt-4 text-xs font-medium text-slate-300">
              {activeIndex + 1} / {images.length}
            </p>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              next();
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
          >
            <ChevronRight size={25} />
          </button>
        </div>
      )}
    </>
  );
}
