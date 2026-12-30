"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import type { Project } from "@/data/projects";
import { asset } from "@/lib/asset";

/** One project block on the Projects page: image slider + details + links. */
export default function ProjectCard({ project }: { project: Project }) {
  const p = project;
  return (
    <section className="project-section" id={p.slug}>
      <div className="wrap-inner fl-wrap sm-mar-w">
        <div className="container">
          <div className="post">
            <div className="single-media fl-wrap">
              <div className="single-slider image-slider fl-wrap">
                <Swiper
                  className="swiper-container swiper-container-horizontal"
                  modules={[Navigation, Pagination]}
                  loop={p.images.length > 1}
                  autoHeight
                  grabCursor
                  pagination={{ el: `#${p.slug} .swiper-pagination`, clickable: true }}
                  navigation={{ nextEl: `#${p.slug} .swiper-button-next`, prevEl: `#${p.slug} .swiper-button-prev` }}
                >
                  {p.images.map((img) => (
                    <SwiperSlide key={img.src}>
                      <img src={asset(img.src)} alt={img.alt} />
                    </SwiperSlide>
                  ))}
                  <div slot="container-end" className="swiper-pagination"></div>
                  <div slot="container-end" className="swiper-button-prev">
                    <i className="fa-solid fa-caret-left"></i>
                  </div>
                  <div slot="container-end" className="swiper-button-next">
                    <i className="fa-solid fa-caret-right"></i>
                  </div>
                </Swiper>
              </div>
            </div>
            <div className="post-item fl-wrap">
              <h4>
                <a>{p.name}</a>
              </h4>
              <div className="post-opt single_post-opt">
                <ul className="no-list-style">
                  <li>
                    <i className="fa-solid fa-calendar"></i> <span>{p.period}</span>
                  </li>
                  <li>
                    <i className={p.platformIcon}></i> <span>{p.platform}</span>
                  </li>
                  <li>
                    <span>{p.domain}</span>
                  </li>
                </ul>
              </div>
              <p>
                {p.summary}
                <br />
                <span className="role-label">My role: </span>
                {p.role}
              </p>
              {p.features && (
                <ul className="project-features">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              )}
              {p.links && p.links.length > 0 && (
                <div className="store-links">
                  {p.links.map((l, i) => (
                    <a key={`${l.href}-${i}`} href={l.href} className={`btn hide-icon ${l.secondary ? "secondary" : ""}`} target="_blank" rel="noopener noreferrer">
                      <i className={l.icon}></i>
                      <span>{l.label}</span>
                    </a>
                  ))}
                </div>
              )}
              <ul className="post-tags">
                {p.tags.map((t) => (
                  <li key={t}>
                    <a>{t}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
