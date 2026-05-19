import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Box, Cog, Flame, Snowflake, Sparkles, CheckCircle, Package } from "lucide-react";

const steps = [
  { title: "Raw Material", desc: "Premium engineering polymers sourced to specification — PP, ABS, Nylon, PC, and custom compounds.", icon: Box, phase: "01" },
  { title: "Tool Design", desc: "In-house CAD/CAM mould engineering with experience in hot runners, split molds and complex geometries.", icon: Cog, phase: "02" },
  { title: "Injection Moulding", desc: "High-pressure, closed-loop injection moulding systems delivering repeatable, precision-dimensioned parts.", icon: Flame, phase: "03" },
  { title: "Cooling", desc: "Thermodynamically controlled stabilization cycles ensuring dimensional integrity and zero warpage.", icon: Snowflake, phase: "04" },
  { title: "Finishing", desc: "Automated deflashing, trimming, and surface treatment to match exact cosmetic requirements.", icon: Sparkles, phase: "05" },
  { title: "Quality Testing", desc: "100% inspection of critical dimensions and surface quality before any part leaves our facility.", icon: CheckCircle, phase: "06" },
  { title: "Packaging", desc: "Secure, anti-static, industry-appropriate packing with full traceability for dispatch.", icon: Package, phase: "07" },
];

export default function ProcessSection() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);

  return (
    <section id="process" ref={targetRef} className="relative h-[400vh]" style={{ background: "#030810" }}>
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">

        {/* Grid bg */}
        <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#030810] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#030810] to-transparent z-10 pointer-events-none" />

        {/* Header */}
        <div className="container mx-auto px-6 mb-12 relative z-10">
          <div className="section-label mb-4">Manufacturing Flow</div>
          <h2 className="text-5xl md:text-6xl font-bold text-white">
            Precision <span className="text-gradient">Process</span>
          </h2>
        </div>

        {/* Scrolling steps */}
        <motion.div style={{ x }} className="flex gap-6 px-24 pb-8 w-max relative z-10">
          {steps.map((step, idx) => (
            <div key={idx} className="relative w-[320px] flex-shrink-0 group">
              {/* Connector line */}
              {idx !== steps.length - 1 && (
                <div className="absolute top-10 left-[calc(50%+3rem)] w-[calc(320px-6rem+1.5rem)] h-px overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <motion.div
                    className="h-full"
                    style={{ background: "linear-gradient(90deg, #00d4ff, #0099cc)", width: "0%" }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: idx * 0.15 }}
                  />
                </div>
              )}

              <div className="flex flex-col items-center text-center">
                {/* Icon circle */}
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-6 relative"
                  style={{
                    background: "linear-gradient(135deg, rgba(0,212,255,0.12), rgba(0,212,255,0.04))",
                    border: "1px solid rgba(0,212,255,0.2)"
                  }}
                >
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "radial-gradient(circle, rgba(0,212,255,0.2), transparent)" }} />
                  <step.icon className="w-8 h-8 text-primary/70 group-hover:text-primary transition-colors duration-400 relative z-10" />
                </motion.div>

                {/* Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 + 0.15 }}
                  className="w-full p-6 rounded-sm relative overflow-hidden"
                  style={{
                    background: "linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
                    border: "1px solid rgba(255,255,255,0.07)",
                    borderTopColor: "rgba(0,212,255,0)"
                  }}
                >
                  <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "linear-gradient(90deg, transparent, #00d4ff, transparent)" }} />
                  <span className="block text-xs mb-3 num-display" style={{ color: "rgba(0,212,255,0.5)" }}>PHASE {step.phase}</span>
                  <h4 className="text-white font-bold text-lg mb-3">{step.title}</h4>
                  <p className="text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.45)" }}>{step.desc}</p>
                </motion.div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Progress bar */}
        <div className="container mx-auto px-6 mt-8 relative z-10">
          <div className="h-px w-full" style={{ background: "rgba(255,255,255,0.06)" }}>
            <motion.div className="h-full" style={{ background: "linear-gradient(90deg, #00d4ff, #0077aa)", scaleX: scrollYProgress, transformOrigin: "left" }} />
          </div>
        </div>

      </div>
    </section>
  );
}
