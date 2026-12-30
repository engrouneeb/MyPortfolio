import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { education, experience, tools } from "@/data/resume";
import { asset } from "@/lib/asset";
import ParallaxSection from "@/components/ParallaxSection";
import ScrollNav from "@/components/ScrollNav";
import Counters from "@/components/Counters";
import ResumeList from "@/components/ResumeList";
import PieCharts from "@/components/PieCharts";
import OrderCta from "@/components/OrderCta";
import TransitionLink from "@/components/TransitionLink";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name}: software engineer from Islamabad, Pakistan. Senior mobile developer (React Native, Android) and full stack developer (.NET, Angular).`,
};

const sections = [
  { id: "sec1", label: "About" },
  { id: "sec2", label: "Experience" },
  { id: "sec3", label: "Education" },
  { id: "sec4", label: "Skills" },
  { id: "sec5", label: "Tools" },
];

export default function AboutPage() {
  return (
    <div className="content">
      <div className="column-content">
        <ScrollNav items={sections} />

        <ParallaxSection
          id="sec1"
          bg="/images/bg/hero-1.jpg"
          title={
            <>
              About <span>Me</span>
            </>
          }
          text="Hi, I'm Ouneeb Ur Rehman. A software engineer with 7+ years of experience building mobile apps and full stack products, from the first wireframe to the store listing."
        />

        <section>
          <div className="wrap-inner fl-wrap">
            <div className="container small-container">
              <div className="about-wrap">
                <div className="row">
                  <div className="col-md-5">
                    <div className="about-image fl-wrap">
                      <img src={asset("/images/profile.png")} className="respimg" alt={profile.name} />
                      <div className="triangle-dec">
                        <span></span>
                      </div>
                      <div className="ab_cirle-dec"></div>
                    </div>
                  </div>
                  <div className="col-md-2"></div>
                  <div className="col-md-5">
                    <div className="about-text fl-wrap">
                      <h3>Software Engineer</h3>
                      <h4>Senior Mobile Developer and Full Stack Developer from Islamabad, Pakistan.</h4>
                      <p>
                        I graduated in Software Engineering from UET Peshawar in 2017 and have spent the years since building apps that real people rely on: a learning
                        management system used by schools and academies, an NHS-approved patient app in the UK, a telehealth platform with video consultations, and a
                        co-parenting app for separated families.
                      </p>
                      <p>
                        My core stack is React Native and Android (Java) on mobile, with .NET and Angular on the web. As a freelancer I take on complete products: the app,
                        the REST API and the admin portal. I enjoy the hard parts, such as realtime chat, VoIP calling with Agora, push notifications and white-label builds
                        that ship to several brands from one codebase.
                      </p>
                      <p>I also help others: I have answered questions on Stack Overflow and trained new developers as an instructor.</p>
                      <div className="line-dec fl-wrap"></div>
                      <TransitionLink href="/projects/" className="btn hide-icon">
                        <i className="fa-solid fa-caret-right"></i>
                        <span>View Projects</span>
                      </TransitionLink>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="pattern-bg right-pos"></div>
        </section>

        <Counters />

        <section id="sec2" className="scroll-con-sec dec-sec">
          <div className="wrap-inner fl-wrap">
            <div className="container">
              <div className="section-title fl-wrap">
                <h2>
                  Work <span>Experience</span>
                </h2>
                <h4>Seven years across EdTech, healthcare and family products, on mobile and on the web.</h4>
              </div>
              <ResumeList entries={experience} />
              <a href={asset(profile.resumeUrl)} className="btn hide-icon" target="_blank" rel="noopener noreferrer">
                <i className="fa-solid fa-file-pdf"></i>
                <span>Download Resume</span>
              </a>
            </div>
            <div className="sec-dec"></div>
          </div>
          <div className="pattern-bg right-pos"></div>
        </section>

        <section id="sec3" className="scroll-con-sec">
          <div className="wrap-inner fl-wrap">
            <div className="container">
              <div className="section-title fl-wrap">
                <h2>
                  Edu<span>cation</span>
                </h2>
                <h4>Formal training in software engineering, followed by years of building for production.</h4>
              </div>
              <ResumeList entries={education} />
            </div>
            <div className="pattern-bg right-pos"></div>
            <div className="sec-dec"></div>
          </div>
        </section>

        <section id="sec4">
          <div className="wrap-inner fl-wrap">
            <div className="container">
              <div className="section-title fl-wrap">
                <h2>
                  Skills <span>&amp; Abilities</span>
                </h2>
                <h4>Mobile first, full stack when needed.</h4>
              </div>
              <PieCharts />
              <div className="serv-dec"></div>
            </div>
            <div className="pattern-bg right-pos"></div>
            <div className="sec-dec"></div>
          </div>
        </section>

        <section id="sec5">
          <div className="wrap-inner fl-wrap">
            <div className="container">
              <div className="section-title fl-wrap">
                <h2>
                  Tools <span>&amp; Tech</span>
                </h2>
                <h4>What I reach for day to day.</h4>
              </div>
              <div className="row">
                {tools.map((col, i) => (
                  <div className="col-md-4" key={i}>
                    <ul className="dec-list">
                      {col.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="pattern-bg right-pos"></div>
          </div>
        </section>

        <OrderCta text="Have a project in mind?" />
      </div>
    </div>
  );
}
