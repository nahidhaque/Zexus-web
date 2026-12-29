import { useState } from "react";
import { Sparkles, Terminal, Cpu, ShieldAlert, CheckCircle2, ChevronRight, Activity, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

interface UpdateItem {
  id: string;
  type: "New Apps" | "New Games" | "Performance Improvements" | "New Features" | "Bug Fixes";
  icon: any;
  title: string;
  targetDate: string;
  status: "Baking" | "Planned" | "Optimizing" | "Review";
  details: string[];
}

export default function Updates() {
  const updates: UpdateItem[] = [
    {
      id: "up-apps",
      type: "New Apps",
      icon: Terminal,
      title: "ZEXUS OS Public Deployment",
      targetDate: "Q3 2026",
      status: "Review",
      details: [
        "Interactive file system simulation layers.",
        "Secure local-first state saving.",
        "Responsive vector layout workspace.",
      ],
    },
    {
      id: "up-games",
      type: "New Games",
      icon: Activity,
      title: "CHRONO_BREAK Alpha Live Playtest",
      targetDate: "Q4 2026",
      status: "Baking",
      details: [
        "Custom time dilation mechanics synced to viewport scrolling.",
        "Procedural 3D obstacle rendering.",
        "Mobile responsive joystick interface presets.",
      ],
    },
    {
      id: "up-performance",
      type: "Performance Improvements",
      icon: Cpu,
      title: "Vite Asset Delivery Optimization",
      targetDate: "Next Patch",
      status: "Optimizing",
      details: [
        "Compress and preload heavy layout vector files.",
        "Enable hardware-accelerated rendering on legacy GPUs.",
        "Eliminate re-draw events on mobile browser panels.",
      ],
    },
    {
      id: "up-features",
      type: "New Features",
      icon: Sparkles,
      title: "Topological Node Customization",
      targetDate: "Next Patch",
      status: "Planned",
      details: [
        "In-app color mapping for custom coordinate vectors.",
        "Responsive touch gestures to pinch and zoom graphs.",
        "Open-source JSON dataset ingestion module.",
      ],
    },
    {
      id: "up-bugs",
      type: "Bug Fixes",
      icon: ShieldAlert,
      title: "HMR Console Connection Warnings",
      targetDate: "Next Patch",
      status: "Review",
      details: [
        "Suppress benign WebSocket handshake error logs.",
        "Resolve layout height jumping on iOS safari address bar hides.",
        "Fix Spiderman container coordinate drift on massive resizes.",
      ],
    },
  ];

  return (
    <section id="updates" className="relative py-24 px-6 overflow-hidden z-20 border-t border-white/10 bg-[#0A0A0A] text-white">
      {/* Background visual details */}
      <div className="absolute top-[30%] left-[10%] w-[450px] h-[450px] rounded-full bg-[#D90429]/5 blur-[120px] pointer-events-none" />
      <div 
        className="absolute inset-0 opacity-[0.015] pointer-events-none select-none z-0"
        style={{
          backgroundImage: "radial-gradient(#FFFFFF 1.5px, transparent 1.5px)",
          backgroundSize: "14px 14px",
        }}
      />

      <div className="max-w-7xl mx-auto">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-black">
            // 08. TELEMETRY UPDATES
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mt-4 uppercase font-sans">
            System Updates
          </h2>
          <p className="text-white/60 mt-4 font-light text-lg">
            Track our operational sprints and upcoming development releases. This registry is kept updated live by our studio directors.
          </p>
        </div>

        {/* Updates list cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {updates.map((update, idx) => {
            const Icon = update.icon;

            return (
              <motion.div
                key={update.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 bg-black/40 border-2 border-white/10 hover:border-[#D90429] transition-all duration-300 flex flex-col justify-between group shadow-[4px_4px_0_rgba(255,255,255,0.05)] hover:shadow-[8px_8px_0_rgba(217,4,41,1)] hover:translate-y-[-4px] hover:translate-x-[-4px] relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] font-mono font-black text-[#D90429] tracking-widest uppercase bg-[#D90429]/10 border border-[#D90429]/30 px-2.5 py-1">
                      {update.type}
                    </span>
                    
                    <span
                      className={`text-[9px] font-mono font-bold tracking-widest px-2.5 py-1 rounded-none border ${
                        update.status === "Review"
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                          : update.status === "Baking"
                          ? "bg-amber-500/10 border-amber-500/30 text-amber-400 animate-pulse"
                          : update.status === "Optimizing"
                          ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-400"
                          : "bg-neutral-800 border-neutral-700 text-neutral-400"
                      }`}
                    >
                      {update.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-white uppercase tracking-tight group-hover:text-[#D90429] transition-colors font-sans">
                    {update.title}
                  </h3>

                  <div className="text-[10px] font-mono text-white/40 mt-1 mb-6 font-bold">
                    RELEASE EXPECTED // {update.targetDate}
                  </div>

                  {/* Bullet points list */}
                  <ul className="space-y-3.5 mb-8">
                    {update.details.map((detail, index) => (
                      <li key={index} className="flex gap-2.5 items-start">
                        <ChevronRight className="w-4 h-4 text-[#D90429] shrink-0 mt-0.5" />
                        <span className="text-white/70 text-xs font-light leading-relaxed font-sans">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-white/10 mt-auto flex items-center justify-between text-[10px] font-mono text-white/30 font-bold">
                  <span>LOG ID: #X-{update.id.slice(3).toUpperCase()}</span>
                  <div className="w-5 h-5 bg-white/5 border border-white/10 flex items-center justify-center relative group-hover:bg-[#D90429] group-hover:border-[#D90429] transition-all">
                    <Icon className="w-3 h-3 text-white" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
