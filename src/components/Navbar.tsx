import { useState, useEffect } from "react";
import { Menu, X, Shield, Cpu, Layers, Users, PhoneCall, HelpCircle, Calendar, Home, Terminal, Gamepad2, BookOpen, Activity, Star, Eye } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#", icon: Home },
    { name: "About", href: "#about", icon: Shield },
    { name: "Studio", href: "#studio", icon: Cpu },
    { name: "Apps", href: "#apps", icon: Terminal },
    { name: "Gallery", href: "#gallery", icon: Layers },
    { name: "Learning", href: "#learning", icon: BookOpen },
    { name: "Roadmap", href: "#roadmap", icon: Calendar },
    { name: "Updates", href: "#updates", icon: Activity },
    { name: "Feedback", href: "#feedback", icon: Star },
    { name: "Creator", href: "#creator", icon: Users },
    { name: "Privacy Policy", href: "#privacy", icon: Eye },
    { name: "Contact", href: "#contact", icon: PhoneCall },
  ];

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "py-3 bg-white/90 backdrop-blur-md border-b border-[#0A0A0A]/10 shadow-[0_4px_30px_rgba(10,10,10,0.05)]"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo - Black rounded square with a bold red "Z" */}
          <a href="#" className="flex items-center space-x-2 group">
            <div className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-[#0A0A0A] border border-[#D90429]/30 overflow-hidden shadow-[0_0_15px_rgba(217,4,41,0.25)] transition-all group-hover:shadow-[0_0_20px_rgba(217,4,41,0.5)] group-hover:border-[#D90429]">
              <span className="text-xl font-black text-[#D90429] font-mono select-none group-hover:scale-110 transition-transform">
                Z
              </span>
              <div className="absolute inset-0 bg-[#D90429]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-xl font-black tracking-widest text-[#0A0A0A] transition-all font-sans lowercase">
              zexus<span className="text-[#D90429] group-hover:glow-text-red transition-all">.studio.ai</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative px-2 py-2 text-[10px] font-bold tracking-wider text-[#0A0A0A]/70 uppercase hover:text-[#0A0A0A] transition-colors duration-300 group flex items-center gap-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#D90429] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden xl:flex items-center">
            <a
              href="#contact"
              className="px-6 py-2.5 bg-[#0A0A0A] text-white hover:bg-[#D90429] transition-all duration-300 rounded-none font-black tracking-[0.15em] text-[10px] uppercase shadow-[3px_3px_0px_rgba(217,4,41,1)] hover:translate-y-[-1px] hover:translate-x-[-1px] hover:shadow-[4px_4px_0px_rgba(10,10,10,1)] active:translate-y-[0px]"
            >
              LAUNCH STUDIO
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-[#0A0A0A] hover:text-[#D90429] focus:outline-none transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white xl:hidden pt-24 px-6 flex flex-col justify-between pb-10 border-b border-[#0A0A0A]/15 overflow-y-auto"
          >
            <div className="space-y-6">
              <div className="text-[10px] font-mono text-[#D90429] tracking-[0.25em] uppercase border-b border-[#0A0A0A]/10 pb-2 font-black">
                SYSTEM NAVIGATION // PORTAL
              </div>
              <nav className="flex flex-col space-y-2 pb-6">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between p-3 rounded-none border border-[#0A0A0A]/10 hover:border-[#D90429] hover:bg-[#D90429]/5 transition-all text-[#0A0A0A]/80 hover:text-[#0A0A0A]"
                    >
                      <div className="flex items-center space-x-4">
                        <Icon className="w-4 h-4 text-[#D90429]" />
                        <span className="text-xs font-black uppercase tracking-wider">{link.name}</span>
                      </div>
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-4">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-4 text-center block bg-[#0A0A0A] text-white font-black tracking-[0.2em] text-xs uppercase shadow-[4px_4px_0px_rgba(217,4,41,1)] active:translate-y-[2px]"
              >
                LAUNCH STUDIO
              </a>
              <div className="text-center text-[9px] text-[#0A0A0A]/40 font-mono tracking-widest uppercase">
                ZEXUS CREATIVE STUDIO © 2026
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
