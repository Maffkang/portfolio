"use client";

import Image, { type ImageProps } from "next/image";
import { createContext, useContext, useEffect, useState } from "react";
import { createPortal } from "react-dom";

type LightboxImage = { src: ImageProps["src"]; alt: string };
type LightboxContextValue = (image: LightboxImage) => void;

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function ImageLightboxProvider({ children }: { children: React.ReactNode }) {
  const [image, setImage] = useState<LightboxImage | null>(null);

  useEffect(() => {
    if (!image) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [image]);

  return (
    <LightboxContext.Provider value={setImage}>
      {children}
      {image && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
          role="presentation"
          onClick={() => setImage(null)}
        >
          <div role="dialog" aria-modal="true" aria-label={image.alt || "Просмотр изображения"} className="relative h-full w-full" onClick={(event) => event.stopPropagation()}>
            <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-contain" priority />
          </div>
          <button type="button" aria-label="Закрыть изображение" onClick={() => setImage(null)} className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6 sm:top-6">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
          </button>
        </div>,
        document.body,
      )}
    </LightboxContext.Provider>
  );
}

export function ZoomableImage(props: ImageProps) {
  const openImage = useContext(LightboxContext);
  if (!openImage) throw new Error("ZoomableImage must be inside ImageLightboxProvider");
  const { alt, ...imageProps } = props;

  return (
    <button type="button" aria-label={alt || "Открыть изображение крупнее"} onClick={() => openImage({ src: props.src, alt })} className="absolute inset-0 block h-full w-full cursor-zoom-in border-0 bg-transparent p-0 text-left">
      <Image {...imageProps} alt={alt} />
    </button>
  );
}
