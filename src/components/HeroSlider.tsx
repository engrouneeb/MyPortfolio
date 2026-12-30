"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, Parallax } from "swiper/modules";
import "swiper/css";
import { heroSlides } from "@/data/profile";
import { asset } from "@/lib/asset";
import TransitionLink from "./TransitionLink";

/** Full-screen home slider with parallax backgrounds and the autoplay progress ring. */
export default function HeroSlider() {
  const [running, setRunning] = useState(false);

  return (
    <div className="content full-height home-content">
      <div className="fs-gallery-wrap home-slider fl-wrap full-height">
        <Swiper
          className="swiper-container swiper-container-horizontal"
          modules={[Autoplay, Navigation, Pagination, Parallax]}
          loop
          parallax
          speed={1400}
          grabCursor
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ el: ".home-slider .swiper-pagination", clickable: true }}
          navigation={{ nextEl: ".home-slider .swiper-button-next", prevEl: ".home-slider .swiper-button-prev" }}
          onInit={() => setRunning(true)}
          onSlideChangeTransitionStart={() => setRunning(false)}
          onSlideChangeTransitionEnd={() => setRunning(true)}
        >
          {heroSlides.map((s, i) => (
            <SwiperSlide key={i}>
              <div className="fs-slider-item full-height fl-wrap">
                <div className="bg" data-swiper-parallax="40%" style={{ backgroundImage: `url(${asset(s.bg)})` }}></div>
                <div className="overlay"></div>
                <div className="hero-wrap">
                  <div className="container">
                    <div className="hero-item">
                      <h3>{s.kicker}</h3>
                      <h2>
                        {s.title[0]}
                        <br />
                        {i === 0 ? <span>{s.title[1]}</span> : s.title[1]}
                      </h2>
                      <div className="hero-dec"></div>
                      <p>{s.text}</p>
                      <TransitionLink href={s.cta.href} className="btn hide-icon">
                        <i className="fa-solid fa-caret-right"></i>
                        <span>{s.cta.label}</span>
                      </TransitionLink>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
          <div slot="container-end" className="sw-button swiper-button-next mob_bottom">
              <i className="fa-solid fa-caret-right"></i>
          </div>
          <div slot="container-end" className="sw-button swiper-button-prev mob_bottom">
            <i className="fa-solid fa-caret-left"></i>
          </div>
          <div slot="container-end" className="swiper-pagination"></div>
          <div slot="container-end" className={`slider-progress-bar ${running ? "act-slider" : ""}`}>
              <span>
                <svg className="circ" width="30" height="30">
                  <circle className="circ2" cx="15" cy="15" r="13" stroke="rgba(255,255,255,0.4)" strokeWidth="1" fill="none"></circle>
                  <circle className="circ1" cx="15" cy="15" r="13" style={{ stroke: "var(--accent)" }} strokeWidth="2" fill="none"></circle>
                </svg>
              </span>
          </div>
        </Swiper>
        <div className="hero-dec_top"></div>
        <div className="hero-dec_bottom"></div>
      </div>
    </div>
  );
}
