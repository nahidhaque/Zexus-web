import { useEffect, useRef } from "react";
import { Play, ArrowUpRight, Sparkles, Terminal, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import gsap from "gsap";

// Vector Technical Crosshair Marker
const Crosshair = ({ className = "" }: { className?: string }) => (
  <div className={`absolute w-6 h-6 flex items-center justify-center pointer-events-none select-none ${className}`}>
    <div className="absolute w-[1px] h-full bg-[#0A0A0A]/15" />
    <div className="absolute h-[1px] w-full bg-[#0A0A0A]/15" />
    <div className="w-1.5 h-1.5 bg-[#D90429] rounded-none" />
  </div>
);

// Abstract ink splatters and brush stroke paths to create the hand-painted poster aesthetic
const AbstractBrushStrokes = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
    {/* Large dry-brush sweep (top left to bottom right) */}
    <svg viewBox="0 0 1000 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute top-[5%] left-[-10%] w-[120%] md:w-[70%] h-auto opacity-[0.09] md:opacity-[0.06] transform -rotate-6">
      <path d="M50 150 C 300 20, 600 280, 950 150 C 700 80, 400 220, 50 150 Z" fill="#0A0A0A" />
      <path d="M150 180 C 320 60, 580 240, 850 180 C 620 120, 380 210, 150 180 Z" fill="#D90429" />
    </svg>

    {/* Ink paint splatter details */}
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-[25%] right-[5%] w-[180px] h-[180px] opacity-[0.08] transform rotate-12">
      <circle cx="50" cy="50" r="14" fill="#0A0A0A" />
      <circle cx="28" cy="40" r="4" fill="#0A0A0A" />
      <circle cx="70" cy="58" r="3.5" fill="#D90429" />
      <circle cx="45" cy="72" r="2" fill="#0A0A0A" />
      <circle cx="55" cy="22" r="1.5" fill="#0A0A0A" />
      <circle cx="35" cy="65" r="1" fill="#0A0A0A" />
      <path d="M44 46 Q 30 35 18 52" stroke="#0A0A0A" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M56 54 Q 72 65 82 48" stroke="#D90429" strokeWidth="1.2" strokeLinecap="round" />
    </svg>

    {/* Geometric diagonal hatch overlay */}
    <svg className="absolute top-[45%] right-[-5%] w-[300px] h-[200px] opacity-[0.04]" viewBox="0 0 100 100">
      <defs>
        <pattern id="hatch" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="10" stroke="#0A0A0A" strokeWidth="1.5" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill="url(#hatch)" />
    </svg>
  </div>
);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Premium entry animation using GSAP
    const tl = gsap.timeline();
    
    tl.fromTo(".poster-reveal", 
      { y: 80, opacity: 0, skewY: 2 },
      { y: 0, opacity: 1, skewY: 0, duration: 1.2, stagger: 0.15, ease: "power4.out" }
    );

    tl.fromTo(".poster-fade-in",
      { opacity: 0, scale: 0.98 },
      { opacity: 1, scale: 1, duration: 1, ease: "power3.out" },
      "-=0.6"
    );
  }, []);


  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden pt-36 pb-24 px-6 z-20 bg-[#FFFFFF] text-[#0A0A0A] selection:bg-[#D90429] selection:text-[#FFFFFF]"
    >
      {/* 1. Halftone Dot Grid Pattern Background */}
      <div 
        className="absolute inset-0 opacity-[0.06] pointer-events-none select-none z-0"
        style={{
          backgroundImage: "radial-gradient(#0A0A0A 1.5px, transparent 1.5px)",
          backgroundSize: "16px 16px",
        }}
      />

      {/* 2. Abstract Ink Splatters & Paint Brush Vectors */}
      <AbstractBrushStrokes />

      {/* 3. Oversized Cropped Typography fading into background */}
      <div className="absolute top-[8%] left-[-2%] text-[24vw] leading-none font-black text-[#0A0A0A]/[0.03] select-none pointer-events-none tracking-tighter z-0 uppercase font-sans">
        ZEXUS
      </div>
      <div className="absolute bottom-[5%] right-[-4%] text-[18vw] leading-none font-black text-[#0A0A0A]/[0.02] select-none pointer-events-none tracking-tight z-0 uppercase font-sans">
        CTRL.01
      </div>

      {/* Technical Print Grid Registration Marks */}
      <Crosshair className="top-8 left-8" />
      <Crosshair className="top-8 right-8" />
      <Crosshair className="bottom-8 left-8" />
      <Crosshair className="bottom-8 right-8" />

      {/* Minimalistic Grid Line Accents representing professional blueprint layouts */}
      <div className="absolute left-16 top-0 bottom-0 w-[1px] bg-[#0A0A0A]/5 hidden lg:block" />
      <div className="absolute right-16 top-0 bottom-0 w-[1px] bg-[#0A0A0A]/5 hidden lg:block" />

      <div className="max-w-6xl mx-auto flex flex-col items-center text-center space-y-12 w-full z-10 relative">
        
        {/* Category Header & Poster Metadata Grid */}
        <div className="poster-fade-in flex flex-col md:flex-row items-center justify-between w-full border-b border-[#0A0A0A]/10 pb-6 mb-2 text-left gap-4">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 bg-[#D90429]" />
            <span className="text-[11px] font-mono tracking-[0.3em] text-[#0A0A0A] font-extrabold uppercase">
              SPECIFICATION // RASTER.2026
            </span>
          </div>
          <div className="text-[10px] font-mono text-[#0A0A0A]/50 flex items-center gap-6">
            <span>GRID_REF: 35.8012</span>
            <span>•</span>
            <span className="text-[#D90429] font-bold">TYPE: PURE PERFORMANCE</span>
          </div>
        </div>

        {/* Massive Ultra-Bold Uppercase Typography Stack */}
        <div className="flex flex-col items-center select-text w-full space-y-2 sm:space-y-4">
          <div className="overflow-hidden py-1">
            <h1 className="poster-reveal text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none text-[#0A0A0A] uppercase">
              THE FUTURE OF
            </h1>
          </div>
          
          {/* Crimson Red Block-style Title Row */}
          <div className="overflow-hidden py-2 w-full flex justify-center">
            <div className="poster-reveal bg-[#D90429] text-white px-6 py-2.5 sm:py-3.5 transform -skew-x-6 inline-block shadow-[8px_8px_0px_rgba(10,10,10,1)] hover:skew-x-0 transition-transform duration-300">
              <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none uppercase">
                SPATIAL INTERACTION
              </h2>
            </div>
          </div>

          <div className="overflow-hidden py-1">
            <h3 className="poster-reveal text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-none text-[#0A0A0A] uppercase flex items-center justify-center gap-3">
              POWERED BY <span className="text-[#D90429]">ZEXUS</span>
              <span className="w-3.5 h-3.5 bg-[#0A0A0A]" />
            </h3>
          </div>
        </div>

        {/* Editorial Subheading & Graphic Division Block */}
        <div className="poster-fade-in grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left max-w-4xl pt-4 border-t border-[#0A0A0A]/15 w-full">
          <div className="lg:col-span-4 flex items-center gap-4">
            <div className="text-[12px] font-mono font-extrabold tracking-widest text-[#D90429] border-l-4 border-[#0A0A0A] pl-3">
              [ 01 // OVERVIEW ]
            </div>
            <div className="h-[1px] bg-[#0A0A0A]/10 flex-grow lg:hidden" />
          </div>
          <div className="lg:col-span-8">
            <p className="text-base sm:text-lg text-[#0A0A0A]/80 font-medium tracking-wide leading-relaxed">
              Zexus is an elite physical rendering suite crafting lightweight, high-contrast, mathematically honest web environments. We eliminate complex runtime operations to achieve instantaneous browser rasterization.
            </p>
          </div>
        </div>

        {/* High-Contrast Interactive CTA Buttons */}
        <div className="poster-fade-in flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-6">
          <a
            href="#projects"
            className="w-full sm:w-auto px-10 py-4.5 bg-[#0A0A0A] text-white hover:bg-[#D90429] transition-all duration-300 rounded-none font-black tracking-[0.2em] text-xs flex items-center justify-center space-x-3 shadow-[6px_6px_0px_rgba(217,4,41,1)] hover:translate-y-[-2px] hover:translate-x-[-2px] hover:shadow-[8px_8px_0px_rgba(10,10,10,1)] active:translate-y-[0px]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>EXPLORE THE STUDIO</span>
          </a>
          <a
            href="#about"
            className="w-full sm:w-auto px-10 py-4.5 bg-transparent border-2 border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-all duration-300 rounded-none font-black tracking-[0.2em] text-xs flex items-center justify-center space-x-3 hover:translate-y-[-2px] hover:translate-x-[-2px] hover:shadow-[6px_6px_0px_rgba(217,4,41,0.2)] active:translate-y-[0px]"
          >
            <span>LEARN SPECIFICATION</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>


      </div>


    </section>
  );
}
