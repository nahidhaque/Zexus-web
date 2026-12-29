import { Quote, Star, Award } from "lucide-react";
import { motion } from "motion/react";

export default function Testimonials() {
  const reviews = [
    {
      quote: "Zexus has transformed how our team approaches spatial layout design. The hardware-accelerated fluid motion engine allows us to prototype interactive console layouts in minutes rather than weeks. Outstanding UI craftsmanship.",
      author: "Helena Rostova",
      role: "Lead Creative Technologist",
      company: "Aetherial Labs",
      rating: 5,
    },
    {
      quote: "The visual depth achieved by Zexus' glass-layer rendering is simply unrivaled. Web interfaces built on this stack feel entirely mechanical—possessing actual physical weight, tactile friction, and cinematic lighting depth.",
      author: "Devon Vance",
      role: "Principal Product Architect",
      company: "Apex Design Corp",
      rating: 5,
    },
    {
      quote: "By stripping away the standard bloat of modern frontend bundles and running strictly on pure, optimized ES modules, Zexus delivers sub-frame load speeds and rendering loops that sustain perfect 60 FPS transitions.",
      author: "Marcus Aurel",
      role: "Director of Interactive Media",
      company: "Linear Studio Group",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="relative py-24 px-6 overflow-hidden z-20 border-t border-[#0A0A0A]/10 bg-white text-[#0A0A0A]">
      {/* Background halftone elements */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none select-none z-0"
        style={{
          backgroundImage: "radial-gradient(#0A0A0A 1.5px, transparent 1.5px)",
          backgroundSize: "16px 16px",
        }}
      />
      <div className="absolute top-[30%] right-[10%] w-[450px] h-[450px] rounded-full bg-[#D90429]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-black">
            // 08. SYSTEM EVALUATIONS
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0A0A0A] mt-4 uppercase font-sans">
            Testimonials
          </h2>
          <p className="text-[#0A0A0A]/70 mt-4 font-light text-lg font-sans">
            Hear from world-class design leaders, software innovators, and creative directors who have integrated our high-performance interactive stack.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={rev.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-8 rounded-none bg-white border-2 border-[#0A0A0A] hover:border-[#D90429] transition-all duration-300 relative flex flex-col justify-between group shadow-[4px_4px_0px_rgba(10,10,10,1)] hover:shadow-[8px_8px_0px_rgba(217,4,41,1)] hover:translate-y-[-4px] hover:translate-x-[-4px]"
            >
              {/* Decorative top quote icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-[#0A0A0A]/5 group-hover:text-[#D90429]/10 transition-colors pointer-events-none" />
              
              <div>
                {/* Rating Stars */}
                <div className="flex items-center space-x-1 mb-6">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current text-[#D90429]" />
                  ))}
                </div>

                {/* Testimonial Quote */}
                <p className="text-[#0A0A0A]/85 text-sm md:text-base font-light leading-relaxed italic font-sans">
                  "{rev.quote}"
                </p>
              </div>

              {/* Author Info block */}
              <div className="mt-8 pt-6 border-t border-[#0A0A0A]/10 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-black text-[#0A0A0A] tracking-tight uppercase font-sans">{rev.author}</h4>
                  <p className="text-xs text-[#0A0A0A]/50 mt-0.5 font-sans">{rev.role}, <span className="text-[#0A0A0A]/70 font-bold">{rev.company}</span></p>
                </div>
                <Award className="w-5 h-5 text-[#D90429] filter drop-shadow-[0_0_8px_rgba(217,4,41,0.3)] shrink-0" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
