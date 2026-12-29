import { CheckCircle2, Shield, Circle } from "lucide-react";
import { motion } from "motion/react";

export default function Roadmap() {
  const steps = [
    {
      quarter: "PHASE 01",
      title: "Core Render Loop Refinement",
      status: "completed",
      badge: "COMPLETED",
      description: "Successfully developed the baseline WebGPU graphics scheduler and layout rendering loops. Achieved draw speeds of under 1.24ms on desktop browsers. Handled strict spring physics model tests.",
      color: "border-[#D90429] text-[#D90429]",
      glowBg: "rgba(217, 4, 41, 0.1)",
    },
    {
      quarter: "PHASE 02",
      title: "Interactive Components Beta",
      status: "active",
      badge: "ACTIVE IN PROGRESS",
      description: "Releasing our first batch of bespoke glassmorphic UI components and gesture-based interaction kits. Introducing responsive grid friction modules for professional web developers.",
      color: "border-[#D90429] text-[#D90429]",
      glowBg: "rgba(217, 4, 41, 0.15)",
    },
    {
      quarter: "PHASE 03",
      title: "3D Topology Scanner Launch",
      status: "upcoming",
      badge: "UPCOMING Q3",
      description: "Public beta release of the procedural network graph projection tools (Cosmos engine). Direct compatibility with rich database matrices and responsive canvas wrappers.",
      color: "border-neutral-700 text-neutral-500",
      glowBg: "rgba(255, 255, 255, 0.05)",
    },
    {
      quarter: "PHASE 04",
      title: "Enterprise Studio Ecosystem",
      status: "upcoming",
      badge: "FUTURE GOAL",
      description: "Expanding corporate partnerships to deliver customized high-performance interaction suites for digital brands. Provisioning specialized high-availability spatial asset CDN channels.",
      color: "border-neutral-700 text-neutral-500",
      glowBg: "rgba(255, 255, 255, 0.05)",
    },
  ];

  return (
    <section id="roadmap" className="relative py-24 px-6 overflow-hidden z-20 border-t border-white/10 bg-[#0A0A0A] text-white">
      {/* Background glows */}
      <div className="absolute top-[50%] left-[-10%] w-[450px] h-[450px] rounded-full bg-[#D90429]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-black">
            // 07. EVOLUTION & TIMELINE
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mt-4 uppercase">
            Strategic Roadmap
          </h2>
          <p className="text-white/70 mt-4 font-light text-lg">
            Track our execution timeline as we build the world's most expressive and responsive interaction platform for bespoke web software.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Timeline center line */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#D90429] via-[#0A0A0A] to-[#D90429]/10 shadow-[0_0_15px_rgba(217,4,41,0.4)]" />

          {/* Timeline Cards */}
          <div className="space-y-12">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={step.quarter}
                  className={`flex flex-col md:flex-row items-stretch relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="hidden md:block w-1/2" />

                  {/* Centered Node Bullet */}
                  <div className="absolute left-4 md:left-1/2 top-6 md:-translate-x-1/2 flex items-center justify-center z-10">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                      className={`w-9 h-9 rounded-none bg-black border-2 flex items-center justify-center ${
                        step.status === "completed"
                          ? "border-[#D90429] shadow-[0_0_15px_rgba(217,4,41,0.4)]"
                          : step.status === "active"
                          ? "border-[#D90429] shadow-[0_0_15px_rgba(217,4,41,0.4)] animate-pulse"
                          : "border-neutral-700"
                      }`}
                    >
                      {step.status === "completed" ? (
                        <CheckCircle2 className="w-5 h-5 text-[#D90429]" />
                      ) : step.status === "active" ? (
                        <Shield className="w-4 h-4 text-[#D90429]" />
                      ) : (
                        <Circle className="w-3.5 h-3.5 text-neutral-600" />
                      )}
                    </motion.div>
                  </div>

                  {/* Timeline Card Box */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 30 : -30, y: 10 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 80 }}
                    className="w-full md:w-[45%] ml-12 md:ml-0 p-8 rounded-none bg-black/40 border-2 border-white/10 hover:border-[#D90429] transition-all shadow-[4px_4px_0_rgba(255,255,255,0.05)] hover:shadow-[8px_8px_0_rgba(217,4,41,1)] hover:translate-y-[-4px] hover:translate-x-[-4px] relative group"
                  >
                    <div
                      className={`absolute top-0 bottom-0 w-1 ${
                        isEven ? "right-0" : "left-0"
                      } bg-[#D90429] opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    />

                    {/* Header */}
                    <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
                      <span className="text-2xl font-black text-white font-mono tracking-tight">
                        {step.quarter}
                      </span>
                      
                      <span
                        className={`text-[9px] font-mono font-bold tracking-widest px-2.5 py-1 rounded-none border ${
                          step.status === "completed"
                            ? "bg-[#D90429]/10 border-[#D90429]/30 text-[#D90429]"
                            : step.status === "active"
                            ? "bg-[#D90429]/20 border-[#D90429]/40 text-[#D90429]"
                            : "bg-neutral-800 border-neutral-700 text-neutral-500"
                        }`}
                      >
                        {step.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-white tracking-tight group-hover:text-[#D90429] transition-colors uppercase font-sans">
                      {step.title}
                    </h3>
                    
                    <p className="text-white/70 font-light text-sm mt-3 leading-relaxed font-sans">
                      {step.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between text-[8px] font-mono text-neutral-600 font-bold">
                      <span>VERIFY: OK</span>
                      <span>HASH: #00xZ-{step.quarter.replace(" ", "")}</span>
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
