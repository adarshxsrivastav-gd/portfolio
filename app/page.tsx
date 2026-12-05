import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import Stats from "@/components/Stats";
import Brands from "@/components/Brands";
import SelectedWork from "@/components/SelectedWork";
import Expertise from "@/components/Expertise";
import BeyondExecution from "@/components/BeyondExecution";
import Experience from "@/components/Experience";
import MyProgress from "@/components/MyProgress";
import CreativeInnovationLab from "@/components/CreativeInnovationLab";
import AIToolkit from "@/components/AIToolkit";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-transparent">
      {/* 1. Original locked cinematic hero */}
      <HeroSection />

      {/* 2. Signature post-hero transition + 4 core pillars */}
      <IntroSection />

      {/* 3. Verified impact metrics & trusted brands */}
      <Stats />
      <Brands />

      {/* 4. Selected work exact order: 01 Molly Showcase, 02 AI Films & Ads (RTL), 03 Edited Motion, 04 Design Expertise */}
      <SelectedWork />
      <Expertise />

      {/* 5. Leadership and strategic expertise */}
      <BeyondExecution />

      {/* 6. Professional experience timeline & education */}
      <Experience />

      {/* 7. My Progress — 5-stage career evolution */}
      <MyProgress />

      {/* 8. Creative Technology, Automation & Complete Tool Stack */}
      <CreativeInnovationLab />
      <AIToolkit />
      <Skills />

      {/* 9. About me & positioning summary */}
      <About />

      {/* 10 & 11. Closing CTA ("Ready to build what's next?") & Recruitment Footer */}
      <Contact />
    </main>
  );
}
