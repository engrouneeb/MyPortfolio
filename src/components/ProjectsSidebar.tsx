"use client";

import { projects } from "@/data/projects";

const TECH = ["React Native", "Android (Java)", ".NET Core", "Angular", "Firebase", "Agora", "SQL Server", "REST APIs"];

/** Sticky "Jump to" sidebar on the Projects page. */
export default function ProjectsSidebar() {
  const go = (slug: string) => {
    const el = document.getElementById(slug);
    if (el) window.scrollTo({ top: el.offsetTop - 90, behavior: "smooth" });
  };
  const count = (cat: string) => projects.filter((p) => p.categories.includes(cat as never)).length;

  return (
    <div className="main-sidebar fl-wrap fixed-bar">
      <div className="widget-sidebar ws_column">
        <h3>Jump to</h3>
        <div className="widget-inner">
          <ul className="cat-wid">
            {projects.map((p) => (
              <li className="cat-item" key={p.slug}>
                <a className="custom-scroll-link" onClick={() => go(p.slug)} role="button">
                  {p.name.replace(" (GMD)", "")}
                </a>
                <span>{p.badge ?? " "}</span>
              </li>
            ))}
          </ul>
        </div>
        <h3>Tech</h3>
        <div className="widget-inner">
          <ul className="post-tags">
            {TECH.map((t) => (
              <li key={t}>
                <a>{t}</a>
              </li>
            ))}
          </ul>
        </div>
        <h3>Categories</h3>
        <div className="widget-inner">
          <ul className="cat-wid">
            <li className="cat-item">
              <a>Mobile apps</a>
              <span>{count("mobile")}</span>
            </li>
            <li className="cat-item">
              <a>Web apps</a>
              <span>{count("web")}</span>
            </li>
            <li className="cat-item">
              <a>Full stack</a>
              <span>{count("fullstack")}</span>
            </li>
            <li className="cat-item">
              <a>Healthcare</a>
              <span>{count("healthcare")}</span>
            </li>
            <li className="cat-item">
              <a>EdTech</a>
              <span>{count("edtech")}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
