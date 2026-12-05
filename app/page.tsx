import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import Stats from "@/components/Stats";
import Brands from "@/components/Brands";
import SelectedWork from "@/components/SelectedWork";
import Expertise from "@/components/Expertise";
import BeyondExecution from "@/components/BeyondExecution";
import Experience from "@/components/Experience";
import MyProgress from "@/components/MyProgress";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-transparent">
      {/* 1. Original locked cinematic hero */}
      <HeroSection />

      {/* 2. Concise editorial introduction */}
      <IntroSection />

      {/* 3. Verified impact strip & trusted brands */}
      <Stats />
      <Brands />

      {/* 4. Selected work sequence: 01 Molly, 02 AI Films & Ads (RTL Carousel), 03 Edited Films & Motion (RTL Carousel), 04 Design Expertise */}
      <SelectedWork />
      <Expertise />

      {/* 5. Leadership & strategic highlights */}
      <BeyondExecution />

      {/* 6. Experience timeline & education */}
      <Experience />

      {/* 7. Compact 5-stage visual progress */}
      <MyProgress />

      {/* 8. Clean Creative Tools, AI Stack (incl. Higgsfield AI), Compact Automation Strip & Claude 101 */}
      <Skills />

      {/* 9. Restored authentic About Me */}
      <About />

      {/* 10. Closing CTA ("Ready to build what's next?") & Restored Contact / Footer */}
      <Contact />
    </main>
  );
}
