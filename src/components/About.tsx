import { Compass, Eye, ShieldAlert, Award, Star, ArrowUpRight, Zap, Target } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const points = [
    {
      id: "about-craft",
      icon: Compass,
      title: "Interactive Craftsmanship",
      description: "We design and build bespoke spatial software that challenges the status quo of user interaction. Every border, typography pair, and light particle is curated with pixel-perfect precision.",
      accent: "border-[#0A0A0A] text-[#0A0A0A]",
    },
    {
      id: "about-performance",
      icon: Zap,
      title: "Ultra-Fluid Performance",
      description: "Our proprietary rendering loops synchronize with GPU refresh ticks directly. Enjoy interfaces that deliver unmatched responsiveness, high frame rates, and smooth performance.",
      accent: "border-[#0A0A0A] text-[#0A0A0A]",
    },
    {
      id: "about-architecture",
      icon: Target,
      title: "Glass-Layer Architecture",
      description: "Experience genuine material depth. By layering sub-surface blur profiles, vector outlines, and organic light emitters, we elevate simple digital views into physical art.",
      accent: "border-[#0A0A0A] text-[#0A0A0A]",
    },
  ];

  const visionPillars = [
    {
      number: "01",
      title: "Aesthetics of Motion",
      subtitle: "Interactions should carry physical weight and organic friction.",
    },
    {
      number: "02",
      title: "Tactile Minimalism",
      subtitle: "Strip away the decorative clutter to emphasize raw functional luxury.",
    },
    {
      number: "03",
      title: "Cinematic Lighting",
      subtitle: "Use real-time light fields to guide visual hierarchy naturally.",
    },
  ];

  return (
    <div className="relative z-20 bg-white text-[#0A0A0A]">
      {/* ================= ABOUT ZEXUS SECTION ================= */}
      <section id="about" className="relative py-24 px-6 overflow-hidden">
        {/* Subtle decorative grid lines */}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-[#0A0A0A]/10" />
        <div className="absolute top-[40%] right-[5%] w-[350px] h-[350px] rounded-full bg-[#D90429]/3 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-bold"
            >
              // 01. STUDIO IDENTITY
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black tracking-tight text-[#0A0A0A] mt-4 uppercase"
            >
              About ZEXUS
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2 }}
              className="text-[#0A0A0A]/70 mt-4 font-light text-lg"
            >
              We are a premier design and high-performance interactive technology studio. Our mission is to elevate simple web software into immersive digital environments.
            </motion.p>
          </div>

          {/* About Grid Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {points.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.id}
                  id={card.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="p-8 rounded-none bg-white border-2 border-[#0A0A0A] hover:bg-white hover:border-[#D90429] transition-all flex flex-col justify-between group shadow-[4px_4px_0px_rgba(10,10,10,1)] hover:shadow-[8px_8px_0px_rgba(217,4,41,1)] hover:translate-y-[-4px] hover:translate-x-[-4px]"
                >
                  <div>
                    {/* Bold Black Icon Frame */}
                    <div className="w-12 h-12 bg-[#0A0A0A] border-2 border-[#0A0A0A] text-white flex items-center justify-center mb-8 relative group-hover:bg-[#D90429] group-hover:border-[#D90429] transition-all shadow-[3px_3px_0px_rgba(217,4,41,0.5)]">
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    <h3 className="text-xl font-black text-[#0A0A0A] mb-4 tracking-tight uppercase font-sans">
                      {card.title}
                    </h3>
                    
                    <p className="text-[#0A0A0A]/75 text-sm leading-relaxed font-light mb-6 font-sans">
                      {card.description}
                    </p>
                  </div>

                  {/* Card footer details */}
                  <div className="flex items-center space-x-2 text-[10px] font-mono text-[#0A0A0A]/40 pt-4 border-t border-[#0A0A0A]/10 uppercase font-bold">
                    <span>DESIGN SPEC</span>
                    <span>•</span>
                    <span className="text-[#D90429]">ACCELERATED SYSTEM</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= OUR VISION SECTION ================= */}
      <section id="vision" className="relative py-24 px-6 overflow-hidden border-t border-[#0A0A0A]/10">
        <div className="absolute bottom-[20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#D90429]/3 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-bold"
            >
              // 02. MANIFESTO & PHILOSOPHY
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black tracking-tight text-[#0A0A0A] mt-4 uppercase"
            >
              Our Vision
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2 }}
              className="text-[#0A0A0A]/70 mt-4 font-light text-lg font-sans"
            >
              We believe that visual layouts should not just convey static text—they must react, breathe, and convey emotional depth to the end observer.
            </motion.p>
          </div>

          {/* Grid Layout of Vision & Core Intent */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Left large vision display (Matte Black Poster Style Card) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7 bg-[#0A0A0A] border-2 border-[#0A0A0A] p-8 md:p-12 relative flex flex-col justify-between overflow-hidden shadow-[8px_8px_0px_rgba(217,4,41,1)]"
            >
              {/* Halftone element */}
              <div 
                className="absolute inset-0 opacity-[0.03] pointer-events-none select-none z-0"
                style={{
                  backgroundImage: "radial-gradient(#FFFFFF 1.5px, transparent 1.5px)",
                  backgroundSize: "12px 12px",
                }}
              />
              
              <div className="relative z-10">
                <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/10 border border-white/15 text-[10px] font-mono text-[#D90429] font-black uppercase mb-6 tracking-widest">
                  <Star className="w-3.5 h-3.5" />
                  <span>THE SPATIAL MANIFESTO</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight uppercase font-sans">
                  Software that behaves with physical honesty.
                </h3>
                <p className="text-white/70 mt-6 font-light leading-relaxed text-base md:text-lg font-sans">
                  Traditional web platforms treat interfaces like digital paper. We reject this flat paradigm. Our vision is to merge physical weight, surface depth, and light field coordinates directly into standard browser interfaces. We design for individuals who view computer terminals as spaces, not just sheets of glass.
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/50 relative z-10">
                <span>ESTABLISHED © 2026</span>
                <span className="text-[#D90429] font-black flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer tracking-widest">
                  READ THE RESEARCH <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </motion.div>

            {/* Right pillars column (Pure White Cards with 2px borders) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              {visionPillars.map((pillar, index) => (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="p-6 md:p-8 bg-white border-2 border-[#0A0A0A] hover:border-[#D90429] hover:bg-neutral-50/50 transition-all flex gap-6 items-start shadow-[4px_4px_0px_rgba(10,10,10,1)] hover:shadow-[6px_6px_0px_rgba(217,4,41,0.8)]"
                >
                  <span className="text-3xl font-black text-[#D90429] font-mono tracking-tighter leading-none">
                    {pillar.number}
                  </span>
                  <div>
                    <h4 className="text-lg font-black text-[#0A0A0A] tracking-tight uppercase font-sans">
                      {pillar.title}
                    </h4>
                    <p className="text-[#0A0A0A]/70 text-sm font-light mt-1.5 leading-relaxed font-sans">
                      {pillar.subtitle}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
