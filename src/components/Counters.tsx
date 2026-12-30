"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { useInView } from "./useInView";

function CountUp({ to, run }: { to: number; run: boolean }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return;
    const start = performance.now();
    const dur = 1800;
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{val}</>;
}

/** The three big numbers on the About page, counting up when scrolled into view. */
export default function Counters() {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <section ref={ref}>
      <div className="inline-facts-holder row">
        {profile.stats.map((s) => (
          <div className="inline-facts-wrap col-md-4" key={s.label}>
            <div className="inline-facts">
              <i className={s.icon}></i>
              <div className="milestone-counter">
                <div className="stats animaper">
                  <div className="num">
                    <CountUp to={s.value} run={inView} />
                  </div>
                </div>
              </div>
              <h6>{s.label}</h6>
              <span className="dec-counter">{s.value}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
