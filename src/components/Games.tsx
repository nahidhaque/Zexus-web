import { useState, useEffect } from "react";
import { Gamepad2, ShieldAlert, Cpu, Sparkles, Terminal, Swords, Compass, CircleDot } from "lucide-react";
import { motion } from "motion/react";

interface GameConcept {
  id: string;
  title: string;
  type: string;
  engine: string;
  progress: number;
  description: string;
}

export default function Games() {
  const [activeTab, setActiveTab] = useState<"visuals" | "logs">("visuals");
  const [logLines, setLogLines] = useState<string[]>([]);

  // Simulation of matrix coordinate scans
  useEffect(() => {
    const systems = ["PHYSICS_COLLIDER", "RASTER_INDEX", "MESH_MESH_VERTEX", "GPU_PIPELINE", "AUDIO_VOX_SYNTH"];
    const statusCodes = ["INITIALIZED_SUCCESS", "BUFFER_SYNC_ACTIVE", "OPTIMIZATION_TICK_PASS", "SHADERS_LOADED_OK"];

    const addLogLine = () => {
      const time = new Date().toLocaleTimeString();
      const system = systems[Math.floor(Math.random() * systems.length)];
      const code = statusCodes[Math.floor(Math.random() * statusCodes.length)];
      const value = (Math.random() * 100).toFixed(3);
      const line = `[${time}] ${system} // ${code} // LATENCY: ${value}ms`;
      setLogLines((prev) => [line, ...prev.slice(0, 15)]);
    };

    // Pre-populate
    for (let i = 0; i < 6; i++) {
      addLogLine();
    }

    const interval = setInterval(addLogLine, 1800);
    return () => clearInterval(interval);
  }, []);

  const gameConcepts: GameConcept[] = [
    {
      id: "concept-1",
      title: "CHRONO_BREAK",
      type: "Time-dilation 3D Speed Runner",
      engine: "WebGPU WebGL2 Custom Shaders",
      progress: 35,
      description: "An interactive high-speed runner where your browser draw cycle and scroll physics determine local time flow coordinates.",
    },
    {
      id: "concept-2",
      title: "NEO_RAIDERS",
      type: "Topological Grid Combat Arena",
      engine: "D3 Spatial Projection Engine",
      progress: 15,
      description: "A spatial multiplayer strategy combat game rendered entirely inside dynamic D3 data node connections.",
    },
    {
      id: "concept-3",
      title: "SPIDER_NET",
      type: "Organic Physics Rope-Swinger",
      engine: "Spring Physics Engine",
      progress: 55,
      description: "An arcade physics environment testing complex vector tension loops and real-time GPU particle-trail simulations.",
    },
  ];

  return (
    <section id="games" className="relative py-24 px-6 overflow-hidden z-20 border-t border-white/10 bg-[#0A0A0A] text-white">
      {/* Background visual graphics */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none select-none z-0"
        style={{
          backgroundImage: "radial-gradient(#FFFFFF 1.5px, transparent 1.5px)",
          backgroundSize: "16px 16px",
        }}
      />
      <div className="absolute top-[30%] left-[-10%] w-[450px] h-[450px] rounded-full bg-[#D90429]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-black">
            // 06. SECURE ENTERTAINMENT LAYER
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mt-4 uppercase font-sans">
            Interactive Games
          </h2>
          <span className="inline-flex items-center space-x-2 px-3 py-1 bg-[#D90429]/10 border border-[#D90429]/30 text-xs font-mono text-[#D90429] font-black uppercase mt-3 tracking-widest animate-pulse">
            <Gamepad2 className="w-4 h-4" />
            <span>UNDER ACTIVE DEVELOPMENT</span>
          </span>
          <p className="text-white/60 mt-6 font-light text-lg max-w-2xl mx-auto">
            We are designing highly responsive, hardware-accelerated web experiences that utilize advanced spring physics models and canvas topologies.
          </p>
        </div>

        {/* Big Dashboard Visualizer Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Left panel: Simulated wireframe game cabinet */}
          <div className="lg:col-span-7 rounded-none border-2 border-white/15 bg-black/40 p-8 flex flex-col justify-between shadow-[4px_4px_0px_rgba(255,255,255,0.05)] relative overflow-hidden group hover:border-[#D90429]/60 transition-all">
            {/* Decal corners */}
            <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-white/20" />
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-white/20" />
            
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <span className="text-xs font-mono font-black text-[#D90429] uppercase tracking-wider flex items-center gap-2">
                  <Swords className="w-4 h-4 text-[#D90429]" />
                  <span>Interactive Engine Sandbox</span>
                </span>
                <span className="text-[10px] font-mono text-white/40">SYSTEM // OFFLINE_COMPILE</span>
              </div>

              {/* Wireframe interactive viewport mockup */}
              <div className="h-64 border border-dashed border-white/15 bg-[#0A0A0A] flex flex-col items-center justify-center relative p-6 text-center overflow-hidden">
                {/* Simulated grid lines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(217,4,41,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(217,4,41,0.02)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
                
                {/* Scanning sweep line */}
                <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D90429]/40 to-transparent shadow-[0_0_8px_rgba(217,4,41,0.6)] animate-pulse" style={{ animationDuration: "2s" }} />

                <div className="relative z-10 space-y-4">
                  {/* Glowing spinner layout */}
                  <div className="w-16 h-16 rounded-none border-2 border-dashed border-[#D90429] flex items-center justify-center mx-auto relative">
                    <div className="absolute inset-0 border border-white/20 animate-spin" style={{ animationDuration: "14s" }} />
                    <Gamepad2 className="w-8 h-8 text-white filter drop-shadow-[0_0_8px_rgba(217,4,41,0.5)] animate-pulse" />
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-black tracking-widest uppercase">ZEXUS ARCHADE CABINET</h3>
                    <p className="text-xs font-mono text-white/50 mt-1 uppercase">GRID SCAN: AT 42.5% RESOLUTION // SYSTEM SECURE</p>
                  </div>
                  
                  <p className="text-xs text-white/60 max-w-sm mx-auto font-light leading-relaxed font-sans">
                    Currently baking physics bounding boxes, topological collision layers, and 3D mesh vectors. Complete open-source testing sandboxes launching soon.
                  </p>
                </div>
              </div>
            </div>

            {/* Dashboard Footer Tabs */}
            <div className="mt-8 flex gap-4 pt-4 border-t border-white/10 text-xs font-mono">
              <button
                onClick={() => setActiveTab("visuals")}
                className={`px-4 py-2 border font-bold uppercase ${
                  activeTab === "visuals" ? "bg-[#D90429] border-[#D90429]" : "border-white/10 hover:border-white/20"
                }`}
              >
                COMPILE_SPECS
              </button>
              <button
                onClick={() => setActiveTab("logs")}
                className={`px-4 py-2 border font-bold uppercase ${
                  activeTab === "logs" ? "bg-[#D90429] border-[#D90429]" : "border-white/10 hover:border-white/20"
                }`}
              >
                GPU_TELEMETRY_STREAM
              </button>
            </div>
          </div>

          {/* Right panel: Active project milestones and loading logs */}
          <div className="lg:col-span-5 rounded-none border-2 border-white/15 bg-[#050505] p-8 flex flex-col justify-between shadow-[4px_4px_0px_rgba(255,255,255,0.05)] relative overflow-hidden group hover:border-[#D90429]/60 transition-all">
            {activeTab === "visuals" ? (
              <div className="flex flex-col h-full justify-between">
                <div className="space-y-6">
                  <h4 className="text-xs font-mono font-black text-white/50 uppercase tracking-widest">
                    Project pipeline compilation
                  </h4>

                  <div className="space-y-4">
                    {gameConcepts.map((game) => (
                      <div key={game.id} className="p-4 border border-white/10 bg-black/40 hover:border-white/25 transition-all">
                        <div className="flex justify-between items-center mb-1.5 flex-wrap gap-2">
                          <span className="text-sm font-black font-mono text-[#D90429]">{game.title}</span>
                          <span className="text-[10px] font-mono text-white/50 font-bold">{game.progress}% BAKE_INDEX</span>
                        </div>
                        <p className="text-[11px] text-white/40 font-mono uppercase mb-2">ENG: {game.engine}</p>
                        <p className="text-xs text-white/70 font-light font-sans">{game.description}</p>
                        
                        {/* Dynamic mini bar */}
                        <div className="w-full h-1 bg-white/5 mt-3 rounded-none overflow-hidden">
                          <div className="h-full bg-[#D90429]" style={{ width: `${game.progress}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 text-[10px] font-mono text-white/40 flex items-center justify-between">
                  <span>TOTAL ENGINE STACK: v0.4.0</span>
                  <span>ACCELERATED RENDERING</span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col h-full justify-between">
                <div>
                  <h4 className="text-xs font-mono font-black text-[#D90429] uppercase tracking-widest mb-4">
                    REALTIME TELEMETRY LOGSTREAM
                  </h4>
                  {/* Log console container */}
                  <div className="font-mono text-[10px] space-y-1.5 h-[340px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10">
                    {logLines.map((line, idx) => (
                      <div key={idx} className="text-emerald-400 border-l border-[#D90429]/40 pl-2 leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                        <span className="text-white/40">{line.slice(0, 12)}</span>
                        {line.slice(12)}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 text-[10px] font-mono text-white/40 flex items-center justify-between">
                  <span>SSL HANDSHAKE: ACTIVE</span>
                  <span>FPS LOCK: 120NATIVE</span>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
