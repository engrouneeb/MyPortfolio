"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolioFilters, projects } from "@/data/projects";
import { asset } from "@/lib/asset";
import TransitionLink from "./TransitionLink";
import { useLightbox } from "./Lightbox";

/** Filterable two-column project grid (replaces the template's Isotope). */
export default function PortfolioGrid() {
  const [filter, setFilter] = useState<string>("all");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { open, lightbox } = useLightbox();
  const visible = projects.filter((p) => filter === "all" || p.categories.includes(filter as never));

  return (
    <>
      <div className="filter-wrap inline-filter boxed-filter fix-box">
        <div className="mob-filter_btn" onClick={() => setMobileOpen((o) => !o)}>
          <i className="fa-solid fa-filter"></i> Filters
        </div>
        <div className="gallery-filters gfm" style={mobileOpen ? { display: "block" } : undefined}>
          {portfolioFilters.map((f) => (
            <a key={f.key} className={`gallery-filter ${filter === f.key ? "gallery-filter-active" : ""}`} onClick={() => setFilter(f.key)} role="button">
              {f.label}
            </a>
          ))}
        </div>
        <div className="folio-counter">
          <div className="num-album">{visible.length}</div>
          <span></span>
          <div className="all-album">{projects.length}</div>
          <i className="fa-solid fa-list"></i>
        </div>
      </div>
      <section>
        <div className="wrap-inner fl-wrap">
          <div className="container">
            <motion.div className="gallery-items hid-port-info spad tw-colomns" layout>
              <AnimatePresence>
                {visible.map((p) => (
                  <motion.div
                    key={p.slug}
                    className="gallery-item"
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="grid-item-holder">
                      <div className="box-item vis-det folio-img fl-wrap">
                        <img src={asset(p.images[0].src)} alt={p.name} />
                        <a className="image-popup single-popup" onClick={() => open(asset(p.images[0].src), p.name)} role="button">
                          <i className="fa-solid fa-magnifying-glass"></i>
                        </a>
                      </div>
                      <div className="grid-det fl-wrap">
                        <h3>
                          <TransitionLink href={`/projects/#${p.slug}`}>{p.name}</TransitionLink>
                        </h3>
                        <span>{p.caption}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>
      {lightbox}
    </>
  );
}
