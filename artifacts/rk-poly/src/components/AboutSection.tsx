import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Zap, Target, Globe } from "lucide-react";

function Counter({ value, label, suffix = "+" }: { value: number; label: string; suffix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const totalSteps = Math.min(value, 100);
      const stepTime = Math.abs(Math.floor(2000 / totalSteps));
      const increment = value / totalSteps;
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 glass-panel rounded-sm relative overflow-hidden group">
      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      <span className="text-4xl md:text-5xl font-bold font-sans text-white mb-2 tracking-tight">
        {count}<span className="text-primary">{suffix}</span>
      </span>
      <span className="text-sm text-gray-400 font-sans tracking-widest uppercase text-center">{label}</span>
    </div>
  );
}

const stats = [
  { value: 20, label: "Years of Excellence", suffix: "+", icon: Shield },
  { value: 8, label: "Industries Served", suffix: "+", icon: Globe },
  { value: 100, label: "Product Variants", suffix: "+", icon: Target },
  { value: 24, label: "Hour Production", suffix: "/7", icon: Zap },
];

const industries = [
  "Engineering & Industrial",
  "Electronics",
  "Telecommunications",
  "Automotive",
  "Consumer Products",
  "Healthcare",
  "Packaging",
  "Protective Caps & Closures",
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background relative z-10 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-sans font-semibold tracking-[0.2em] text-primary uppercase mb-4 flex items-center gap-4">
              <span className="w-12 h-[1px] bg-primary"></span>
              Who We Are
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold font-sans text-white mb-6 leading-tight">
              Anything & Everything<br/>
              <span className="text-gray-400">in Plastics.</span>
            </h3>
            <p className="text-lg text-gray-300 font-sans leading-relaxed mb-6">
              RK Poly Products is a plastic injection moulding company incepted two decades back at Coimbatore to produce high quality plastic injection mouldings for both complete product and component parts.
            </p>
            <p className="text-lg text-gray-400 font-sans leading-relaxed mb-8">
              As pioneers in plastic injection moulding, we offer customers the best solution for their injection moulding needs — from tool development and product design through to final production at scale.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {industries.map((ind) => (
                <span key={ind} className="px-3 py-1.5 text-xs font-sans font-semibold tracking-wide border border-border bg-card/40 text-gray-400 rounded-sm hover:border-primary/50 hover:text-primary transition-colors">
                  {ind}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 p-4 border border-border bg-card/30 rounded-sm w-max backdrop-blur-sm">
              <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-sm">
                <Shield className="text-primary w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold font-sans tracking-wide">Based in Coimbatore</h4>
                <p className="text-sm text-gray-500 font-sans">Tamilnadu, India</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4 md:gap-6"
          >
            {stats.map((stat, idx) => (
              <Counter key={idx} value={stat.value} label={stat.label} suffix={stat.suffix} />
            ))}
          </motion.div>
        </div>

        {/* Capabilities row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            {
              title: "Injection Moulding",
              desc: "As pioneers in plastic injection moulding we offer customers the best solution for their injection moulding needs — from single prototypes to high-volume production runs.",
              icon: Zap,
            },
            {
              title: "Tool Development",
              desc: "With immense industry experience and a deep understanding of complex molds including hot runners and split molds, we engineer tooling that lasts.",
              icon: Target,
            },
            {
              title: "Product Development",
              desc: "Our design development team and injection moulding capabilities support customers with actual part design, from concept through to production-ready component.",
              icon: Globe,
            },
          ].map((cap, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-8 rounded-sm border border-border hover:border-primary/40 transition-colors group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <cap.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="text-white font-bold font-sans text-lg mb-3">{cap.title}</h4>
              <p className="text-gray-400 font-sans text-sm leading-relaxed">{cap.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
