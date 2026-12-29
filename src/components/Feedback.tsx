import React, { useState } from "react";
import { Send, CheckCircle2, Star, Cpu, Terminal, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Feedback() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: 5,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const getRatingLabel = (score: number) => {
    switch (score) {
      case 1: return "CRITICAL DEVIATION";
      case 2: return "MINOR ACCURACY";
      case 3: return "BALANCED INTERACTIVES";
      case 4: return "PREMIUM COMPLIANT";
      case 5: return "OUTSTANDING EXCELLENCE";
      default: return "NOT RATED";
    }
  };

  return (
    <section id="feedback" className="relative py-24 px-6 overflow-hidden z-20 border-t border-[#0A0A0A]/10 bg-white text-[#0A0A0A]">
      {/* Background visual glows */}
      <div className="absolute top-[40%] left-[-10%] w-[450px] h-[450px] rounded-full bg-[#D90429]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-black">
            // 09. USER REVIEW PLATFORM
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0A0A0A] mt-4 uppercase font-sans">
            Client Feedback
          </h2>
          <p className="text-[#0A0A0A]/70 mt-4 font-light text-lg">
            We continuously refine our core performance threads and aesthetic models based on developer logs. Leave your feedback below.
          </p>
        </div>

        {/* Feedback form container */}
        <div className="rounded-none border-2 border-[#0A0A0A] bg-white p-8 md:p-12 relative shadow-[8px_8px_0px_rgba(217,4,41,1)]">
          {/* Top corner decals */}
          <div className="absolute top-4 right-4 flex space-x-1.5 font-mono text-[9px] text-[#0A0A0A]/30">
            <span>SECURE_SESSION: ESTABLISHED</span>
          </div>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="feedback-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div>
                    <label className="text-xs font-mono font-black text-[#0A0A0A]/60 uppercase block mb-2 tracking-wider">
                      Sender Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-none bg-white border-2 border-[#0A0A0A] text-[#0A0A0A] text-sm focus:border-[#D90429] focus:outline-none transition-all placeholder:text-[#0A0A0A]/30 font-bold font-sans"
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="text-xs font-mono font-black text-[#0A0A0A]/60 uppercase block mb-2 tracking-wider">
                      Sender Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your-email@address.com"
                      className="w-full px-4 py-3 rounded-none bg-white border-2 border-[#0A0A0A] text-[#0A0A0A] text-sm focus:border-[#D90429] focus:outline-none transition-all placeholder:text-[#0A0A0A]/30 font-bold font-sans"
                    />
                  </div>
                </div>

                {/* Rating blocks */}
                <div>
                  <label className="text-xs font-mono font-black text-[#0A0A0A]/60 uppercase block mb-2 tracking-wider">
                    Interface Score Rating
                  </label>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-[#0A0A0A]/5 border border-[#0A0A0A]/10 gap-4">
                    {/* Star container */}
                    <div className="flex items-center space-x-1.5">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setFormData({ ...formData, rating: num })}
                          onMouseEnter={() => setHoveredRating(num)}
                          onMouseLeave={() => setHoveredRating(null)}
                          className="p-1 transition-transform active:scale-90"
                        >
                          <Star
                            className={`w-8 h-8 transition-all ${
                              num <= (hoveredRating ?? formData.rating)
                                ? "text-[#D90429] fill-[#D90429] filter drop-shadow-[0_0_4px_rgba(217,4,41,0.4)]"
                                : "text-[#0A0A0A]/20"
                            }`}
                          />
                        </button>
                      ))}
                    </div>

                    {/* Numeric and verbal evaluation */}
                    <div className="text-right font-mono">
                      <span className="text-[10px] text-[#0A0A0A]/40 font-bold block uppercase">VERBAL METRIC INDEX</span>
                      <span className="text-xs font-black text-[#D90429] uppercase tracking-wider block">
                        {getRatingLabel(hoveredRating ?? formData.rating)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Feedback message */}
                <div>
                  <label className="text-xs font-mono font-black text-[#0A0A0A]/60 uppercase block mb-2 tracking-wider">
                    Message Payload
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Enter your experience metrics or visual recommendations..."
                    className="w-full px-4 py-3 rounded-none bg-white border-2 border-[#0A0A0A] text-[#0A0A0A] text-sm focus:border-[#D90429] focus:outline-none transition-all placeholder:text-[#0A0A0A]/30 font-light resize-none leading-relaxed font-sans"
                  />
                </div>

                {/* Submit action */}
                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-[#0A0A0A] hover:bg-[#D90429] text-white font-black tracking-[0.2em] text-xs flex items-center justify-center space-x-2 transition-all duration-300 shadow-[4px_4px_0_rgba(217,4,41,1)] hover:translate-y-[-1px] hover:translate-x-[-1px] hover:shadow-[5px_5px_0_rgba(10,10,10,1)] active:translate-y-[0px] disabled:opacity-50 uppercase"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>TRANSMITTING BAKE_FILE...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>SUBMIT REVIEW</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success-message"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 flex flex-col items-center justify-center space-y-6"
              >
                <div className="w-16 h-16 rounded-none bg-[#0A0A0A] border-2 border-[#0A0A0A] flex items-center justify-center shadow-[4px_4px_0_rgba(217,4,41,1)]">
                  <CheckCircle2 className="w-8 h-8 text-[#D90429]" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-[#0A0A0A] tracking-tight uppercase font-sans">
                    FEEDBACK REGISTRY SUCCEEDED
                  </h3>
                  <p className="text-xs font-mono text-[#D90429] font-black">
                    METRIC_LOCK: VERIFIED_COMPLIANT
                  </p>
                </div>

                <p className="text-[#0A0A0A]/70 font-light text-sm max-w-md leading-relaxed font-sans">
                  Your feedback payload has been successfully saved to Zexus. Thank you for your contribution to our interactive core rendering loop.
                </p>

                <button
                  onClick={() => {
                    setFormData({ name: "", email: "", rating: 5, message: "" });
                    setSubmitted(false);
                  }}
                  className="px-6 py-2.5 bg-[#0A0A0A] text-white hover:bg-[#D90429] border-2 border-[#0A0A0A] text-xs font-mono font-black tracking-widest uppercase shadow-[3px_3px_0_rgba(217,4,41,1)]"
                >
                  TRANSMIT ANOTHER LOG
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
