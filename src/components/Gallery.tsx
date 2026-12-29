import { useState } from "react";
import { Eye, X, ImageIcon, Compass, Sliders, Play } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface GalleryItem {
  id: string;
  title: string;
  category: "interfaces" | "renders" | "topology";
  aspect: string;
  bgGradient: string;
  description: string;
  tech: string;
}

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<"all" | "interfaces" | "renders" | "topology">("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const items: GalleryItem[] = [
    {
      id: "gal-1",
      title: "Tactile Glass Console Interface",
      category: "interfaces",
      aspect: "md:col-span-2 md:row-span-1",
      bgGradient: "from-[#0A0A0A] via-[#0A0A0A]/95 to-[#D90429]/40",
      description: "A customized dashboard overlay containing high-contrast vector widgets, real-time telemetry metrics, and sub-surface blur profiles.",
      tech: "React 19 / Tailwind CSS",
    },
    {
      id: "gal-2",
      title: "Chrono Flow Frame Renderer",
      category: "renders",
      aspect: "md:col-span-1 md:row-span-1",
      bgGradient: "from-[#0A0A0A] via-[#0A0A0A]/95 to-[#D90429]/40",
      description: "A 3D simulation tracking sub-frame particle drift paths and physical momentum playback models.",
      tech: "WebGPU Core Engine",
    },
    {
      id: "gal-3",
      title: "Vertex Topology Matrix",
      category: "topology",
      aspect: "md:col-span-1 md:row-span-2",
      bgGradient: "from-[#0A0A0A] via-[#0A0A0A]/95 to-[#D90429]/40",
      description: "Procedural vector network map connecting database clusters into an elegant, navigable visual network.",
      tech: "D3 Spatial Projection",
    },
    {
      id: "gal-4",
      title: "Bespoke Mobile Interface Mesh",
      category: "interfaces",
      aspect: "md:col-span-1 md:row-span-1",
      bgGradient: "from-[#0A0A0A] via-[#0A0A0A]/95 to-[#D90429]/40",
      description: "Mobile viewport concepts centered entirely around custom typographic grid systems and large tap targets.",
      tech: "Fluid Layout Engine",
    },
    {
      id: "gal-5",
      title: "Cinematic Atmosphere Render",
      category: "renders",
      aspect: "md:col-span-2 md:row-span-1",
      bgGradient: "from-[#0A0A0A] via-[#0A0A0A]/95 to-[#D90429]/40",
      description: "An atmospheric ambient lighting sphere system mapping organic glow points against dark UI backgrounds.",
      tech: "Hardware Accelerated Light Field",
    },
  ];

  const filteredItems = activeFilter === "all" 
    ? items 
    : items.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="relative py-24 px-6 overflow-hidden z-20 border-t border-[#0A0A0A]/10 bg-white text-[#0A0A0A]">
      {/* Background ambient lighting */}
      <div className="absolute top-[30%] left-[10%] w-[450px] h-[450px] rounded-full bg-[#D90429]/3 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-black">
            // 06. DESIGN ARCHIVES
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0A0A0A] mt-4 uppercase font-sans">
            Creative Gallery
          </h2>
          <p className="text-[#0A0A0A]/70 mt-4 font-light text-lg font-sans">
            Explore static and interactive snapshots of our bespoke interface systems, physical simulation frames, and vector topology mesh grids.
          </p>

          {/* Filter Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-10 p-1.5 rounded-none bg-[#0A0A0A]/5 border border-[#0A0A0A]/10 w-fit mx-auto">
            {[
              { label: "All Items", value: "all" },
              { label: "Interfaces", value: "interfaces" },
              { label: "Renders", value: "renders" },
              { label: "Topology", value: "topology" },
            ].map((btn) => (
              <button
                key={btn.value}
                onClick={() => setActiveFilter(btn.value as any)}
                className={`px-5 py-2.5 rounded-none text-xs font-black tracking-widest uppercase transition-all duration-300 ${
                  activeFilter === btn.value
                    ? "bg-[#0A0A0A] text-white shadow-[3px_3px_0px_rgba(217,4,41,1)]"
                    : "text-[#0A0A0A]/60 hover:text-[#0A0A0A] hover:bg-[#0A0A0A]/10"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Masonry Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                onClick={() => setSelectedItem(item)}
                className={`rounded-none border-2 border-[#0A0A0A] overflow-hidden relative group cursor-pointer ${item.aspect} flex flex-col justify-between p-8 bg-gradient-to-tr ${item.bgGradient} transition-all shadow-[4px_4px_0px_rgba(10,10,10,1)] hover:shadow-[8px_8px_0px_rgba(217,4,41,1)] hover:translate-y-[-4px] hover:translate-x-[-4px]`}
              >
                {/* Micro tech grid line background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:1rem_1rem] pointer-events-none" />
                
                {/* Animated soft vector background orb */}
                <div className="absolute w-32 h-32 rounded-full bg-white/5 blur-2xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group-hover:scale-125 transition-transform duration-700 pointer-events-none" />

                <div className="flex items-center justify-between z-10">
                  <span className="text-[10px] font-mono tracking-widest text-white/50 uppercase font-black">
                    {item.category}
                  </span>
                  <div className="w-8 h-8 rounded-none bg-black/40 border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Eye className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div className="space-y-2 z-10 text-white">
                  <h3 className="text-xl md:text-2xl font-black text-white group-hover:text-[#D90429] transition-colors tracking-tight font-sans uppercase">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono font-bold tracking-wider px-2 py-0.5 bg-white/10 border border-white/15 text-white/80 uppercase">
                      {item.tech}
                    </span>
                  </div>
                </div>

                {/* Corner details */}
                <div className="absolute bottom-4 right-4 w-2 h-2 border-r border-b border-white/30" />
                <div className="absolute top-4 left-4 w-2 h-2 border-l border-t border-white/30" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0A0A]/90 backdrop-blur-md text-white">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-3xl rounded-none bg-[#0A0A0A] border-2 border-white/20 p-8 md:p-10 relative overflow-hidden flex flex-col justify-between shadow-2xl"
            >
              {/* Mesh background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none" />

              <div className="flex justify-between items-start mb-6 relative z-10">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#D90429] uppercase font-black">
                    SYSTEM EXPANSION CARD // {selectedItem.category}
                  </span>
                  <h3 className="text-3xl font-black text-white tracking-tight mt-1 font-sans uppercase">{selectedItem.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-2 bg-white/5 border border-white/10 hover:border-[#D90429] hover:bg-[#D90429]/10 transition-all text-white/70 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Large gradient preview block with details overlay */}
              <div className={`h-64 rounded-none bg-gradient-to-tr ${selectedItem.bgGradient} border border-white/10 flex items-center justify-center relative overflow-hidden mb-6`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />
                <div className="w-20 h-20 bg-black/40 border border-white/10 flex items-center justify-center shadow-2xl relative">
                  <div className="absolute inset-0 border border-dashed border-white/20 animate-spin" style={{ animationDuration: "12s" }} />
                  <ImageIcon className="w-8 h-8 text-white filter drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]" />
                </div>
              </div>

              <div className="space-y-4 relative z-10">
                <p className="text-white/70 text-sm md:text-base font-light leading-relaxed font-sans">
                  {selectedItem.description}
                </p>
                <div className="flex flex-wrap gap-4 items-center justify-between text-xs font-mono text-white/40 pt-4 border-t border-white/5 uppercase">
                  <span>TECHNOLOGY COMPILER: <span className="text-white font-bold">{selectedItem.tech}</span></span>
                  <span>STATE: VERIFIED OK</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
