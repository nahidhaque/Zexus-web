import { Github, Twitter, Linkedin, Heart, Mail, Instagram } from "lucide-react";

export default function Footer() {
  const links = {
    services: [
      { label: "Bespoke UI/UX", href: "#studio" },
      { label: "High-Performance Code", href: "#studio" },
      { label: "CGI & Spatial Rendering", href: "#studio" },
      { label: "Creative Tech Stacks", href: "#studio" },
    ],
    resources: [
      { label: "About Zexus", href: "#about" },
      { label: "Apps Gallery", href: "#apps" },
      { label: "Studio Gallery", href: "#gallery" },
      { label: "Privacy Policy", href: "#privacy" },
    ],
    developers: [
      { label: "Learning Portal", href: "#learning" },
      { label: "Interactive Roadmap", href: "#roadmap" },
      { label: "Latest Updates", href: "#updates" },
      { label: "Client Feedback", href: "#feedback" },
    ],
  };

  return (
    <footer id="footer" className="relative bg-[#0A0A0A] border-t border-white/10 py-16 px-6 overflow-hidden z-20 text-white">
      {/* Absolute glow points */}
      <div className="absolute top-[80%] left-[50%] -translate-x-1/2 w-[350px] h-[350px] rounded-full bg-[#D90429]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: App details */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <a href="#" className="flex items-center space-x-2 group w-fit">
              <div className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-[#0A0A0A] border border-[#D90429]/30 overflow-hidden shadow-[0_0_15px_rgba(217,4,41,0.25)] group-hover:shadow-[0_0_20px_rgba(217,4,41,0.5)] group-hover:border-[#D90429] transition-all">
                <span className="text-xl font-black text-[#D90429] font-mono select-none group-hover:scale-110 transition-transform">
                  Z
                </span>
                <div className="absolute inset-0 bg-[#D90429]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <span className="text-xl font-black tracking-widest text-white transition-all font-sans lowercase">
                zexus<span className="text-[#D90429] group-hover:glow-text-red transition-all">.studio.ai</span>
              </span>
            </a>

            <p className="text-white/60 font-light text-sm max-w-sm leading-relaxed font-sans">
              ZEXUS is an elite visual rendering design engine and spatial interactive software studio crafting physically honest web structures, high-contrast vector topologies, and luxury user interfaces.
            </p>

            <div className="flex items-center space-x-3 text-white/50">
              <a href="mailto:nahidhaque2007@gmail.com" className="p-2 bg-white/5 border border-white/10 hover:border-[#D90429] hover:text-white transition-all" title="Email nahidhaque2007@gmail.com">
                <Mail className="w-4 h-4" />
              </a>
              <a href="https://instagram.com/_nahid._.7" target="_blank" rel="noreferrer" className="p-2 bg-white/5 border border-white/10 hover:border-[#D90429] hover:text-white transition-all" title="Instagram _nahid._.7">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-white/5 border border-white/10 hover:border-[#D90429] hover:text-white transition-all">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-black text-white tracking-widest uppercase">
              Core Services
            </h4>
            <ul className="space-y-2.5">
              {links.services.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-xs text-white/50 hover:text-[#D90429] transition-colors font-bold uppercase tracking-wider font-sans">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-black text-white tracking-widest uppercase">
              Creative Resources
            </h4>
            <ul className="space-y-2.5">
              {links.resources.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-xs text-white/50 hover:text-[#D90429] transition-colors font-bold uppercase tracking-wider font-sans">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-black text-white tracking-widest uppercase">
              Company Portal
            </h4>
            <ul className="space-y-2.5">
              {links.developers.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-xs text-white/50 hover:text-[#D90429] transition-colors font-bold uppercase tracking-wider font-sans">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Outer bottom credits */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-[10px] font-mono text-white/40 font-bold">
            © 2026 ZEXUS. All Rights Reserved.
          </div>
          
          <div className="flex items-center space-x-2 text-[10px] font-mono text-white/40 font-bold">
            <span>DESIGNED FOR NEXT-GEN SPATIAL INTERACTIVE COMPOSITIONS</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              MADE BY <Heart className="w-2.5 h-2.5 text-[#D90429] fill-current" /> ZEXUS STUDIO
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
