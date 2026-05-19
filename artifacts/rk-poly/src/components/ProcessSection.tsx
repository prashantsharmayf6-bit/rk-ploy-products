import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Box, Cog, Flame, Snowflake, Sparkles, CheckCircle, Package } from "lucide-react";

const steps = [
  { title: "Raw Material", desc: "Premium engineering polymers sourced globally.", icon: Box },
  { title: "Tool Design", desc: "Micron-precision CAD/CAM mould engineering.", icon: Cog },
  { title: "Injection", desc: "High-pressure closed-loop moulding systems.", icon: Flame },
  { title: "Cooling", desc: "Thermodynamic controlled stabilization.", icon: Snowflake },
  { title: "Finishing", desc: "Automated deflashing and surface treatment.", icon: Sparkles },
  { title: "Testing", desc: "Optical and laser quality control inspection.", icon: CheckCircle },
  { title: "Packaging", desc: "Anti-static, secure industrial packing.", icon: Package },
];

export default function ProcessSection() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section id="process" ref={targetRef} className="relative h-[400vh] bg-[#020406] z-10">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        
        <div className="container mx-auto px-4 mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-sans font-semibold tracking-[0.2em] text-primary uppercase mb-4 flex items-center gap-4"
          >
            <span className="w-12 h-[1px] bg-primary"></span>
            The Pipeline
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold font-sans text-white"
          >
            Precision <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-200">Process</span>
          </motion.h3>
        </div>

        <motion.div style={{ x }} className="flex gap-8 px-4 md:px-24 pb-12 w-max">
          {steps.map((step, idx) => (
            <div key={idx} className="relative w-[300px] md:w-[400px] flex-shrink-0 group">
              {idx !== steps.length - 1 && (
                <div className="absolute top-12 left-1/2 w-full h-[2px] bg-border overflow-hidden">
                  <div className="w-full h-full bg-primary transform -translate-x-full group-hover:translate-x-0 transition-transform duration-1000 ease-in-out" />
                </div>
              )}
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-card border-2 border-border flex items-center justify-center mb-8 group-hover:border-primary group-hover:shadow-[0_0_30px_rgba(14,165,233,0.3)] transition-all duration-500">
                  <step.icon className="w-10 h-10 text-gray-400 group-hover:text-primary transition-colors duration-500" />
                </div>
                
                <div className="glass-panel p-6 w-full rounded-sm border-t-2 border-t-transparent group-hover:border-t-primary transition-all duration-500">
                  <span className="text-primary font-mono text-sm mb-2 block">PHASE 0{idx + 1}</span>
                  <h4 className="text-xl font-bold font-sans text-white mb-3">{step.title}</h4>
                  <p className="text-gray-400 font-sans text-sm">{step.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
        
      </div>
      
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(14,165,233,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
    </section>
  );
}
