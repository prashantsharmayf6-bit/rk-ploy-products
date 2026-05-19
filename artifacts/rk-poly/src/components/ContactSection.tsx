import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", company: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputClass = "w-full px-4 py-3 rounded-sm text-sm text-white placeholder-white/20 outline-none transition-all duration-200 focus:ring-1";
  const inputStyle = {
    fontFamily: "'Inter', sans-serif",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.09)",
  };
  const inputFocusStyle = { borderColor: "rgba(0,212,255,0.5)", boxShadow: "0 0 0 1px rgba(0,212,255,0.2)" };

  return (
    <section id="contact" className="py-28 relative z-10 overflow-hidden" style={{ background: "linear-gradient(180deg, #060b14 0%, #03060d 100%)" }}>

      {/* Grid bg */}
      <div className="absolute inset-0 grid-pattern opacity-25 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.25), transparent)" }} />

      <div className="container mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="section-label justify-center mb-5">
            <span className="w-6 h-px bg-primary flex-shrink-0" />
            Get in Touch
            <span className="w-6 h-px bg-primary flex-shrink-0" />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-5">Connect With Us</h2>
          <p className="body-text">Ready to discuss your requirements? Reach our team directly — we'd love to hear what you need.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {/* Info card */}
            <div className="p-6 rounded-sm flex-1" style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <h4 className="text-white font-bold mb-6 pb-4 text-sm uppercase tracking-wider" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", fontFamily: "'Rajdhani', monospace" }}>
                Head Office
              </h4>
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.15)" }}>
                    <MapPin className="text-primary w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white/70 mb-1" style={{ fontFamily: "'Rajdhani', monospace", letterSpacing: "0.1em" }}>ADDRESS</div>
                    <p className="text-xs leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.45)" }}>
                      240/A1, Dr. Abdul Kalam Nagar,<br />
                      Thadagam Road,<br />
                      Coimbatore — 641108<br />
                      Tamilnadu, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-sm flex items-center justify-center flex-shrink-0" style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.15)" }}>
                    <Phone className="text-primary w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white/70 mb-1" style={{ fontFamily: "'Rajdhani', monospace", letterSpacing: "0.1em" }}>PHONE</div>
                    <a href="tel:+914222977888" className="block text-xs transition-colors hover:text-primary" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.5)" }}>
                      +91 422 2977888
                    </a>
                    <a href="tel:+919366613603" className="block text-xs transition-colors hover:text-primary" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.5)" }}>
                      +91 93666 13603
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-sm flex items-center justify-center flex-shrink-0" style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.15)" }}>
                    <Mail className="text-primary w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white/70 mb-1" style={{ fontFamily: "'Rajdhani', monospace", letterSpacing: "0.1em" }}>EMAIL</div>
                    <a href="mailto:admin@rkpolyproducts.com" className="text-xs transition-colors hover:text-white" style={{ fontFamily: "'Inter', sans-serif", color: "hsl(196,100%,50%)" }}>
                      admin@rkpolyproducts.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919366613603"
              target="_blank"
              rel="noreferrer"
              data-testid="link-whatsapp"
              className="flex items-center justify-center gap-3 py-4 rounded-sm font-bold text-sm transition-all duration-300 hover:scale-[1.02]"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                background: "rgba(37,211,102,0.07)",
                border: "1px solid rgba(37,211,102,0.2)",
                color: "#25D366",
              }}
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-sm"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {[
                  { label: "Full Name", key: "name", type: "text", required: true, id: "input-name" },
                  { label: "Company", key: "company", type: "text", required: false, id: "input-company" },
                  { label: "Email Address", key: "email", type: "email", required: true, id: "input-email" },
                  { label: "Phone Number", key: "phone", type: "tel", required: false, id: "input-phone" },
                ].map(({ label, key, type, required, id }) => (
                  <div key={key} className="space-y-1.5">
                    <label className="text-xs uppercase tracking-widest" style={{ fontFamily: "'Rajdhani', monospace", color: "rgba(255,255,255,0.4)" }}>
                      {label}{required && " *"}
                    </label>
                    <input
                      required={required}
                      type={type}
                      data-testid={id}
                      className={inputClass}
                      style={inputStyle}
                      onFocus={e => Object.assign(e.target.style, inputFocusStyle)}
                      onBlur={e => Object.assign(e.target.style, inputStyle)}
                      onChange={e => setFormData({ ...formData, [key]: e.target.value })}
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 mb-6">
                <label className="text-xs uppercase tracking-widest" style={{ fontFamily: "'Rajdhani', monospace", color: "rgba(255,255,255,0.4)" }}>
                  Your Requirements / Message *
                </label>
                <textarea
                  required
                  rows={4}
                  data-testid="input-message"
                  className={inputClass + " resize-none"}
                  style={inputStyle}
                  onFocus={e => Object.assign(e.target.style, { ...inputStyle, ...inputFocusStyle })}
                  onBlur={e => Object.assign(e.target.style, inputStyle)}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              {submitted ? (
                <div className="w-full py-4 text-center rounded-sm text-sm font-semibold" style={{ background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.25)", color: "hsl(196,100%,50%)", fontFamily: "'Space Grotesk', sans-serif" }}>
                  Inquiry received — we'll contact you shortly.
                </div>
              ) : (
                <button
                  type="submit"
                  data-testid="button-submit"
                  className="w-full py-3.5 font-bold text-sm rounded-sm flex items-center justify-center gap-2 group glow-primary hover:scale-[1.01] active:scale-[0.99] transition-all duration-200"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", background: "hsl(196,100%,50%)", color: "#03060d" }}
                >
                  Send Enquiry
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
