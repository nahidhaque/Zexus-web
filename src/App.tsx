import { useState, useEffect, lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BackgroundParticles from "./components/BackgroundParticles";
import MouseGlow from "./components/MouseGlow";
import SpidermanHanging from "./components/SpidermanHanging";
import SpiderCompanion from "./components/SpiderCompanion";

// Lazy-loaded components below the fold for mobile optimization
const About = lazy(() => import("./components/About"));
const Services = lazy(() => import("./components/Services"));
const Apps = lazy(() => import("./components/Apps"));
const Gallery = lazy(() => import("./components/Gallery"));
const Learning = lazy(() => import("./components/Learning"));
const Roadmap = lazy(() => import("./components/Roadmap"));
const Updates = lazy(() => import("./components/Updates"));
const Feedback = lazy(() => import("./components/Feedback"));
const Creator = lazy(() => import("./components/Creator"));
const PrivacyPolicy = lazy(() => import("./components/PrivacyPolicy"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="app-container" className="relative bg-white min-h-screen text-[#0A0A0A] overflow-hidden font-sans selection:bg-[#D90429] selection:text-white">
      
      {/* Scroll Progress Indicator Bar - Rebranded to Crimson Red with clean glow */}
      <div
        id="scroll-progress-indicator"
        className="fixed top-0 left-0 h-[3px] bg-[#D90429] z-50 shadow-[0_0_12px_rgba(217,4,41,0.6)] transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* High-fidelity background interactives */}
      <BackgroundParticles />
      <MouseGlow />
      <SpidermanHanging />
      <SpiderCompanion />

      {/* Main sticky navigation bar */}
      <Navbar />

      {/* Central landing segments */}
      <main className="relative z-10">
        <Hero />
        <Suspense fallback={<div className="h-20" />}>
          <About />
          <Services />
          <Apps />
          <Gallery />
          <Learning />
          <Roadmap />
          <Updates />
          <Feedback />
          <Creator />
          <PrivacyPolicy />
          <Contact />
          <Footer />
        </Suspense>
      </main>
    </div>
  );
}
