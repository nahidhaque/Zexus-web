import { Cpu, Layout, Layers, Terminal, Sparkles, Code2 } from "lucide-react";
import { motion } from "motion/react";

export default function TechStack() {
  const techs = [
    {
      icon: Cpu,
      name: "WebGPU Rendering",
      category: "Graphics Core",
      desc: "Natively harnesses modern system GPUs to compute fluid physics overlays and micro-particle movements right in the viewport.",
      color: "text-[#D90429]",
      glowBg: "rgba(217, 4, 41, 0.15)",
    },
    {
      icon: Layout,
      name: "React 19 & Vite",
      category: "Runtime Engine",
      desc: "An extremely fast client framework utilizing asynchronous state streaming and instant compilation boundaries.",
      color: "text-[#D90429]",
      glowBg: "rgba(217, 4, 41, 0.15)",
    },
    {
      icon: Layers,
      name: "Tailwind CSS v4",
      category: "Visual System",
      desc: "Leverages a highly optimized global CSS compiler to handle modern layout layers, custom typography tracking, and pure off-white colors.",
      color: "text-[#D90429]",
      glowBg: "rgba(217, 4, 41, 0.15)",
    },
    {
      icon: Terminal,
      name: "TypeScript Strict",
      category: "Data Integrity",
      desc: "Maintains absolute functional structure and type-safe module integrations across all our interactive views.",
      color: "text-[#D90429]",
      glowBg: "rgba(217, 4, 41, 0.15)",
    },
    {
      icon: Sparkles,
      name: "GSAP & Motion",
      category: "Kinetic Layout",
      desc: "Combines powerful timeline-based GSAP scripting with spring-physics Framer Motion declarations for world-class animations.",
      color: "text-[#D90429]",
      glowBg: "rgba(217, 4, 41, 0.15)",
    },
    {
      icon: Code2,
      name: "Modern ES Modules",
      category: "Modular Stack",
      desc: "Bypasses standard bloated bundle structures to stream self-contained components as lean and clean ESM payloads.",
      color: "text-[#D90429]",
      glowBg: "rgba(217, 4, 41, 0.15)",
    },
  ];

  return (
    <section id="tech" className="relative py-24 px-6 overflow-hidden z-20 border-t border-[#0A0A0A]/10 bg-white text-[#0A0A0A]">
      {/* Background halftone elements */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none select-none z-0"
        style={{
          backgroundImage: "radial-gradient(#0A0A0A 1.5px, transparent 1.5px)",
          backgroundSize: "16px 16px",
        }}
      />
      <div className="absolute bottom-[20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#D90429]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-black">
            // 05. INFRASTRUCTURE & STANDARDS
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0A0A0A] mt-4 uppercase">
            Our Technology Stack
          </h2>
          <p className="text-[#0A0A0A]/70 mt-4 font-light text-lg font-sans">
            We build strictly on next-generation web standards. No heavy assets, no bloated plugins—just highly optimized hardware-accelerated code.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techs.map((tech, index) => {
            const Icon = tech.icon;

            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-none bg-white border-2 border-[#0A0A0A] hover:border-[#D90429] transition-all duration-300 group relative flex flex-col justify-between shadow-[4px_4px_0px_rgba(10,10,10,1)] hover:shadow-[8px_8px_0px_rgba(217,4,41,1)] hover:translate-y-[-4px] hover:translate-x-[-4px]"
              >
                {/* Visual mesh pattern under the grid card */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,10,10,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,10,10,0.015)_1px,transparent_1px)] bg-[size:1rem_1rem] opacity-30 pointer-events-none" />
                
                <div>
                  {/* Category & Icon Header */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-[10px] font-mono font-black tracking-widest text-[#0A0A0A]/40 uppercase">
                      {tech.category}
                    </span>
                    <div className="w-10 h-10 bg-[#0A0A0A] text-white flex items-center justify-center relative shadow-[3px_3px_0px_rgba(217,4,41,0.5)] group-hover:bg-[#D90429] transition-colors">
                      <Icon className="w-5 h-5 text-white" />
                      <div
                        className="absolute inset-0 blur-md -z-10 opacity-30 group-hover:scale-125 transition-transform duration-300 bg-[#D90429]"
                      />
                    </div>
                  </div>

                  {/* Name and Description */}
                  <h3 className="text-xl font-black text-[#0A0A0A] tracking-tight group-hover:text-[#D90429] transition-colors uppercase font-sans">
                    {tech.name}
                  </h3>
                  <p className="text-[#0A0A0A]/70 text-sm font-light mt-3 leading-relaxed font-sans">
                    {tech.desc}
                  </p>
                </div>

                {/* Micro tech telemetry readout */}
                <div className="mt-8 pt-4 border-t border-[#0A0A0A]/10 flex items-center justify-between text-[8px] font-mono text-[#0A0A0A]/40 uppercase font-black">
                  <span>SYS_COMPILED: OK</span>
                  <span>COMPATIBILITY: 100%</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
