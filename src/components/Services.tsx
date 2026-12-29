import { Layers, Cpu, Sparkles, Code, PenTool, Activity, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export default function Services() {
  const serviceList = [
    {
      icon: PenTool,
      title: "Bespoke UI/UX Design",
      desc: "Architecting interactive, eye-safe layouts focusing heavily on responsive micro-interactions, custom fonts, and balanced typography hierarchy.",
      color: "text-[#D90429]",
      glowBg: "rgba(217, 4, 41, 0.15)",
      border: "hover:border-[#D90429]",
    },
    {
      icon: Cpu,
      title: "High-Performance Engineering",
      desc: "Developing web integrations that link natively with hardware. Fast, resource-light, and optimized for smooth 60 FPS transitions.",
      color: "text-[#D90429]",
      glowBg: "rgba(217, 4, 41, 0.15)",
      border: "hover:border-[#D90429]",
    },
    {
      icon: Layers,
      title: "CGI & Spatial Rendering",
      desc: "Crafting sub-surface glass layers, procedural vector grids, and lighting fields designed to create a sense of tactile depth on static screens.",
      color: "text-[#D90429]",
      glowBg: "rgba(217, 4, 41, 0.15)",
      border: "hover:border-[#D90429]",
    },
    {
      icon: Code,
      title: "Creative Tech Stacks",
      desc: "Engineering self-contained systems without bloated code. Clean, modular architectures built strictly with modern technologies.",
      color: "text-[#D90429]",
      glowBg: "rgba(217, 4, 41, 0.15)",
      border: "hover:border-[#D90429]",
    },
  ];

  return (
    <section id="studio" className="relative py-24 px-6 overflow-hidden z-20 border-t border-white/10 bg-[#0A0A0A] text-white">
      {/* Background halftone layout */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none select-none z-0"
        style={{
          backgroundImage: "radial-gradient(#FFFFFF 1.5px, transparent 1.5px)",
          backgroundSize: "16px 16px",
        }}
      />
      <div className="absolute top-[30%] right-[10%] w-[400px] h-[400px] rounded-full bg-[#D90429]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-black">
            // 03. CORE CAPABILITIES
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mt-4 uppercase">
            Our Premium Services
          </h2>
          <p className="text-white/70 mt-4 font-light text-lg">
            We operate at the convergence of world-class design and hardware-accelerated code to craft unparalleled digital interactive experiences.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {serviceList.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`p-8 rounded-none bg-black/40 border-2 border-white/10 transition-all duration-300 group flex flex-col md:flex-row gap-8 items-start relative overflow-hidden ${service.border} shadow-[4px_4px_0px_rgba(255,255,255,0.05)] hover:shadow-[8px_8px_0px_rgba(217,4,41,1)] hover:translate-y-[-4px] hover:translate-x-[-4px]`}
              >
                {/* Visual hover color swipe */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.01] to-transparent pointer-events-none" />
                
                {/* Glowing Icon Block */}
                <div className="w-14 h-14 bg-white/5 border-2 border-white/10 flex items-center justify-center shrink-0 relative group-hover:bg-[#D90429] group-hover:border-[#D90429] transition-all duration-300">
                  <Icon className={`w-7 h-7 text-white group-hover:text-white filter drop-shadow-[0_0_8px_currentColor]`} />
                  <div
                    className="absolute inset-0 blur-md -z-10 opacity-30 group-hover:scale-125 transition-transform duration-500 bg-[#D90429]"
                  />
                </div>

                {/* Text Content */}
                <div className="space-y-3 flex-grow">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-xl md:text-2xl font-black text-white tracking-tight uppercase group-hover:text-[#D90429] transition-colors">
                      {service.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-[#D90429] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </div>
                  <p className="text-white/70 text-sm font-light leading-relaxed font-sans">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
