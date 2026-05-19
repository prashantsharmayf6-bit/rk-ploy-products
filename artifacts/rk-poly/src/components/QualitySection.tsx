import { motion } from "framer-motion";
import { Award, CheckCircle2, ShieldCheck } from "lucide-react";

export default function QualitySection() {
  return (
    <section id="quality" className="py-24 bg-background relative z-10 border-t border-border overflow-hidden">
      <div className="container mx-auto px-4">
        
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
            <div className="relative p-1 glass-panel rounded-sm">
              <div className="absolute inset-0 border border-primary/30 z-20 m-2 rounded-sm" />
              <img 
                src="https://images.unsplash.com/photo-1580982333060-64ab22ce75c7?auto=format&fit=crop&q=80&w=1200" 
                alt="Quality Control Laboratory" 
                className="w-full h-auto object-cover rounded-sm relative z-10 filter grayscale contrast-125"
              />
              
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute -right-8 -bottom-8 bg-card border border-border p-6 rounded-sm shadow-2xl z-30"
              >
                <div className="flex items-center gap-4 mb-2">
                  <ShieldCheck className="text-primary w-8 h-8" />
                  <span className="text-2xl font-bold text-white font-sans">100%</span>
                </div>
                <span className="text-gray-400 font-sans text-sm tracking-widest uppercase">QC Pass Rate</span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-sm font-sans font-semibold tracking-[0.2em] text-primary uppercase mb-4 flex items-center gap-4">
              <span className="w-12 h-[1px] bg-primary"></span>
              Assurance
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold font-sans text-white mb-6">
              Zero Defect <span className="text-gray-500">Policy.</span>
            </h3>
            <p className="text-lg text-gray-300 font-sans leading-relaxed mb-10">
              In high-stakes industries, "good enough" is a failure. We operate a rigorous, multi-stage quality assurance protocol utilizing laser measurement, optical comparators, and automated material testing.
            </p>

            <div className="space-y-6">
              {[
                { title: "ISO 9001:2015 Certified", desc: "Internationally recognized manufacturing excellence." },
                { title: "CMM & VMM Inspection", desc: "Micron-level dimensional verification." },
                { title: "Material Traceability", desc: "End-to-end resin lot tracking." },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  className="flex items-start gap-4 p-4 border border-border bg-card/30 rounded-sm hover:border-primary/50 transition-colors"
                >
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-white font-bold font-sans tracking-wide mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-400 font-sans">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
          </motion.div>

        </div>
      </div>
    </section>
  );
}
