"use client";

import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";
import TransitionLink from "./TransitionLink";

export default function Footer() {
  const pathname = usePathname();
  const onContact = pathname.startsWith("/contact");
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="main-footer fl-wrap">
      <div className="footer-wrap fl-wrap">
        <div className="footer-inner">
          <div className="row">
            <div className="col-md-7 footer-cta">
              {onContact ? (
                <>
                  <h3>Prefer a quick chat?</h3>
                  <p>Message me on WhatsApp or connect on LinkedIn and we can set up a call.</p>
                  <a href={profile.socials[0].href} className="btn hide-icon" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-linkedin-in"></i>
                    <span>LinkedIn</span>
                  </a>
                </>
              ) : (
                <>
                  <h3>Let&apos;s build something together</h3>
                  <p>Have a mobile app or full stack project in mind? I am available for freelance work and full-time opportunities.</p>
                  <TransitionLink href="/contact/" className="btn hide-icon">
                    <i className="fa-solid fa-caret-right"></i>
                    <span>Get in touch</span>
                  </TransitionLink>
                </>
              )}
            </div>
          </div>
          <div className="policy-box fl-wrap">
            <span>
              &copy; {profile.name} {new Date().getFullYear()} / All rights reserved.
            </span>
          </div>
          <a className="to-top" onClick={toTop} role="button">
            <span>Back to Top</span>
            <i className="fa-solid fa-caret-up"></i>
          </a>
        </div>
        <div className="footer-decor"></div>
      </div>
    </footer>
  );
}
