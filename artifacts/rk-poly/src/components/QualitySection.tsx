import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Award, Star } from "lucide-react";

export default function QualitySection() {
  return (
    <section id="quality" className="py-28 relative z-10 overflow-hidden" style={{ background: "linear-gradient(180deg, #04080f 0%, #060b14 100%)" }}>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.3), transparent)" }} />

      <div className="container mx-auto px-6">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Glow blob */}
            <div className="absolute -inset-10 opacity-20 pointer-events-none"
              style={{ background: "radial-gradient(circle at 40% 50%, rgba(0,212,255,0.4), transparent 70%)" }} />

            <div className="relative rounded-sm overflow-hidden" style={{ border: "1px solid rgba(0,212,255,0.12)" }}>
              <img
                src="https://images.unsplash.com/photo-1580982333060-64ab22ce75c7?auto=format&fit=crop&q=80&w=1200"
                alt="Quality Control at RK Poly Products"
                className="w-full object-cover filter grayscale contrast-110"
                style={{ height: "420px", objectPosition: "center" }}
              />
              {/* Overlay */}
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(4,8,15,0.8) 0%, rgba(4,8,15,0.2) 60%, transparent 100%)" }} />
              {/* Top border glow */}
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.5), transparent)" }} />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="absolute -right-6 -bottom-6 p-5 rounded-sm"
              style={{ background: "rgba(6,11,20,0.95)", border: "1px solid rgba(0,212,255,0.2)", backdropFilter: "blur(12px)" }}
            >
              <div className="flex items-center gap-3 mb-1.5">
                <ShieldCheck className="text-primary w-6 h-6" />
                <span className="num-display text-2xl font-bold text-white">100%</span>
              </div>
              <span className="text-xs uppercase tracking-widest" style={{ fontFamily: "'Rajdhani', monospace", color: "rgba(0,212,255,0.6)" }}>QC Inspection</span>
            </motion.div>

            {/* Second badge */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              className="absolute -left-4 top-8 p-4 rounded-sm"
              style={{ background: "rgba(6,11,20,0.95)", border: "1px solid rgba(251,191,36,0.2)", backdropFilter: "blur(12px)" }}
            >
              <div className="flex items-center gap-2">
                <Star className="text-amber-400 w-4 h-4" />
                <span className="text-xs font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Zero Defect Policy</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <div className="section-label mb-5">Quality &amp; Assurance</div>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Zero Defect<br /><span className="text-white/35">Policy.</span>
            </h2>
            <p className="body-text-light mb-4 leading-relaxed">
              With our technological expertise, infrastructure, and streamlined facilities, we have been able to cater to the demands of our valuable clients consistently.
            </p>
            <p className="body-text mb-10 leading-relaxed">
              Our advanced facilities have enabled us to keep up with the ever-changing demands of the market — delivering precision components that meet international standards, every time.
            </p>

            <div className="space-y-3 mb-10">
              {[
                { icon: ShieldCheck, title: "100% QC Inspection", desc: "Every component undergoes rigorous quality inspection before any part leaves our facility." },
                { icon: Award, title: "International Standards", desc: "Manufacturing processes aligned with global quality benchmarks for consistent, repeatable output." },
                { icon: CheckCircle2, title: "Material Traceability", desc: "Full traceability of raw materials and process parameters throughout every production run." },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 + 0.2 }}
                  className="flex items-start gap-4 p-5 rounded-sm hover-card"
                  style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)" }}
                >
                  <div className="w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.18)" }}>
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1 text-sm">{item.title}</h4>
                    <p className="text-xs leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.4)" }}>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quality policy box */}
            <div className="p-5 rounded-sm" style={{ background: "linear-gradient(135deg, rgba(0,212,255,0.07), rgba(0,212,255,0.02))", border: "1px solid rgba(0,212,255,0.15)" }}>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "'Rajdhani', monospace", color: "rgba(0,212,255,0.7)" }}>Quality Policy</div>
              <p className="text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.65)" }}>
                RK Poly Products is committed to delivering moulded plastic components that fully satisfy customer requirements through continuous improvement of our processes, people, and technology.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
