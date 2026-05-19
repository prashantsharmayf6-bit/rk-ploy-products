import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-24 bg-background relative z-10 border-t border-border overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-sans font-semibold tracking-[0.2em] text-primary uppercase mb-4">Get in Touch</h2>
          <h3 className="text-4xl md:text-5xl font-bold font-sans text-white mb-6">Connect With Us</h3>
          <p className="text-gray-400 font-sans">We want to know what you need. Ready to discuss your requirements? Reach our team directly.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="glass-panel p-8 rounded-sm">
              <h4 className="text-xl font-bold font-sans text-white mb-6 border-b border-border pb-4">Head Office</h4>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-primary w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-gray-300 font-sans text-sm font-bold block mb-1">Address</span>
                    <span className="text-gray-400 font-sans text-sm block leading-relaxed">
                      240/A1, Dr. Abdul Kalam Nagar,<br />
                      Thadagam Road,<br />
                      Coimbatore — 641108<br />
                      Tamilnadu, India
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Phone className="text-primary w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-gray-300 font-sans text-sm font-bold block mb-1">Phone</span>
                    <a href="tel:+914222977888" className="text-gray-400 hover:text-primary transition-colors font-sans text-sm block">+91 422 2977888</a>
                    <a href="tel:+919366613603" className="text-gray-400 hover:text-primary transition-colors font-sans text-sm block">+91 93666 13603</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Mail className="text-primary w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-gray-300 font-sans text-sm font-bold block mb-1">Email</span>
                    <a href="mailto:admin@rkpolyproducts.com" className="text-primary hover:text-white transition-colors font-sans text-sm block">
                      admin@rkpolyproducts.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <a
                  href="https://wa.me/919366613603"
                  target="_blank"
                  rel="noreferrer"
                  data-testid="link-whatsapp"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white border border-[#25D366]/30 rounded-sm font-sans font-bold transition-all duration-300"
                >
                  <MessageCircle className="w-5 h-5" /> WhatsApp Us
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-400 uppercase">Full Name *</label>
                  <input
                    required
                    type="text"
                    data-testid="input-name"
                    className="w-full bg-black/50 border border-border rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary font-sans transition-colors"
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-400 uppercase">Company</label>
                  <input
                    type="text"
                    data-testid="input-company"
                    className="w-full bg-black/50 border border-border rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary font-sans transition-colors"
                    onChange={e => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-400 uppercase">Email Address *</label>
                  <input
                    required
                    type="email"
                    data-testid="input-email"
                    className="w-full bg-black/50 border border-border rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary font-sans transition-colors"
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-400 uppercase">Phone Number</label>
                  <input
                    type="tel"
                    data-testid="input-phone"
                    className="w-full bg-black/50 border border-border rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary font-sans transition-colors"
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2 mb-8">
                <label className="text-xs font-mono text-gray-400 uppercase">Your Requirements / Message *</label>
                <textarea
                  required
                  rows={4}
                  data-testid="input-message"
                  className="w-full bg-black/50 border border-border rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary font-sans transition-colors resize-none"
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>

              {submitted ? (
                <div className="w-full py-4 bg-primary/10 border border-primary/40 text-primary rounded-sm font-sans font-bold text-center tracking-wide">
                  Inquiry submitted — we will contact you shortly.
                </div>
              ) : (
                <Button
                  type="submit"
                  size="lg"
                  data-testid="button-submit"
                  className="w-full bg-primary hover:bg-primary/90 text-white rounded-sm font-sans font-bold text-lg tracking-wide group"
                >
                  Send Enquiry <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
