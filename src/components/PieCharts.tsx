"use client";

import { useEffect, useState } from "react";
import { skills } from "@/data/resume";
import { useInView } from "./useInView";

const R = 52.5; // ring radius, 45px thick like the template's easyPieChart
const C = 2 * Math.PI * R;

function Ring({ percent, run }: { percent: number; run: boolean }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!run) return;
    const start = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / 2500);
      setShown(Math.round(percent * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, percent]);

  return (
    <span className="chart">
      <svg viewBox="0 0 150 150">
        <circle cx="75" cy="75" r={R} fill="none" style={{ stroke: "var(--ring-track)" }} strokeWidth="45" />
        <circle
          className="ring-bar"
          cx="75"
          cy="75"
          r={R}
          fill="none"
          style={{ stroke: "var(--accent)" }}
          strokeWidth="45"
          strokeDasharray={C}
          strokeDashoffset={run ? C * (1 - percent / 100) : C}
        />
      </svg>
      <span className="percent">{shown}</span>
    </span>
  );
}

/** Skill donut charts that animate when scrolled into view. */
export default function PieCharts() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div className="piechart-holder animaper" ref={ref}>
      <div className="row">
        {skills.map((s) => (
          <div className="piechart col-md-4" key={s.name}>
            <Ring percent={s.percent} run={inView} />
            <h4>{s.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}
