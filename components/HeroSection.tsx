"use client";

import { useRef } from "react";
import ScrollyCanvas from "./ScrollyCanvas";
import Overlay from "./Overlay";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <div id="home" ref={heroRef} className="relative">
      <ScrollyCanvas frameCount={120} />
      <Overlay heroRef={heroRef} />
    </div>
  );
}
