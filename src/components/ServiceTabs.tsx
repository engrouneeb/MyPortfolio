"use client";

import { useState } from "react";
import { services } from "@/data/profile";
import { asset } from "@/lib/asset";
import TransitionLink from "./TransitionLink";
import { useLightbox } from "./Lightbox";

/** "What I do" tabbed services block from the template's home page. */
export default function ServiceTabs() {
  const [active, setActive] = useState(0);
  const { open, lightbox } = useLightbox();

  return (
    <section>
      <div className="fl-wrap serv-wrap">
        <div className="row">
          <div className="col-md-3">
            <ul className="tabs sl-tabs">
              {services.map((s, i) => (
                <li key={s.id} className={`tab-link ${i === active ? "current" : ""}`} onClick={() => setActive(i)}>
                  <div className="tb-item">
                    <i className={s.icon}></i>
                    <h3>{s.name}</h3>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-md-9">
            {services.map((s, i) => (
              <div key={s.id} id={`tab-${s.id}`} className={`tab-content ${i === active ? "current" : ""}`}>
                <div className="row">
                  <div className="col-md-7">
                    <div className="box-item vis-det fl-wrap">
                      <img src={asset(s.image)} className="respimg" alt={s.name} />
                      <a className="image-popup" onClick={() => open(asset(s.image), s.name)} role="button">
                        <i className="fa-solid fa-magnifying-glass"></i>
                      </a>
                    </div>
                  </div>
                  <div className="col-md-5">
                    <ul className="dec-list">
                      {s.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <h3>
                  <span>{String(i + 1).padStart(2, "0")}. </span>
                  {s.name}
                </h3>
                <div className="serv-text fl-wrap">
                  {s.text.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
                <TransitionLink href={s.link.href} className="cus-inner-head-link color-bg">
                  {s.link.label}
                </TransitionLink>
                <div className="serv-dec"></div>
                <div className="pattern-bg right-pos"></div>
              </div>
            ))}
          </div>
        </div>
        <div className="limit-box fl-wrap"></div>
      </div>
      {lightbox}
    </section>
  );
}
