"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";
import { useUi } from "./UiProvider";
import TransitionLink from "./TransitionLink";

export default function Header() {
  const pathname = usePathname();
  const { menuOpen, toggleMenu } = useUi();
  const title = profile.pageTitles[pathname] ?? profile.pageTitles[`${pathname}/`] ?? "Home";

  return (
    <header className="main-header">
      <div className="logo-holder">
        <TransitionLink href="/">
          <img src={asset("/images/profile.png")} alt={profile.name} />
          <span>{profile.name}</span>
        </TransitionLink>
      </div>
      <div className="breadcrumb-wrap">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={title}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {title}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className={`nav-button-wrap ${menuOpen ? "" : "vis-menbut"}`} onClick={toggleMenu} role="button" aria-label="Toggle menu">
        <div className="nav-button">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  );
}
