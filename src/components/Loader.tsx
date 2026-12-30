"use client";

import { useEffect, useState } from "react";

/** Full-screen loader shown on the first visit, mirrors the template timing. */
export default function Loader() {
  const [spin, setSpin] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setSpin(false), 1200);
    const t2 = window.setTimeout(() => setHidden(true), 1800);
    const t3 = window.setTimeout(() => setGone(true), 2400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  return (
    <div className={`main-loader-wrap ${hidden ? "is-hidden" : ""} ${gone ? "is-gone" : ""}`}>
      <div className={`loader-spin ${spin ? "" : "novisspin"}`}>
        <span></span>
      </div>
      <div className="loader-dec"></div>
    </div>
  );
}
