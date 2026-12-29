import { useState } from "react";
import { ChevronDown, HelpCircle, Activity } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      id: "faq-what",
      question: "What exactly is ZEXUS?",
      answer: "Zexus is a luxury visual rendering design engine and spatial interactive software studio. We design high-performance interactive interfaces, custom vector graphics architectures, and cinematic lighting overlays that re-imagine static web structures into physically honest spaces.",
    },
    {
      id: "faq-latency",
      question: "How is the sub-1.2ms rendering latency achieved?",
      answer: "Our engine interfaces directly with hardware-accelerated WebGPU pipelines. By compiling custom GPU rasterizers and synchronizing frame calculations directly to hardware monitors' V-Sync ticks, we completely bypass standard heavy browser reflow blocks to sustain flawless rendering speeds.",
    },
    {
      id: "faq-deps",
      question: "Does ZEXUS require any heavy dependencies or external SDKs?",
      answer: "Absolutely not. Zexus is engineered on raw, self-contained modern web standards. By relying strictly on pure ES modules (ESM) and native GPU rendering contexts, we strip away all unnecessary bloated layers to maintain an ultra-lean runtime footprint.",
    },
    {
      id: "faq-integrate",
      question: "Can I integrate ZEXUS components into standard React or Tailwind projects?",
      answer: "Yes, easily. Our components are fully modular and built on React 18/19 and Tailwind CSS standards. You can import individual spatial widgets, responsive glass containers, and animation hooks directly into your existing codebase without breaking compatibility.",
    },
    {
      id: "faq-license",
      question: "Is ZEXUS open-source or commercial?",
      answer: "Zexus operates as a hybrid platform. Our core interaction libraries and fluid physics hooks are open-source to empower the creative technology community, while our bespoke spatial CGI enterprise pipelines are licensed for commercial software houses.",
    },
  ];

  const toggleIndex = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative py-24 px-6 overflow-hidden z-20 border-t border-white/10 bg-[#0A0A0A] text-white">
      {/* Background glow effects */}
      <div className="absolute top-[40%] right-[-10%] w-[450px] h-[450px] rounded-full bg-[#D90429]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-black">
            // 09. FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mt-4 uppercase font-sans">
            System FAQs
          </h2>
          <p className="text-white/70 mt-4 font-light text-lg">
            Answers to common questions regarding our interaction architecture, performance benchmarks, and layout synchronization.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={faq.id}
                id={faq.id}
                className="rounded-none border-2 border-white/10 bg-transparent hover:border-[#D90429] overflow-hidden transition-all duration-300"
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleIndex(idx)}
                  className="w-full text-left p-6 md:p-8 flex items-center justify-between gap-6 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      <HelpCircle className="w-4 h-4 text-[#D90429]" />
                    </div>
                    <span className="text-base sm:text-lg font-black text-white tracking-tight uppercase font-sans">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-white/50 transition-transform duration-300 shrink-0 ${
                      isOpen ? "rotate-180 text-[#D90429]" : ""
                    }`}
                  />
                </button>

                {/* Animated Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 md:px-8 pb-8 pt-2 border-t border-white/10 bg-black/20">
                        <p className="text-white/70 text-sm md:text-base font-light leading-relaxed font-sans">
                          {faq.answer}
                        </p>
                        
                        {/* Interactive decorative telemetry status */}
                        <div className="mt-6 flex items-center gap-2 text-[9px] font-mono text-white/40 uppercase font-black">
                          <Activity className="w-3.5 h-3.5 text-[#D90429] animate-pulse" />
                          <span>RESOLVED STATE: ACTIVE SYNC</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
