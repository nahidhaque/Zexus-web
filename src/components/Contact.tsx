import React, { useState } from "react";
import { Send, CheckCircle2, ShieldAlert, Cpu, HelpCircle, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    interest: "creative",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const contactChannels = [
    {
      id: "contact-creative",
      title: "Creative Engineering & Partnerships",
      detail: "nahidhaque2007@gmail.com",
      desc: "For questions regarding bespoke layout designs, physical animations loops, and spatial UI/UX integrations.",
      icon: Cpu,
    },
    {
      id: "contact-tech",
      title: "Technical Stack Consultation",
      detail: "nahidhaque2007@gmail.com",
      desc: "Inquire about integrating our GPU-accelerated rasterization modules or custom CSS runtime threads into your system.",
      icon: Terminal,
    },
    {
      id: "contact-gen",
      title: "General Inquiries & Media",
      detail: "nahidhaque2007@gmail.com",
      desc: "Reach out for general studio queries, brand collaborations, design critiques, or direct communication.",
      icon: HelpCircle,
    },
  ];

  return (
    <section id="contact" className="relative py-24 px-6 overflow-hidden z-20 border-t border-[#0A0A0A]/10 bg-white text-[#0A0A0A]">
      {/* Background glow filters */}
      <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#D90429]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono tracking-[0.25em] text-[#D90429] uppercase font-black">
                // 10. ESTABLISH CONNECTIVITY
              </p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#0A0A0A] mt-4 uppercase font-sans">
                Get in Touch
              </h2>
              <p className="text-[#0A0A0A]/70 mt-4 font-light text-base md:text-lg leading-relaxed font-sans">
                Connect directly with our design architects and creative technology leaders. Enter our communication gateway.
              </p>

              {/* Informative list of channels */}
              <div className="mt-12 space-y-8">
                {contactChannels.map((channel) => {
                  const Icon = channel.icon;
                  return (
                    <div key={channel.id} id={channel.id} className="flex gap-4 group">
                      <div className="w-10 h-10 bg-[#0A0A0A] text-white flex items-center justify-center shrink-0 group-hover:bg-[#D90429] transition-colors shadow-[2px_2px_0_rgba(217,4,41,0.4)]">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-[#0A0A0A] tracking-tight uppercase font-sans">
                          {channel.title}
                        </h3>
                        <p className="text-xs text-[#D90429] font-mono font-bold mt-0.5">
                          {channel.detail}
                        </p>
                        <p className="text-xs text-[#0A0A0A]/60 mt-1 font-light leading-relaxed font-sans">
                          {channel.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Verification status footer */}
            <div className="mt-12 lg:mt-0 p-4 rounded-none bg-[#0A0A0A]/5 border border-[#0A0A0A]/10 flex items-center space-x-3 text-xs font-mono text-[#0A0A0A]/50">
              <ShieldAlert className="w-5 h-5 text-[#D90429]" />
              <div>
                <span className="text-[#0A0A0A]/70 block font-black">STUDIO GATEWAY SYNC</span>
                <span>SECURE ROUTING CHANNEL ACTIVE</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-none border-2 border-[#0A0A0A] bg-white p-8 md:p-10 h-full flex flex-col justify-center relative shadow-[8px_8px_0px_rgba(217,4,41,1)]">
              
              {/* Decorative top dot matrix HUD visual */}
              <div className="absolute top-6 right-6 flex space-x-1">
                <div className="w-1.5 h-1.5 bg-[#D90429] animate-pulse" />
                <div className="w-1.5 h-1.5 bg-[#0A0A0A] animate-pulse" style={{ animationDelay: '0.2s' }} />
                <div className="w-1.5 h-1.5 bg-[#D90429] animate-pulse" style={{ animationDelay: '0.4s' }} />
              </div>

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div>
                        <label className="text-xs font-mono font-black text-[#0A0A0A]/60 uppercase block mb-2 tracking-wider">
                          Sender Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your Name / Identity"
                          className="w-full px-4 py-3 rounded-none bg-white border-2 border-[#0A0A0A] text-[#0A0A0A] text-sm focus:border-[#D90429] focus:outline-none transition-all placeholder:text-[#0A0A0A]/30 font-bold font-sans"
                        />
                      </div>

                      {/* Email input */}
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

                    {/* Interest selector */}
                    <div>
                      <label className="text-xs font-mono font-black text-[#0A0A0A]/60 uppercase block mb-2 tracking-wider">
                        Inquiry Spectrum
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans">
                        {[
                          { label: "Design / Studio", value: "creative" },
                          { label: "Tech / Integration", value: "tech" },
                          { label: "General Questions", value: "general" },
                        ].map((choice) => (
                          <button
                            key={choice.value}
                            type="button"
                            onClick={() => setFormData({ ...formData, interest: choice.value })}
                            className={`px-4 py-3 rounded-none border-2 text-xs font-black tracking-widest uppercase text-center transition-all ${
                              formData.interest === choice.value
                                ? "bg-[#0A0A0A] border-[#0A0A0A] text-white shadow-[3px_3px_0px_rgba(217,4,41,1)]"
                                : "bg-white border-[#0A0A0A] text-[#0A0A0A]/60 hover:text-[#0A0A0A] hover:bg-[#0A0A0A]/5"
                            }`}
                          >
                            {choice.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Message body */}
                    <div>
                      <label className="text-xs font-mono font-black text-[#0A0A0A]/60 uppercase block mb-2 tracking-wider">
                        Transmission Data
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Draft your communication payload..."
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
                            <span>TRANSMITTING PACKETS...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>SEND TRANSMISSION</span>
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
                        TRANSMISSION RECEIVED
                      </h3>
                      <p className="text-xs font-mono text-[#D90429] font-black">
                        PACKET_STATE: TRANSIT_VERIFIED
                      </p>
                    </div>

                    <p className="text-[#0A0A0A]/70 font-light text-sm max-w-md leading-relaxed font-sans">
                      Thank you for contacting Zexus. Your inquiry payload has been queued. One of our design architects or technical directors will reply via <span className="text-[#0A0A0A] font-bold underline">{formData.email}</span> within 24 standard hours.
                    </p>

                    <button
                      onClick={() => {
                        setFormData({ name: "", email: "", interest: "creative", message: "" });
                        setSubmitted(false);
                      }}
                      className="px-6 py-2.5 bg-[#0A0A0A] text-white hover:bg-[#D90429] border-2 border-[#0A0A0A] text-xs font-mono font-black tracking-widest uppercase shadow-[3px_3px_0_rgba(217,4,41,1)]"
                    >
                      RESET PACKET ROUTER
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
