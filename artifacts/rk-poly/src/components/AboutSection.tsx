import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, Target, Globe, Clock } from "lucide-react";

function AnimatedStat({ value, suffix, label, icon: Icon, delay }: {
  value: number; suffix: string; label: string; icon: typeof Zap; delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const steps = Math.min(value, 80);
    const stepTime = Math.floor(1800 / steps);
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) { setCount(value); clearInterval(timer); }
      else setCount(Math.ceil(current));
    }, stepTime);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="relative p-6 rounded-sm overflow-hidden group hover-card"
      style={{ background: "linear-gradient(135deg, rgba(0,212,255,0.06) 0%, rgba(0,0,0,0.2) 100%)", border: "1px solid rgba(0,212,255,0.12)" }}
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: "radial-gradient(circle at 50% 0%, rgba(0,212,255,0.08), transparent 70%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      <Icon className="w-5 h-5 text-primary/60 mb-4" />
      <div className="num-display text-5xl font-bold text-white mb-1">
        {count}<span className="text-primary">{suffix}</span>
      </div>
      <div className="text-xs uppercase tracking-widest text-white/40" style={{ fontFamily: "'Rajdhani', monospace" }}>{label}</div>
    </motion.div>
  );
}

const industries = [
  "Engineering & Industrial", "Electronics", "Telecommunications",
  "Automotive", "Consumer Products", "Healthcare",
  "Packaging", "Protective Caps & Closures",
];

export default function AboutSection() {
  return (
    <section id="about" className="py-28 relative z-10 overflow-hidden" style={{ background: "linear-gradient(180deg, #03060d 0%, #060b14 100%)" }}>
      {/* Dot pattern */}
      <div className="absolute inset-0 dot-pattern opacity-40 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="max-w-2xl mb-20">
          <div className="section-label mb-5">Who We Are</div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Anything &amp; Everything<br />
            <span className="text-gradient">in Plastics.</span>
          </h2>
          <p className="body-text-light text-lg leading-relaxed">
            RK Poly Products is a plastic injection moulding company incepted two decades back at Coimbatore — producing high-quality injection mouldings for both complete products and component parts across India's key industries.
          </p>
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">

          {/* Left: capabilities */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="space-y-5">
              {[
                {
                  title: "Injection Moulding",
                  desc: "As pioneers in plastic injection moulding we offer customers the best solution for their injection moulding needs — from single prototypes to large production volumes.",
                  icon: Zap,
                },
                {
                  title: "Tool Development",
                  desc: "With immense industry experience and deep understanding of complex molds — including hot runners and split molds — we engineer tooling that lasts.",
                  icon: Target,
                },
                {
                  title: "Product Development",
                  desc: "Our design and development team works hand in glove with customers on actual part design, from concept through to production-ready components.",
                  icon: Globe,
                },
              ].map((cap, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  className="flex items-start gap-5 p-6 rounded-sm hover-card"
                  style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <div className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "rgba(0,212,255,0.12)", border: "1px solid rgba(0,212,255,0.2)" }}>
                    <cap.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">{cap.title}</h4>
                    <p className="body-text text-sm">{cap.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: industries + location */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h3 className="text-white font-bold mb-5 flex items-center gap-3 text-sm uppercase tracking-widest" style={{ fontFamily: "'Rajdhani', monospace", color: "rgba(255,255,255,0.5)" }}>
              Industries We Serve
            </h3>
            <div className="flex flex-wrap gap-2 mb-10">
              {industries.map((ind) => (
                <span key={ind} className="tag">{ind}</span>
              ))}
            </div>

            <div className="p-6 rounded-sm" style={{ background: "rgba(0,212,255,0.05)", border: "1px solid rgba(0,212,255,0.15)" }}>
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-white font-bold text-sm">Established — Coimbatore, India</span>
              </div>
              <p className="body-text text-sm">
                240/A1, Dr. Abdul Kalam Nagar, Thadagam Road,<br />
                Coimbatore — 641108, Tamilnadu, India
              </p>
              <div className="flex gap-6 mt-4 pt-4 border-t border-white/5">
                <a href="tel:+914222977888" className="text-primary hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>+91 422 2977888</a>
                <a href="mailto:admin@rkpolyproducts.com" className="text-primary hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>admin@rkpolyproducts.com</a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <AnimatedStat value={20} suffix="+" label="Years of Excellence" icon={Clock} delay={0} />
          <AnimatedStat value={8} suffix="+" label="Industries Served" icon={Globe} delay={0.1} />
          <AnimatedStat value={100} suffix="+" label="Product Variants" icon={Target} delay={0.2} />
          <AnimatedStat value={24} suffix="/7" label="Production Active" icon={Zap} delay={0.3} />
        </div>

      </div>
    </section>
  );
}
