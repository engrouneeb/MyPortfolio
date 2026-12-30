import type { Metadata } from "next";
import ParallaxSection from "@/components/ParallaxSection";
import PortfolioGrid from "@/components/PortfolioGrid";
import OrderCta from "@/components/OrderCta";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Portfolio gallery of mobile apps and full stack products built by Ouneeb Ur Rehman.",
};

export default function PortfolioPage() {
  return (
    <div className="content">
      <div className="column-content">
        <ParallaxSection
          bg="/images/bg/hero-4.jpg"
          title={
            <>
              My <span>Portfolio</span>
            </>
          }
          text="Every app and platform in one grid. Filter by type, click a card for details."
        />
        <PortfolioGrid />
        <OrderCta text="Ready to start your project?" />
      </div>
    </div>
  );
}
