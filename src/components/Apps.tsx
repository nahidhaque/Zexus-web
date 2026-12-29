import { useState } from "react";
import { Cpu, Terminal, Sparkles, Download, ArrowUpRight, Play, CheckCircle2, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AppItem {
  id: string;
  name: string;
  icon: any;
  description: string;
  version: string;
  status: "STABLE" | "LIMITED BETA" | "COMING SOON" | "UNDER DEPLOYMENT";
  downloadable: boolean;
  fileSize: string;
}

export default function Apps() {
  const [downloadingApp, setDownloadingApp] = useState<AppItem | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);

  const apps: AppItem[] = [
    {
      id: "app-os",
      name: "ZEXUS OS Alpha",
      icon: Terminal,
      description: "A futuristic virtual sandbox OS environment providing responsive terminal tools, CPU threading logs, and spatial folder layers directly in-browser.",
      version: "v0.9.1-beta",
      status: "LIMITED BETA",
      downloadable: true,
      fileSize: "14.2 MB",
    },
    {
      id: "app-shader",
      name: "Nova Shader Editor",
      icon: Cpu,
      description: "High-performance WebGPU fragment shader compiler allowing developers to draft, test, and render complex real-time lighting shaders at up to 120 FPS.",
      version: "v1.4.0",
      status: "STABLE",
      downloadable: true,
      fileSize: "28.5 MB",
    },
    {
      id: "app-cosmos",
      name: "Cosmos Graph Projections",
      icon: Sparkles,
      description: "A specialized D3 topology compiler that maps massive dataset coordinates into navigable, multi-dimensional visual graphs.",
      version: "v2.0.0-alpha",
      status: "COMING SOON",
      downloadable: false,
      fileSize: "N/A",
    },
    {
      id: "app-chrono",
      name: "Chrono Vector Studio",
      icon: Play,
      description: "Surgical motion profiling suite designed to record, timeline, and debug vector-based animation micro-interactions and GPU draw steps.",
      version: "v1.0.0",
      status: "COMING SOON",
      downloadable: false,
      fileSize: "N/A",
    },
  ];

  const handleDownload = (app: AppItem) => {
    if (!app.downloadable || downloadingApp) return;

    setDownloadingApp(app);
    setDownloadProgress(0);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setDownloadingApp(null), 1200);
          return 100;
        }
        return prev + 8;
      });
    }, 100);
  };

  return (
    <section id="apps" className="relative py-24 px-6 overflow-hidden z-20 border-t border-[#0A0A0A]/10 bg-white text-[#0A0A0A]">
      {/* Background glow effects */}
      <div className="absolute top-[40%] right-[5%] w-[400px] h-[400px] rounded-full bg-[#D90429]/3 blur-[120px] pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-[1px] bg-[#0A0A0A]/10" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-black">
            // 05. NATIVE EXECUTABLES
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0A0A0A] mt-4 uppercase font-sans">
            Our Premium Apps
          </h2>
          <p className="text-[#0A0A0A]/70 mt-4 font-light text-lg font-sans">
            Explore and deploy our specialized sandbox tools designed for advanced visual developers and interactive layout engineers.
          </p>
        </div>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {apps.map((app, index) => {
            const Icon = app.icon;
            const isComingSoon = app.status === "COMING SOON";

            return (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 rounded-none bg-white border-2 border-[#0A0A0A] hover:border-[#D90429] transition-all flex flex-col justify-between group shadow-[4px_4px_0px_rgba(10,10,10,1)] hover:shadow-[8px_8px_0px_rgba(217,4,41,1)] hover:translate-y-[-4px] hover:translate-x-[-4px] relative overflow-hidden"
              >
                {/* Visual side highlights */}
                <div className="absolute top-0 left-0 bottom-0 w-1 bg-[#D90429] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  <div className="flex items-start justify-between mb-6">
                    {/* Glowing square icon container */}
                    <div className="w-14 h-14 bg-[#0A0A0A] border-2 border-[#0A0A0A] text-white flex items-center justify-center relative group-hover:bg-[#D90429] group-hover:border-[#D90429] transition-all shadow-[3px_3px_0px_rgba(217,4,41,0.5)]">
                      <Icon className="w-7 h-7 text-white" />
                    </div>

                    {/* Status Badge */}
                    <span
                      className={`text-[9px] font-mono font-bold tracking-widest px-2.5 py-1 rounded-none border ${
                        app.status === "STABLE"
                          ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600"
                          : app.status === "LIMITED BETA"
                          ? "bg-[#D90429]/10 border-[#D90429]/20 text-[#D90429]"
                          : "bg-neutral-100 border-neutral-200 text-neutral-400"
                      }`}
                    >
                      {app.status}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-[#0A0A0A] tracking-tight uppercase group-hover:text-[#D90429] transition-colors font-sans flex items-center gap-2">
                    {app.name}
                    {!isComingSoon && <ArrowUpRight className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />}
                  </h3>

                  <div className="flex items-center gap-4 text-xs font-mono text-[#0A0A0A]/50 mt-1 mb-4 font-bold uppercase">
                    <span>BUILD: {app.version}</span>
                    <span>•</span>
                    <span>SIZE: {app.fileSize}</span>
                  </div>

                  <p className="text-[#0A0A0A]/75 text-sm leading-relaxed font-light mb-8 font-sans">
                    {app.description}
                  </p>
                </div>

                {/* Download CTA Button */}
                <div className="pt-6 border-t border-[#0A0A0A]/10 mt-auto flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#0A0A0A]/40 font-bold uppercase">
                    SHA-256 COMPLIANT
                  </span>

                  <button
                    onClick={() => handleDownload(app)}
                    disabled={!app.downloadable || !!downloadingApp}
                    className={`px-6 py-3 rounded-none font-black tracking-widest text-xs uppercase flex items-center gap-2 transition-all ${
                      isComingSoon
                        ? "bg-neutral-100 text-neutral-400 border border-neutral-200 cursor-not-allowed"
                        : "bg-[#0A0A0A] hover:bg-[#D90429] text-white shadow-[3px_3px_0px_rgba(217,4,41,1)] active:translate-y-[1px]"
                    }`}
                  >
                    {isComingSoon ? (
                      <>COMING SOON</>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        DOWNLOAD SDK
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* DOWNLOAD PROGRESS DIALOG OVERLAY */}
      <AnimatePresence>
        {downloadingApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0A0A]/95 backdrop-blur-md text-white">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-[#0A0A0A] border-2 border-white/20 p-8 rounded-none shadow-2xl text-center relative"
            >
              {/* Halftone BG effect */}
              <div
                className="absolute inset-0 opacity-[0.02] pointer-events-none select-none"
                style={{
                  backgroundImage: "radial-gradient(#FFFFFF 1.5px, transparent 1.5px)",
                  backgroundSize: "12px 12px",
                }}
              />

              <div className="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-6 relative">
                <Download className="w-7 h-7 text-[#D90429] animate-bounce" />
                <div className="absolute inset-0 border border-dashed border-[#D90429]/40 animate-spin" style={{ animationDuration: "10s" }} />
              </div>

              <h3 className="text-xl font-black text-white uppercase tracking-tight font-sans">
                Initiating Download Package
              </h3>
              <p className="text-xs font-mono text-[#D90429] font-black mt-1 mb-6">
                TARGET_OBJECT: {downloadingApp.name.toUpperCase()}
              </p>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono text-white/50">
                  <span>RESOLVING STREAM HASHES...</span>
                  <span>{downloadProgress}%</span>
                </div>
                {/* Custom bar */}
                <div className="w-full h-2 bg-neutral-900 border border-white/10 p-0.5 rounded-none overflow-hidden">
                  <div
                    className="h-full bg-[#D90429] shadow-[0_0_8px_rgba(217,4,41,0.6)] transition-all duration-100"
                    style={{ width: `${downloadProgress}%` }}
                  />
                </div>
              </div>

              <div className="mt-8 flex items-center justify-center gap-2 text-[10px] font-mono text-white/40 border-t border-white/5 pt-4">
                {downloadProgress < 100 ? (
                  <>
                    <ShieldAlert className="w-4 h-4 text-[#D90429] animate-pulse" />
                    <span>SECURE DIRECT SSL PIPELINE OPENED</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">STREAMS CONVERTED & COMPILED SUCCESSFULLY!</span>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
