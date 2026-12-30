"use client";

import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";
import { useUi } from "./UiProvider";
import TransitionLink from "./TransitionLink";

export default function SideNav() {
  const pathname = usePathname();
  const { menuOpen, isMobile, setMenuOpen } = useUi();
  const isActive = (href: string) => pathname === href || pathname === href.replace(/\/$/, "");

  return (
    <>
      <div className={`nav-holder-wrap ${menuOpen ? "is-open" : ""}`} style={!isMobile ? { left: menuOpen ? 0 : -450 } : undefined}>
        <div className="nav-title">Menu</div>
        <div className="nav-holder fl-wrap nv-widget">
          <nav>
            <ul>
              {profile.nav.map((item) => (
                <li key={item.href} className={isActive(item.href) ? "actli" : ""}>
                  <TransitionLink href={item.href} className={isActive(item.href) ? "act-link" : ""}>
                    <i className={item.icon}></i>
                    <span>{item.label}</span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="nav-title fl-wrap">Contact info</div>
        <div className="nav-contacts fl-wrap nv-widget">
          <ul>
            <li>
              <i className="fa-solid fa-envelope"></i>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <i className="fa-solid fa-phone"></i>
              <a href={profile.phoneHref}>{profile.phone}</a>
            </li>
            <li>
              <i className="fa-solid fa-location-dot"></i>
              <TransitionLink href="/contact/">{profile.location}</TransitionLink>
            </li>
          </ul>
        </div>
        <div className="nav-title fl-wrap">Find Me</div>
        <div className="nav-social fl-wrap nv-widget">
          <ul>
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}>
                  <i className={s.icon}></i>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={`nav-overlay ${isMobile && menuOpen ? "is-visible" : ""}`} onClick={() => setMenuOpen(false)}></div>
    </>
  );
}
