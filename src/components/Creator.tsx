import React, { useState, useRef } from "react";
import { User, Mail, Instagram, Upload, ArrowUpRight, GraduationCap, ShieldCheck, Camera } from "lucide-react";
import { motion } from "motion/react";

export default function Creator() {
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setProfileImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <section id="creator" className="relative py-24 px-6 overflow-hidden z-20 border-t border-[#0A0A0A]/10 bg-[#FFFFFF] text-[#0A0A0A]">
      {/* Background soft glows */}
      <div className="absolute top-[30%] right-[10%] w-[450px] h-[450px] rounded-full bg-[#D90429]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-black">
            // 09. LEAD ARCHITECT
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0A0A0A] mt-4 uppercase font-sans">
            About the Creator
          </h2>
          <p className="text-[#0A0A0A]/70 mt-4 font-light text-lg">
            Meet the primary visual designer and creative technology director behind the ZEXUS Studio platform.
          </p>
        </div>

        {/* Creator Bento Card Layout */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Portrait and interactive image uploader */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 rounded-none border-2 border-[#0A0A0A] bg-[#0A0A0A] p-8 flex flex-col items-center justify-between relative overflow-hidden shadow-[8px_8px_0px_rgba(217,4,41,1)] text-white"
          >
            {/* Fine design lines overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:1rem_1rem] pointer-events-none" />

            {/* Title block */}
            <div className="text-center relative z-10 w-full border-b border-white/10 pb-4 mb-6">
              <span className="text-[10px] font-mono tracking-widest text-[#D90429] uppercase font-black block">
                ZEXUS_OPERATOR // CORE_ID
              </span>
            </div>

            {/* Profile image placeholder circle/square frame with hover upload state */}
            <div className="relative w-56 h-56 rounded-none border-2 border-white/20 overflow-hidden bg-neutral-900 flex flex-col items-center justify-center group mb-6 z-10 shadow-2xl">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Nahid Haque"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              ) : (
                <div className="text-center p-4">
                  <User className="w-16 h-16 text-white/20 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-[10px] font-mono text-white/40 block font-bold">NO AVATAR UPLOADED</span>
                </div>
              )}

              {/* Upload Overlay */}
              <div
                onClick={triggerFileInput}
                className="absolute inset-0 bg-[#0A0A0A]/85 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer text-center p-4"
              >
                <Camera className="w-8 h-8 text-[#D90429] mb-2 animate-pulse" />
                <span className="text-xs font-mono font-black text-white uppercase tracking-wider">
                  Replace Photo
                </span>
                <span className="text-[9px] font-mono text-white/50 mt-1 uppercase">
                  Click to select
                </span>
              </div>
            </div>

            {/* Hidden native input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              className="hidden"
            />

            {/* Quick action button for photo swap */}
            <button
              onClick={triggerFileInput}
              className="w-full py-3.5 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#D90429] text-white font-mono font-black text-[10px] uppercase tracking-wider transition-all z-10 flex items-center justify-center gap-2"
            >
              <Upload className="w-3.5 h-3.5 text-[#D90429]" />
              <span>UPLOAD PROFILE PHOTO</span>
            </button>
          </motion.div>

          {/* Right Column: Narrative credentials */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7 rounded-none border-2 border-[#0A0A0A] bg-white p-8 md:p-10 flex flex-col justify-between shadow-[4px_4px_0px_rgba(10,10,10,1)] relative"
          >
            <div>
              <div className="flex items-center space-x-2 px-3 py-1 bg-[#D90429]/5 border border-[#D90429]/15 text-[#D90429] text-[10px] font-mono font-black uppercase mb-6 tracking-widest w-fit">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>STUDIO FOUNDER DATA</span>
              </div>

              <h3 className="text-3xl font-black text-[#0A0A0A] tracking-tight uppercase font-sans">
                Nahid Haque
              </h3>
              
              <p className="text-sm font-mono text-[#D90429] font-black uppercase mt-1">
                Founder, Web Studio Creator
              </p>

              {/* Bio details */}
              <div className="space-y-4 mt-6 text-[#0A0A0A]/70 text-sm font-light leading-relaxed font-sans">
                <p>
                  Nahid is an interactive layout engineer and UI/UX designer. Believing that software should feel tactile and physically honest, he established ZEXUS Studio to bridge high-performance browser systems with raw premium design languages.
                </p>
                <p>
                  Currently exploring modular GPU shaders, multi-threaded responsive frameworks, and dynamic particle-system anchors to build the next generation of creative web interfaces.
                </p>
              </div>

              {/* Academic Credentials */}
              <div className="mt-8 p-4 bg-[#0A0A0A]/5 border border-[#0A0A0A]/10 flex items-center gap-4">
                <div className="w-10 h-10 bg-[#0A0A0A] text-white flex items-center justify-center shrink-0 shadow-[2px_2px_0_rgba(217,4,41,0.4)]">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-black text-[#0A0A0A] uppercase tracking-wider">
                    Educational Institute
                  </h4>
                  <p className="text-xs text-[#0A0A0A]/70 mt-0.5">
                    Student at IEM Newtown
                  </p>
                </div>
              </div>
            </div>

            {/* Quick contact coordinates row */}
            <div className="mt-12 pt-6 border-t border-[#0A0A0A]/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
              <a
                href="mailto:nahidhaque2007@gmail.com"
                className="flex items-center gap-2 hover:text-[#D90429] transition-colors font-bold uppercase tracking-wider"
              >
                <Mail className="w-4 h-4 text-[#D90429]" />
                <span>nahidhaque2007@gmail.com</span>
              </a>

              <a
                href="https://instagram.com/_nahid._.7"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-[#D90429] transition-colors font-bold uppercase tracking-wider"
              >
                <Instagram className="w-4 h-4 text-[#D90429]" />
                <span>_nahid._.7</span>
              </a>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
