import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Zap, Target, Globe } from "lucide-react";

function Counter({ value, label, duration = 2 }: { value: number; label: string; duration?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const totalSteps = Math.min(end, 100);
      const stepTime = Math.abs(Math.floor((duration * 1000) / totalSteps));
      const increment = end / totalSteps;
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, stepTime);
      
      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 glass-panel rounded-sm relative overflow-hidden group">
      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      <span className="text-4xl md:text-5xl font-bold font-sans text-white mb-2 tracking-tight">
        {count}
        <span className="text-primary">+</span>
      </span>
      <span className="text-sm text-gray-400 font-sans tracking-widest uppercase text-center">{label}</span>
    </div>
  );
}

const stats = [
  { value: 25, label: "Years Experience", icon: Shield },
  { value: 500, label: "Products Engineered", icon: Target },
  { value: 50, label: "Industries Served", icon: Globe },
  { value: 10, label: "Global Partners", icon: Zap },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background relative z-10 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-sans font-semibold tracking-[0.2em] text-primary uppercase mb-4 flex items-center gap-4">
              <span className="w-12 h-[1px] bg-primary"></span>
              About RK Poly
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold font-sans text-white mb-6 leading-tight">
              Forging the future of <br/>
              <span className="text-gray-400">industrial components.</span>
            </h3>
            <p className="text-lg text-gray-300 font-sans leading-relaxed mb-6">
              RK Poly Products is a premier manufacturer of high-precision injection moulded components. With a relentless focus on engineering tolerances and material science, we produce critical parts for aerospace, automotive, electrical, and consumer sectors.
            </p>
            <p className="text-lg text-gray-400 font-sans leading-relaxed mb-8">
              Our state-of-the-art facility operates under strict ISO protocols, ensuring that every micro-component meets global standards. We don't just mould plastic; we engineer solutions that power modern infrastructure.
            </p>
            
            <div className="flex items-center gap-4 p-4 border border-border bg-card/30 rounded-sm w-max backdrop-blur-sm">
              <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-sm">
                <Shield className="text-primary w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold font-sans tracking-wide">ISO 9001:2015</h4>
                <p className="text-sm text-gray-500 font-sans">Certified Manufacturing</p>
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
              <Counter key={idx} value={stat.value} label={stat.label} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
