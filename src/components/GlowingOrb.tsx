import { motion } from "motion/react";

export default function GlowingOrb() {
  return (
    <div className="absolute top-[-5%] right-[-10%] sm:top-[-10%] sm:right-[-12%] md:top-10 md:right-[2%] lg:right-[4%] xl:right-[6%] w-[180px] h-[180px] sm:w-[260px] sm:h-[260px] md:w-[460px] md:h-[460px] lg:w-[540px] lg:h-[540px] pointer-events-none select-none z-10 overflow-visible">
      
      {/* 1. Volumetric Ambient Bloom Background (Illuminates the workspace canvas) - Optimized blur and animation for mobile */}
      <div 
        className="absolute inset-[-15%] rounded-full bg-gradient-to-tr from-neon-purple/15 via-neon-blue/15 to-neon-pink/10 blur-[40px] md:blur-[120px] mix-blend-screen opacity-60 md:opacity-75 animate-orb-glow"
        style={{
          willChange: "transform, opacity",
        }}
      />

      {/* 2. Floating Glassmorphic Orb Body - Static gradient on mobile, transparent on desktop with fluid blobs */}
      <div 
        className="w-full h-full rounded-full relative overflow-hidden border border-white/[0.06] md:border-white/[0.08] backdrop-blur-[6px] md:backdrop-blur-[36px] saturate-[120%] md:saturate-[140%] flex items-center justify-center animate-orb-float shadow-[inset_0_2px_8px_rgba(255,255,255,0.08),_0_15px_35px_-10px_rgba(0,0,0,0.6)] md:shadow-[inset_0_2px_15px_rgba(255,255,255,0.12),_0_25px_60px_-15px_rgba(0,0,0,0.6)] bg-gradient-to-tr from-neon-purple/20 via-neon-blue/15 to-neon-pink/15 md:bg-none"
        style={{
          willChange: "transform",
        }}
      >
        {/* Apple Vision Pro premium glossy lens glare reflection */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.01] to-white/[0.06] md:to-white/[0.08] pointer-events-none z-20" />
        
        {/* Soft elegant crescent reflection highlight near the top border */}
        <div className="absolute top-[2%] left-[8%] right-[8%] h-[28%] rounded-[100%] bg-gradient-to-b from-white/[0.08] md:from-white/[0.12] to-transparent blur-[1px] md:blur-[1.5px] pointer-events-none z-20" />

        {/* 3. Layered Dynamic Fluid Gradients (Morphing Core) - Rendered on Desktop Only for absolute top performance */}
        {/* Fluid Node A (Cyan/Blue) */}
        <div 
          className="hidden md:block absolute w-[65%] h-[65%] rounded-full bg-gradient-to-r from-cyan-400/35 to-blue-500/25 blur-[35px] md:blur-[50px] mix-blend-screen animate-fluid-1"
          style={{
            top: "-5%",
            left: "-5%",
            willChange: "transform",
          }}
        />

        {/* Fluid Node B (Purple/Indigo) */}
        <div 
          className="hidden md:block absolute w-[60%] h-[60%] rounded-full bg-gradient-to-r from-neon-purple/35 to-indigo-500/25 blur-[35px] md:blur-[50px] mix-blend-screen animate-fluid-2"
          style={{
            bottom: "-5%",
            right: "-5%",
            willChange: "transform",
          }}
        />

        {/* Fluid Node C (Magenta/Pink Spark) */}
        <div 
          className="hidden md:block absolute w-[50%] h-[50%] rounded-full bg-gradient-to-r from-neon-pink/35 to-purple-400/20 blur-[30px] md:blur-[45px] mix-blend-screen animate-fluid-3"
          style={{
            top: "25%",
            left: "25%",
            willChange: "transform",
          }}
        />

        {/* Inner shadow/ring for spatial depth definition */}
        <div className="absolute inset-0 rounded-full border border-white/[0.02] md:border-white/[0.03] pointer-events-none z-10" />
      </div>

      {/* Decorative Outer Cybernetic Coordinate Marks (Complementing Nothing OS & Cyberpunk motif) - Desktop Only */}
      <div className="hidden md:block absolute inset-[-10px] border border-white/[0.015] rounded-full pointer-events-none animate-ambient-spin-slow opacity-40">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-[6px] bg-white/20" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-[6px] bg-white/20" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[6px] h-[1px] bg-white/20" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[6px] h-[1px] bg-white/20" />
      </div>

    </div>
  );
}
