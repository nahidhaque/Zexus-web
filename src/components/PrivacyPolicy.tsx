import { ShieldCheck, Eye, Terminal, FileText, HelpCircle, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export default function PrivacyPolicy() {
  const policyPoints = [
    {
      title: "Data Stream Telemetry",
      desc: "Zexus Creative Studio collects standard browser metrics, draw call latencies, and device frame rates exclusively to optimize local WebGPU shader executions and responsive layout threading speeds. No identifying packet details or raw files are cached on external database clusters.",
    },
    {
      title: "Local State Cache",
      desc: "Any file uploads, code submissions, ratings, or customization choices made during your active session are stored strictly within client-side state engines (such as your browser's LocalStorage structure). We do not transmit or monetize your design parameters with third-party networks.",
    },
    {
      title: "Network Security Protocols",
      desc: "Our interactive communication gateways utilize absolute SSL transmission handshakes and SHA-256 validation criteria. This guarantees that any messages, ratings, or project requests you direct to Zexus Studio are fully encrypted and immune to outside interceptions.",
    },
    {
      title: "Third-Party Connectors",
      desc: "When integrating with developer channels, social coordinates (e.g. Instagram, Github, LinkedIn), or authorization platforms, Zexus Studio acts solely as a secure routing bridge. We do not aggregate contact histories, usernames, or access credentials.",
    },
  ];

  return (
    <section id="privacy" className="relative py-24 px-6 overflow-hidden z-20 border-t border-white/10 bg-[#0A0A0A] text-white">
      {/* Background aesthetics */}
      <div className="absolute top-[30%] left-[-10%] w-[450px] h-[450px] rounded-full bg-[#D90429]/5 blur-[120px] pointer-events-none" />
      <div 
        className="absolute inset-0 opacity-[0.015] pointer-events-none select-none z-0"
        style={{
          backgroundImage: "radial-gradient(#FFFFFF 1.5px, transparent 1.5px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="max-w-5xl mx-auto">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-black">
            // 11. SECURITY & COMPLIANCE
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mt-4 uppercase font-sans">
            Privacy Policy
          </h2>
          <p className="text-white/60 mt-4 font-light text-lg">
            Read our standardized parameters regarding user telemetry, secure local caching, and direct gateway routing protocols.
          </p>
        </div>

        {/* Dynamic divided policy board */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel poster */}
          <div className="md:col-span-5 p-8 border-2 border-white/10 bg-black/40 flex flex-col justify-between relative overflow-hidden group hover:border-[#D90429] transition-all duration-300 shadow-[4px_4px_0_rgba(255,255,255,0.05)]">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#D90429]/5 to-transparent pointer-events-none" />
            
            <div className="space-y-6 relative z-10">
              <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center relative group-hover:bg-[#D90429] group-hover:border-[#D90429] transition-all">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-2xl font-black text-white uppercase tracking-tight font-sans leading-snug">
                Client-First Absolute Privacy
              </h3>
              
              <p className="text-white/70 text-xs font-light leading-relaxed font-sans">
                Zexus Studio guarantees 100% compliant visual execution models. We operate on principles of raw visual honesty, which means your interactions are kept completely isolated on your hardware node.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 mt-8 relative z-10">
              <div className="flex items-center space-x-2 text-[10px] font-mono text-[#D90429] font-black uppercase tracking-wider">
                <Terminal className="w-4 h-4 animate-pulse" />
                <span>STATE: VERIFIED SECURE</span>
              </div>
            </div>
          </div>

          {/* Right panel: Specific policy criteria lists */}
          <div className="md:col-span-7 space-y-6">
            {policyPoints.map((point, index) => (
              <div
                key={index}
                className="p-6 bg-black/20 border-2 border-white/10 hover:border-[#D90429] hover:bg-neutral-900/10 transition-all flex gap-4 items-start shadow-[4px_4px_0_rgba(255,255,255,0.05)]"
              >
                <span className="text-lg font-mono font-black text-[#D90429] leading-none">
                  0{index + 1}
                </span>
                <div>
                  <h4 className="text-sm font-black text-white tracking-tight uppercase font-sans">
                    {point.title}
                  </h4>
                  <p className="text-white/60 text-xs font-light mt-2 leading-relaxed font-sans">
                    {point.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
