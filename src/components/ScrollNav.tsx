"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

/** Sticky in-page section navigation (About page), highlights the section in view. */
export default function ScrollNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const line = window.scrollY + 160;
      let current = items[0]?.id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.offsetTop <= line) current = it.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.offsetTop - 110, behavior: "smooth" });
    if (window.innerWidth < 768) setOpen(false);
  };

  return (
    <>
      <div className="scroll-nav-wrap" style={open || typeof window === "undefined" || window.innerWidth >= 768 ? undefined : { display: "none" }}>
        <nav className="scroll-nav">
          <ul>
            {items.map((it) => (
              <li key={it.id}>
                <a className={`scroll-link ${active === it.id ? "act-link" : ""}`} onClick={() => go(it.id)} role="button">
                  <span>{it.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="psn_button color-bg act-filter" onClick={() => setOpen((o) => !o)}>
        <i className="fa-solid fa-sort"></i> Sections
      </div>
    </>
  );
}
