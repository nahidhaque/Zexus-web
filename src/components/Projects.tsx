import { useState, useEffect } from "react";
import { Layers, Compass, Play, Star, Calendar, X, Sparkles, Cpu, Zap, Activity } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type ProjectCategory = "all" | "active" | "experimental" | "concepts";

interface ProjectSpec {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  stats: { metricA: string; metricB: string; cycle: string };
  tech: string[];
  accent: string;
  glowColor: string;
  bannerBg: string;
  iconColor: string;
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectSpec | null>(null);

  // Chronos temporal simulation
  const [isRewinding, setIsRewinding] = useState(false);
  const [rewindSeconds, setRewindSeconds] = useState(3.00);
  const [rewindCoordinates, setRewindCoordinates] = useState<{x: number, y: number, z: number}[]>([]);

  // Aero layout optimization
  const [threadRate, setThreadRate] = useState(75);
  const [gridPadding, setGridPadding] = useState(50);
  const [neuralWeight, setNeuralWeight] = useState(60);

  // Cosmos coordinate scanner
  const [selectedSector, setSelectedSector] = useState("Core Cluster");
  const [probeStatus, setProbeStatus] = useState<"idle" | "scanning" | "completed">("idle");
  const [probeProgress, setProbeProgress] = useState(0);

  // Chronos rewind simulation effect
  useEffect(() => {
    let interval: any;
    if (isRewinding) {
      interval = setInterval(() => {
        setRewindSeconds((prev) => {
          if (prev <= 0.05) {
            setIsRewinding(false);
            return 3.00;
          }
          return parseFloat((prev - 0.08).toFixed(2));
        });
        setRewindCoordinates(prev => prev.slice(0, -1));
      }, 80);
    } else {
      const initialCoords = Array.from({ length: 25 }, (_, i) => ({
        x: Math.floor(Math.random() * 500) + 100,
        y: Math.floor(Math.random() * 500) + 100,
        z: Math.floor(Math.random() * 90) + 10,
      }));
      setRewindCoordinates(initialCoords);
    }
    return () => clearInterval(interval);
  }, [isRewinding]);

  // Cosmos sector probe effect
  useEffect(() => {
    let interval: any;
    if (probeStatus === "scanning") {
      setProbeProgress(0);
      interval = setInterval(() => {
        setProbeProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setProbeStatus("completed");
            return 100;
          }
          return prev + 5;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [probeStatus]);

  const categories: { label: string; value: ProjectCategory }[] = [
    { label: "All Works", value: "all" },
    { label: "Active Deployments", value: "active" },
    { label: "Experimental", value: "experimental" },
    { label: "Design Concepts", value: "concepts" },
  ];

  const projects: ProjectSpec[] = [
    {
      id: "chronos-temporal",
      title: "CHRONOS: TEMPORAL FLOW",
      category: "active",
      tagline: "Sub-Frame Motion Vector Buffer",
      description: "A hardware-accelerated render pipeline that tracks visual motion vectors, allowing high-performance interfaces to rewind micro-interactions and eliminate frame latency on complex layouts.",
      stats: { metricA: "4.8ms Average Latency", metricB: "120 FPS Native Target", cycle: "v2.4 STABLE" },
      tech: ["WEBGPU", "TEMPORAL RASTERIZER", "FLUID MOTION"],
      accent: "from-[#0A0A0A] to-[#D90429]",
      glowColor: "rgba(217, 4, 41, 0.4)",
      bannerBg: "bg-gradient-to-tr from-[#0A0A0A] via-[#0A0A0A]/90 to-[#0A0A0A]/40",
      iconColor: "text-[#D90429]",
    },
    {
      id: "aero-neural",
      title: "AERO: NEURAL ENGINE",
      category: "experimental",
      tagline: "Machine-Guided Fluid Layout Processor",
      description: "An AI-enhanced CSS parsing sub-system. It automatically optimizes thread rates, fluid spacings, and viewport boundaries on-the-fly to sustain flawless 60 FPS transitions across all hardware.",
      stats: { metricA: "60+ FPS Sustained", metricB: "99.8% Optimization Ratio", cycle: "v1.0 BETA" },
      tech: ["NEURAL DESCRIPTOR", "THREAD ALLOCATOR", "EDGE RUNTIME"],
      accent: "from-[#D90429] to-[#0A0A0A]",
      glowColor: "rgba(217, 4, 41, 0.4)",
      bannerBg: "bg-gradient-to-tr from-[#0A0A0A] via-[#0A0A0A]/90 to-[#0A0A0A]/40",
      iconColor: "text-[#D90429]",
    },
    {
      id: "cosmos-scanner",
      title: "COSMOS: COORDINATE FIELD",
      category: "concepts",
      tagline: "3D Procedural Topology Visualizer",
      description: "A mapping concept that renders multi-dimensional spatial layouts into responsive coordinate hubs. Used to visualize massive database schemas and cluster connections cleanly in browser canvases.",
      stats: { metricA: "Spatial Projections", metricB: "D3 Core Projection Engine", cycle: "RELEASE PROTOTYPE" },
      tech: ["D3 ENGINE", "COORDINATE GRAPH", "THREE.JS MESH"],
      accent: "from-[#0A0A0A] to-[#D90429]",
      glowColor: "rgba(217, 4, 41, 0.4)",
      bannerBg: "bg-gradient-to-tr from-[#0A0A0A] via-[#0A0A0A]/90 to-[#0A0A0A]/40",
      iconColor: "text-[#D90429]",
    },
  ];

  const filteredProjects = selectedCategory === "all"
    ? projects
    : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="relative py-24 px-6 overflow-hidden z-20 border-t border-[#0A0A0A]/10 bg-[#FFFFFF] text-[#0A0A0A]">
      <div className="absolute top-[30%] right-[10%] w-[450px] h-[450px] rounded-full bg-[#D90429]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-black">
            // 04. CREATIVE CASE STUDIES
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0A0A0A] mt-4 uppercase font-sans">
            Featured Projects
          </h2>
          <p className="text-[#0A0A0A]/70 mt-4 font-light text-lg font-sans">
            A look inside our state-of-the-art software releases. Open any panel below to launch a live sandbox compilation.
          </p>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-10 p-1.5 rounded-none bg-[#0A0A0A]/5 border border-[#0A0A0A]/10 w-fit mx-auto">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-5 py-2.5 rounded-none text-xs font-black tracking-widest uppercase transition-all duration-300 ${
                  selectedCategory === cat.value
                    ? "bg-[#0A0A0A] text-white shadow-[3px_3px_0px_rgba(217,4,41,1)]"
                    : "text-[#0A0A0A]/60 hover:text-[#0A0A0A] hover:bg-[#0A0A0A]/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects List Container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                id={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="rounded-none border-2 border-[#0A0A0A] bg-white overflow-hidden group hover:border-[#D90429] transition-all flex flex-col justify-between shadow-[4px_4px_0px_rgba(10,10,10,1)] hover:shadow-[8px_8px_0px_rgba(217,4,41,1)] hover:translate-y-[-4px] hover:translate-x-[-4px]"
              >
                {/* Visual mockup card head */}
                <div className={`relative h-56 ${project.bannerBg} flex items-center justify-center overflow-hidden border-b-2 border-[#0A0A0A]`}>
                  {/* Subtle decorative mesh background lines */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:1rem_1rem] pointer-events-none" />
                  
                  {/* Crimson radial glow spot */}
                  <div className="absolute w-44 h-44 rounded-full blur-[40px] opacity-40 group-hover:scale-125 transition-transform duration-700 bg-[#D90429]/40" />

                  {/* Geometric HUD style card frame */}
                  <div className="relative border-2 border-white/20 rounded-none w-40 h-40 flex flex-col items-center justify-center bg-[#0A0A0A] shadow-2xl group-hover:rotate-3 transition-transform duration-500">
                    <div className="absolute inset-x-2 top-2 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                    <Cpu className={`w-12 h-12 text-[#D90429] filter drop-shadow-[0_0_10px_rgba(217,4,41,0.6)] group-hover:scale-110 transition-transform`} />
                    <span className="text-[9px] font-mono text-white/50 mt-3 tracking-widest uppercase font-bold">
                      SYSTEM MODULE
                    </span>
                    <span className="text-[8px] font-mono text-white/40 mt-1 uppercase font-bold">
                      SECURE_SHARD: COMPLIANT
                    </span>
                    
                    {/* Top corner decals */}
                    <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-white/40" />
                    <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-white/40" />
                  </div>

                  <div className="absolute top-4 right-4 capitalize">
                    <span className="text-[10px] font-mono font-black px-3 py-1 rounded-none border-2 bg-white border-[#0A0A0A] text-[#0A0A0A] uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Card Content body */}
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Project tech tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tag) => (
                        <span key={tag} className="text-[9px] font-mono tracking-wider px-2 py-0.5 bg-[#0A0A0A]/5 border border-[#0A0A0A]/10 text-[#0A0A0A]/70 uppercase font-bold">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-2xl font-black text-[#0A0A0A] group-hover:text-[#D90429] transition-colors tracking-tight font-sans uppercase">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-[#D90429] font-black uppercase mt-1">
                      {project.tagline}
                    </p>
                    
                    <p className="text-[#0A0A0A]/70 text-sm mt-4 font-light leading-relaxed font-sans">
                      {project.description}
                    </p>
                  </div>

                  {/* Core specifications */}
                  <div className="mt-8 pt-6 border-t-2 border-[#0A0A0A]/10 space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#0A0A0A]/50 font-bold">System Benchmark</span>
                      <span className="text-[#0A0A0A] font-black">{project.stats.metricA}</span>
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#0A0A0A]/50 font-bold">Quality Index</span>
                      <span className="text-[#0A0A0A] font-black">{project.stats.metricB}</span>
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#0A0A0A]/50 font-bold">Life Cycle</span>
                      <span className="text-white font-black uppercase bg-[#0A0A0A] border border-[#0A0A0A] px-2 py-0.5 text-[10px]">
                        {project.stats.cycle}
                      </span>
                    </div>
                  </div>

                  {/* Interactive Trigger CTA */}
                  <div className="mt-8">
                    <button
                      onClick={() => {
                        setSelectedProject(project);
                        setIsRewinding(false);
                        setRewindSeconds(3.00);
                        setProbeStatus("idle");
                        setProbeProgress(0);
                      }}
                      className="w-full py-3 bg-[#0A0A0A] hover:bg-[#D90429] text-white font-black tracking-[0.2em] text-[10px] uppercase flex items-center justify-center space-x-2 transition-all duration-300 shadow-[3px_3px_0px_rgba(217,4,41,1)] active:translate-y-[1px]"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>LAUNCH INTERACTIVE PREVIEW</span>
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* INTERACTIVE HUD SPECTRAL PREVIEW MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0A0A]/90 backdrop-blur-md">
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="w-full max-w-4xl bg-[#0A0A0A] border-2 border-white/20 overflow-hidden shadow-2xl relative text-white"
            >
              {/* Decorative Grid overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />

              {/* Header */}
              <div className="relative p-6 md:p-8 border-b-2 border-white/10 flex items-center justify-between">
                <div>
                  <div className="inline-flex items-center space-x-2 px-2.5 py-1 bg-white/5 border border-white/15 text-[10px] font-mono text-[#D90429] uppercase font-black tracking-widest mb-2">
                    <Activity className="w-3.5 h-3.5" />
                    <span>ZEXUS INTEGRATED PREVIEW CONSOLE</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight uppercase font-sans">{selectedProject.title}</h3>
                  <p className="text-xs font-mono text-white/50 uppercase mt-0.5 font-bold">{selectedProject.tagline}</p>
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 bg-white/5 border border-white/10 hover:border-[#D90429] hover:bg-[#D90429]/10 transition-all text-white/70 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content body split */}
              <div className="grid grid-cols-1 md:grid-cols-12">
                
                {/* Left side: Specs and descriptions */}
                <div className="md:col-span-5 p-6 md:p-8 border-b md:border-b-0 md:border-r border-white/10 space-y-6">
                  <div>
                    <h4 className="text-xs font-mono font-black text-[#D90429] uppercase tracking-widest">Core Execution parameters</h4>
                    <p className="text-white/70 text-sm mt-2 font-light leading-relaxed font-sans">{selectedProject.description}</p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs font-mono font-black text-white/50 uppercase tracking-widest">Library Compilation</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((tag) => (
                        <span key={tag} className="text-[10px] font-mono tracking-wider px-2.5 py-1 bg-white/5 border border-white/10 text-white/80 font-bold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10 space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-white/40 font-bold">Benchmark A</span>
                      <span className="text-white font-black">{selectedProject.stats.metricA}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-white/40 font-bold">Benchmark B</span>
                      <span className="text-white font-black">{selectedProject.stats.metricB}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-white/40 font-bold">Revision State</span>
                      <span className="text-[#D90429] font-black uppercase">{selectedProject.stats.cycle}</span>
                    </div>
                  </div>
                </div>

                {/* Right side: Interactive Sandbox Simulator Console */}
                <div className="md:col-span-7 p-6 md:p-8 bg-black/40 flex flex-col justify-between">
                  
                  {/* SIMULATOR INTERACTIVE DECK */}
                  <div className="flex-1 flex flex-col justify-center">
                    
                    {/* Project 1: Chronos Temporal simulation */}
                    {selectedProject.id === "chronos-temporal" && (
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-mono font-black text-white uppercase tracking-wider flex items-center gap-2">
                            <Compass className="w-4 h-4 text-[#D90429] animate-spin" style={{ animationDuration: '6s' }} />
                            <span>Temporal Buffer Playback</span>
                          </h4>
                          <span className="text-[10px] font-mono text-white/40 font-bold">FLOW_STATE_ACTIVE</span>
                        </div>

                        {/* Interactive Scope Box */}
                        <div className="p-5 bg-[#0A0A0A] border border-white/10 relative overflow-hidden flex flex-col justify-between h-48">
                          {/* Simulated path matrix lines */}
                          <div className="absolute inset-0 opacity-10 pointer-events-none">
                            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                              <path d="M10,90 Q30,10 50,50 T90,10" fill="none" stroke="#D90429" strokeWidth="2" />
                            </svg>
                          </div>

                          <div className="flex items-start justify-between z-10">
                            <div>
                              <p className="text-[10px] font-mono text-white/40 uppercase font-bold">Buffer Playback Counter</p>
                              <p className="text-4xl font-black text-white font-mono tracking-tighter mt-1">
                                -{rewindSeconds.toFixed(2)}s
                              </p>
                            </div>

                            <span className={`px-2 py-0.5 rounded-none text-[8px] font-mono font-black border ${
                              isRewinding ? "bg-[#D90429]/10 border-[#D90429]/30 text-[#D90429] animate-pulse" : "bg-neutral-800 border-neutral-700 text-neutral-500"
                            }`}>
                              {isRewinding ? "COMPILING_FLOW" : "BUFFER_STABLE"}
                            </span>
                          </div>

                          {/* Coordinates log streams */}
                          <div className="h-16 overflow-hidden font-mono text-[9px] text-white/40 space-y-1 z-10 border-t border-white/5 pt-2">
                            <div className="text-[#D90429] font-black">FLOW VECTOR LOGS:</div>
                            {rewindCoordinates.slice(0, 3).map((coord, idx) => (
                              <div key={idx} className="truncate">
                                [T-{idx * 0.12}s] VECTOR_X: {coord.x} | VECTOR_Y: {coord.y} | DEPTH_Z: {coord.z} // MATCH_PASS
                              </div>
                            ))}
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            if (!isRewinding) {
                              setIsRewinding(true);
                              setRewindSeconds(3.00);
                            }
                          }}
                          disabled={isRewinding}
                          className="w-full py-3.5 bg-[#D90429] hover:bg-[#D90429]/90 text-white font-black tracking-widest text-xs uppercase flex items-center justify-center space-x-2 transition-all active:scale-[0.98]"
                        >
                          <Zap className="w-4 h-4 fill-current text-white animate-bounce" />
                          <span>{isRewinding ? "REPLAYING VECTOR STACK..." : "TRIGGER FLOW REWIND PLAYBACK"}</span>
                        </button>
                      </div>
                    )}

                    {/* Project 2: Aero Neural Optimizer */}
                    {selectedProject.id === "aero-neural" && (
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-mono font-black text-white uppercase tracking-wider flex items-center gap-2">
                            <Layers className="w-4 h-4 text-[#D90429]" />
                            <span>Spatial Layout Thread Optimizer</span>
                          </h4>
                          <span className="text-[10px] font-mono text-white/40 font-bold">AI_CORE_READY</span>
                        </div>

                        {/* Interactive Sliders */}
                        <div className="space-y-4 p-5 bg-[#0A0A0A] border border-white/10">
                          <div>
                            <div className="flex justify-between text-xs font-mono mb-1.5">
                              <span className="text-white/50 font-bold">Layout Thread Speed</span>
                              <span className="text-[#D90429] font-black">{threadRate}%</span>
                            </div>
                            <input
                              type="range"
                              min="10"
                              max="100"
                              value={threadRate}
                              onChange={(e) => setThreadRate(parseInt(e.target.value))}
                              className="w-full accent-[#D90429] bg-neutral-800 rounded-lg appearance-none h-1.5 cursor-pointer"
                            />
                          </div>

                          <div>
                            <div className="flex justify-between text-xs font-mono mb-1.5">
                              <span className="text-white/50 font-bold">Responsive Grid Friction</span>
                              <span className="text-white font-black">{gridPadding}%</span>
                            </div>
                            <input
                              type="range"
                              min="10"
                              max="100"
                              value={gridPadding}
                              onChange={(e) => setGridPadding(parseInt(e.target.value))}
                              className="w-full accent-white bg-neutral-800 rounded-lg appearance-none h-1.5 cursor-pointer"
                            />
                          </div>

                          <div>
                            <div className="flex justify-between text-xs font-mono mb-1.5">
                              <span className="text-white/50 font-bold">Neural Weight Allocation</span>
                              <span className="text-[#D90429] font-black">{neuralWeight}%</span>
                            </div>
                            <input
                              type="range"
                              min="10"
                              max="100"
                              value={neuralWeight}
                              onChange={(e) => setNeuralWeight(parseInt(e.target.value))}
                              className="w-full accent-[#D90429] bg-neutral-800 rounded-lg appearance-none h-1.5 cursor-pointer"
                            />
                          </div>
                        </div>

                        {/* Tuned Results Outputs */}
                        <div className="grid grid-cols-3 gap-3 p-4 bg-white/5 border border-white/10 text-center">
                          <div>
                            <span className="text-[9px] font-mono text-white/40 block uppercase font-bold">Estimated Engine FPS</span>
                            <span className="text-lg font-black text-white font-mono mt-1 block">
                              {Math.floor(60 + threadRate * 0.4 + neuralWeight * 0.2)} FPS
                            </span>
                          </div>
                          <div>
                            <span className="text-[9px] font-mono text-white/40 block uppercase font-bold">Optimization Latency</span>
                            <span className="text-lg font-black text-[#D90429] font-mono mt-1 block">
                              {(1.2 - (threadRate / 100) * 0.5).toFixed(2)} ms
                            </span>
                          </div>
                          <div>
                            <span className="text-[9px] font-mono text-white/40 block uppercase font-bold">Consistency Ratio</span>
                            <span className="text-lg font-black text-white font-mono mt-1 block">
                              {(95 + (gridPadding / 25)).toFixed(1)}%
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Project 3: Cosmos Coordinates scanner */}
                    {selectedProject.id === "cosmos-scanner" && (
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-mono font-black text-white uppercase tracking-wider flex items-center gap-2">
                            <Compass className="w-4 h-4 text-[#D90429]" />
                            <span>Spatial Node Network Scanner</span>
                          </h4>
                          <span className="text-[10px] font-mono text-white/40 font-bold">COSMOS_GPS</span>
                        </div>

                        {/* Interactive Coordinates */}
                        <div className="grid grid-cols-3 gap-2">
                          {["Core Cluster", "Nebula Hub", "Vertex Mesh"].map((sector) => (
                            <button
                              key={sector}
                              onClick={() => {
                                setSelectedSector(sector);
                                setProbeStatus("idle");
                                setProbeProgress(0);
                              }}
                              className={`p-3 border text-xs font-mono font-black uppercase transition-all ${
                                selectedSector === sector
                                  ? "bg-[#D90429] border-[#D90429] text-white shadow-lg"
                                  : "bg-black/40 border-white/10 text-white/60 hover:text-white"
                              }`}
                            >
                              {sector}
                            </button>
                          ))}
                        </div>

                        {/* Probe console visual frame */}
                        <div className="p-5 bg-[#0A0A0A] border border-white/10 flex flex-col justify-between h-40">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="text-[10px] font-mono text-white/40 uppercase font-bold">Target Coordination Field</p>
                              <p className="text-base font-black text-white font-mono mt-1 uppercase">
                                {selectedSector}
                              </p>
                            </div>
                            <span className={`px-2 py-0.5 rounded-none text-[8px] font-mono font-black border ${
                              probeStatus === "scanning" ? "bg-[#D90429]/10 border-[#D90429]/30 text-[#D90429] animate-pulse" :
                              probeStatus === "completed" ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" :
                              "bg-neutral-800 border-neutral-700 text-neutral-500"
                            }`}>
                              {probeStatus.toUpperCase()}
                            </span>
                          </div>

                          {/* Progress bar */}
                          {probeStatus === "scanning" ? (
                            <div className="space-y-2">
                              <div className="flex justify-between text-[9px] font-mono text-white/40">
                                <span>ORBITAL_TRANSMIT_SYNC</span>
                                <span>{probeProgress}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-neutral-800 rounded-none overflow-hidden">
                                <div className="h-full bg-[#D90429] transition-all duration-100" style={{ width: `${probeProgress}%` }} />
                              </div>
                            </div>
                          ) : probeStatus === "completed" ? (
                            <div className="text-xs font-mono text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 p-3 rounded-none flex items-center justify-between">
                              <span>SECTOR MAPPED SUCCESFULLY. SIGNATURE VERIFIED.</span>
                              <span className="font-bold underline text-[10px]">#X-8420</span>
                            </div>
                          ) : (
                            <p className="text-xs font-mono text-white/40 italic">
                              Topology visualizer online. Trigger coordinates tracking to stream structural vector points.
                            </p>
                          )}
                        </div>

                        <button
                          onClick={() => setProbeStatus("scanning")}
                          disabled={probeStatus === "scanning"}
                          className="w-full py-3.5 bg-[#D90429] text-white hover:bg-[#D90429]/90 transition-all duration-300 font-black tracking-widest text-xs uppercase flex items-center justify-center space-x-2"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>{probeStatus === "scanning" ? "MAPPING PROXIMITY..." : "LAUNCH VECTOR POINT TRACER"}</span>
                        </button>
                      </div>
                    )}

                  </div>

                </div>

              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
