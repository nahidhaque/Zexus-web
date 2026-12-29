import { useState } from "react";
import { BookOpen, Newspaper, Code, Award, Layers, Search, ArrowUpRight, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ResourceItem {
  id: string;
  category: "tutorials" | "dev_logs" | "coding_guides" | "ui_ux";
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: string;
  accent: string;
}

export default function Learning() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "tutorials" | "dev_logs" | "coding_guides" | "ui_ux">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { label: "All Resources", value: "all", icon: BookOpen },
    { label: "Tutorials", value: "tutorials", icon: Code },
    { label: "Development Logs", value: "dev_logs", icon: Newspaper },
    { label: "Coding Guides", value: "coding_guides", icon: Code },
    { label: "UI/UX Articles", value: "ui_ux", icon: Layers },
  ];

  const resources: ResourceItem[] = [
    {
      id: "learn-1",
      category: "tutorials",
      title: "Building Fluid UI Spring Engines",
      excerpt: "A deep structural guide detailing the physical integration of dampening ratios, velocity equations, and friction arrays directly in React render cycles.",
      readTime: "8 min read",
      date: "Jul 12, 2026",
      author: "Nahid Haque",
      accent: "border-[#D90429]",
    },
    {
      id: "learn-2",
      category: "dev_logs",
      title: "Zexus OS v0.9.0 Architecture",
      excerpt: "Unpacking our state-of-the-art server-side lazy loading routines, viewport clipping structures, and WebGPU context bindings compiled for Zexus OS.",
      readTime: "12 min read",
      date: "Jun 28, 2026",
      author: "Zexus Labs",
      accent: "border-[#D90429]",
    },
    {
      id: "learn-3",
      category: "coding_guides",
      title: "High Performance WebGPU Renders",
      excerpt: "Introduction to writing native WGSL fragment shaders, handling GPU device handshakes, and rendering responsive geometric lattices on static canvasses.",
      readTime: "15 min read",
      date: "May 19, 2026",
      author: "Nahid Haque",
      accent: "border-[#0A0A0A]",
    },
    {
      id: "learn-4",
      category: "ui_ux",
      title: "Tactile Minimalism & Cognitive Load",
      excerpt: "Exploring the psychology of material glass-layers, sub-surface shadows, and structural borders, and why decorative clutter reduces user engagement rates.",
      readTime: "6 min read",
      date: "May 03, 2026",
      author: "Zexus Design Team",
      accent: "border-[#0A0A0A]",
    },
  ];

  const filteredResources = resources.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="learning" className="relative py-24 px-6 overflow-hidden z-20 border-t border-[#0A0A0A]/10 bg-white text-[#0A0A0A]">
      {/* Background glow effects */}
      <div className="absolute top-[40%] right-[-10%] w-[450px] h-[450px] rounded-full bg-[#D90429]/3 blur-[120px] pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-[1px] bg-[#0A0A0A]/10" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-black">
            // 07. ACADEMICS & RESEARCH
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0A0A0A] mt-4 uppercase font-sans">
            Learning Studio
          </h2>
          <p className="text-[#0A0A0A]/70 mt-4 font-light text-lg font-sans">
            Gain deep insights into our architectural methods, interactive graphics research, user experience logs, and front-end optimization benchmarks.
          </p>

          {/* Search bar & Filter Deck */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-12 w-full max-w-5xl mx-auto p-2 bg-[#0A0A0A]/5 border border-[#0A0A0A]/10 rounded-none">
            
            {/* Horizontal Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(cat.value as any)}
                    className={`px-4 py-2.5 rounded-none text-xs font-black tracking-widest uppercase flex items-center gap-2 transition-all duration-300 ${
                      selectedCategory === cat.value
                        ? "bg-[#0A0A0A] text-white shadow-[3px_3px_0px_rgba(217,4,41,1)]"
                        : "text-[#0A0A0A]/60 hover:text-[#0A0A0A] hover:bg-[#0A0A0A]/10"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Custom Search field */}
            <div className="relative w-full md:w-72 border-2 border-[#0A0A0A] bg-white rounded-none flex items-center px-3 py-1.5 focus-within:border-[#D90429] transition-all">
              <Search className="w-4 h-4 text-[#0A0A0A]/40 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search resources..."
                className="w-full bg-transparent pl-2.5 text-xs font-bold text-[#0A0A0A] placeholder:text-[#0A0A0A]/30 focus:outline-none"
              />
            </div>

          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredResources.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className={`p-8 rounded-none bg-white border-2 border-[#0A0A0A] hover:border-[#D90429] transition-all flex flex-col justify-between group shadow-[4px_4px_0px_rgba(10,10,10,1)] hover:shadow-[8px_8px_0px_rgba(217,4,41,1)] hover:translate-y-[-4px] hover:translate-x-[-4px]`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                    <span className="text-[10px] font-mono font-black text-[#D90429] tracking-widest uppercase bg-[#D90429]/5 border border-[#D90429]/15 px-2.5 py-1">
                      {item.category.replace("_", " ")}
                    </span>
                    <span className="text-[10px] font-mono text-[#0A0A0A]/40 font-bold uppercase">{item.date}</span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-black text-[#0A0A0A] group-hover:text-[#D90429] transition-colors uppercase tracking-tight leading-snug font-sans">
                    {item.title}
                  </h3>
                  
                  <p className="text-[#0A0A0A]/70 text-sm mt-4 font-light leading-relaxed font-sans">
                    {item.excerpt}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#0A0A0A]/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-none bg-[#0A0A0A] text-white font-black text-[9px] font-mono flex items-center justify-center uppercase">
                      NH
                    </div>
                    <span className="text-[10px] font-mono font-black text-[#0A0A0A]/60">{item.author}</span>
                  </div>

                  <span className="text-[10px] font-mono text-[#D90429] font-black uppercase flex items-center gap-1 hover:underline cursor-pointer tracking-wider">
                    {item.readTime}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredResources.length === 0 && (
            <div className="col-span-full py-16 text-center border-2 border-dashed border-[#0A0A0A]/15 rounded-none p-8">
              <BookOpen className="w-12 h-12 text-[#0A0A0A]/20 mx-auto mb-4" />
              <p className="text-[#0A0A0A]/50 font-mono text-sm uppercase">No resource payloads match your filter settings</p>
              <button
                onClick={() => { setSelectedCategory("all"); setSearchQuery(""); }}
                className="mt-4 px-5 py-2.5 bg-[#0A0A0A] text-white font-mono text-xs font-black uppercase"
              >
                Clear Search Parameters
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
