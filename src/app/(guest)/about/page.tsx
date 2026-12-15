import OurTeam from "@/modules/guest/about/components/organisms/our-team";
import AboutHeroSection from "@/modules/guest/about/components/organisms/AboutHeroSection";
import { AboutContactSection } from "@/modules/guest/components/organisms/AboutContactSection";


export default function AboutPage() {
  return (
    <div className="flex-1 bg-background">

      <AboutHeroSection />
      <AboutContactSection />
       <OurTeam />
    </div>
  );
}