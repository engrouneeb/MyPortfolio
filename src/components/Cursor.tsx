"use client";

import { useEffect, useRef } from "react";

const HOVER_SELECTOR = "a, .btn, button, textarea, input, .swiper-pagination-bullet, .nav-button, .gallery-filter, .leaflet-control-zoom";
const SLIDER_SELECTOR = ".swiper-slide";

/** The yellow dot cursor that eases toward the mouse and grows over links / sliders. */
export default function Cursor() {
  const ball = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ball.current;
    if (!el) return;
    const mouse = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const tick = () => {
      pos.x += (mouse.x - pos.x) * 0.15;
      pos.y += (mouse.y - pos.y) * 0.15;
      el.style.transform = `translate(-50%, -50%) translate(${pos.x}px, ${pos.y}px)`;
      raf = requestAnimationFrame(tick);
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t) return;
      const link = t.closest(HOVER_SELECTOR);
      const slide = t.closest(SLIDER_SELECTOR);
      el.classList.toggle("elem_hover", !!link);
      el.classList.toggle("slider_hover", !!slide && !link);
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    raf = requestAnimationFrame(tick);
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="element">
      <div className="element-item" ref={ball}></div>
    </div>
  );
}
