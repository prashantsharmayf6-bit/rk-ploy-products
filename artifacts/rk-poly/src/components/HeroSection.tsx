import { motion } from "framer-motion";
import HeroScene from "./HeroScene";
import { ChevronRight, ArrowDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden flex items-center"
      style={{ minHeight: "100svh", paddingTop: "80px", paddingBottom: "40px" }}
    >
      <HeroScene />

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: "linear-gradient(to right, rgba(3,6,13,0.92) 0%, rgba(3,6,13,0.55) 55%, rgba(3,6,13,0.1) 100%)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-32 z-[1] pointer-events-none"
        style={{ background: "linear-gradient(to top, #03060d, transparent)" }} />

      <div className="relative z-10 container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="max-w-3xl"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border"
            style={{ borderColor: "rgba(0,212,255,0.22)", background: "rgba(0,212,255,0.06)" }}>
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase"
              style={{ fontFamily: "'Rajdhani', monospace", color: "hsl(196,100%,50%)" }}>
              Precision Injection Moulding — Coimbatore, India
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-bold leading-[1.03] mb-7 text-white"
            style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)", letterSpacing: "-0.03em" }}>
            Anything &amp;<br />
            Everything<br />
            <span className="text-gradient-hero glow-text">in Plastics.</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg mb-10 leading-relaxed max-w-xl"
            style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.5)" }}>
            RK Poly Products — two decades of manufacturing excellence. Leading supplier of moulded plastic components for engineering, automotive, electronics and healthcare industries across India.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-16">
            <button
              data-testid="button-explore-products"
              onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 font-bold text-sm rounded-sm glow-primary transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                padding: "0.85rem 1.75rem",
                background: "hsl(196,100%,50%)",
                color: "#03060d",
              }}
            >
              Explore Products <ChevronRight className="w-4 h-4" />
            </button>
            <button
              data-testid="button-contact-hero"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 font-semibold text-sm rounded-sm transition-all duration-200"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                padding: "0.85rem 1.75rem",
                border: "1px solid rgba(255,255,255,0.18)",
                color: "rgba(255,255,255,0.75)",
                background: "rgba(255,255,255,0.04)",
              }}
            >
              Enquire Now
            </button>
          </div>

          {/* Stats strip */}
          <div className="flex flex-wrap gap-8 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            {[
              { value: "20+", label: "Years" },
              { value: "8+", label: "Industries" },
              { value: "100%", label: "QC Inspection" },
              { value: "24/7", label: "Production" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col gap-0.5">
                <span className="text-2xl font-bold text-white num-display">{s.value}</span>
                <span className="text-[10px] uppercase tracking-[0.2em]"
                  style={{ fontFamily: "'Rajdhani', monospace", color: "rgba(255,255,255,0.35)" }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-8 right-8 z-10 flex flex-col items-center gap-2 transition-colors"
        style={{ color: "rgba(255,255,255,0.25)" }}
      >
        <span className="text-[9px] tracking-[0.3em] uppercase" style={{ fontFamily: "'Rajdhani', monospace" }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.button>
    </section>
  );
}
