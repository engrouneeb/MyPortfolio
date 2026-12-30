import HeroSlider from "@/components/HeroSlider";
import ParallaxSection from "@/components/ParallaxSection";
import ServiceTabs from "@/components/ServiceTabs";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <div className="home-content row">
        <ParallaxSection
          bg="/images/bg/hero-3.jpg"
          title={
            <>
              What I <span>do</span>
            </>
          }
          text="I build mobile apps and the backends behind them. Over the last 7 years I have shipped learning management, telehealth, patient care and family apps to both stores, and built full stack products with .NET APIs, Angular portals and React Native clients."
        />
        <ServiceTabs />
      </div>
    </>
  );
}
