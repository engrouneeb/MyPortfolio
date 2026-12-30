"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { asset } from "@/lib/asset";

type Props = {
  bg: string;
  id?: string;
  title: React.ReactNode;
  text?: string;
};

/** Section header with a slowly moving background image (template's Scrollax effect). */
export default function ParallaxSection({ bg, id, title, text }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section className="parallax-section content-parallax-section" id={id} ref={ref}>
      <motion.div className="bg" style={{ backgroundImage: `url(${asset(bg)})`, y }} />
      <div className="overlay"></div>
      <div className="container">
        <div className="section-title">
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
      </div>
    </section>
  );
}
