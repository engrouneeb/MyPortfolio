import type { Metadata } from "next";
import { projects } from "@/data/projects";
import ParallaxSection from "@/components/ParallaxSection";
import ProjectCard from "@/components/ProjectCard";
import ProjectsSidebar from "@/components/ProjectsSidebar";
import OrderCta from "@/components/OrderCta";

export const metadata: Metadata = {
  title: "Projects",
  description: "Mobile and full stack projects by Ouneeb Ur Rehman: Calimatic LMS, Sciensus InTouch, CPR Enroll, Guardian MD, Klinikya, GoParent, Projul, Simple Safety, Reid Health, PalletPal, Pinghub, Festive, Daily Deen, plus web platforms such as Lead Perfection, Coursatik LMS, EMR, Compliance Studio, E-Metals, Anvizent and Dine Connect.",
};

export default function ProjectsPage() {
  return (
    <div className="content">
      <div className="column-content">
        <ParallaxSection
          bg="/images/bg/hero-2.jpg"
          title={
            <>
              My <span>Projects</span>
            </>
          }
          text="Apps and platforms I have built or led, with my role on each."
        />
        <div className="row projects-row">
          <div className="col-md-8">
            <div className="post-container fl-wrap">
              {projects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
          <div className="col-md-4">
            <ProjectsSidebar />
          </div>
        </div>
        <div className="fl-wrap limit-box"></div>
        <OrderCta text="Want an app like these?" />
      </div>
    </div>
  );
}
