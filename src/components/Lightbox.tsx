"use client";

import { useCallback, useEffect, useState } from "react";

/** Minimal image lightbox replacing the template's lightGallery. */
export function useLightbox() {
  const [img, setImg] = useState<{ src: string; alt: string } | null>(null);
  const open = useCallback((src: string, alt = "") => setImg({ src, alt }), []);
  const close = useCallback(() => setImg(null), []);

  useEffect(() => {
    if (!img) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [img, close]);

  const lightbox = img ? (
    <div className="lightbox" onClick={close} role="dialog" aria-modal="true">
      <button type="button" aria-label="Close" onClick={close}>
        <i className="fa-solid fa-xmark"></i>
      </button>
      <img src={img.src} alt={img.alt} onClick={(e) => e.stopPropagation()} />
    </div>
  ) : null;

  return { open, close, lightbox };
}
