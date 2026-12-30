"use client";

import { useUi } from "./UiProvider";

/** The 5x5 tile curtain that covers the content between pages (template's .page-load). */
export default function PageTransition() {
  const { phase, order } = useUi();
  const active = phase !== "idle";
  const cls = ["page-load", active ? "is-active" : "", phase === "in" || phase === "hold" ? "is-in" : ""].join(" ");
  // position of each tile in the random order decides its delay
  const delayFor = (i: number) => `${order.indexOf(i) * 30}ms`;

  return (
    <div className={cls} aria-hidden="true">
      <div className={`loader-spin ${phase === "in" || phase === "hold" ? "visspin" : ""}`}>
        <span></span>
      </div>
      {Array.from({ length: 25 }, (_, i) => (
        <div className="pl-row" key={i}>
          <span className="pl-row-anim" style={{ transitionDelay: delayFor(i) }}></span>
        </div>
      ))}
    </div>
  );
}
