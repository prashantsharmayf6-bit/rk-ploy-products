import { motion } from "framer-motion";
import { Activity, Cpu, Power, Server } from "lucide-react";

const metrics = [
  { id: "01", label: "Facility Area", value: "10,000", unit: "SQ FT", icon: Server },
  { id: "02", label: "Moulding Machines", value: "20+", unit: "UNITS", icon: Cpu },
  { id: "03", label: "Clamping Force", value: "100-1K", unit: "TONS", icon: Power },
  { id: "04", label: "Production Uptime", value: "24/7", unit: "ACTIVE", icon: Activity },
];

export default function InfrastructureSection() {
  return (
    <section id="infrastructure" className="py-24 bg-[#05080c] relative z-10 border-t border-border overflow-hidden">
      
      {/* Dashboard Scanline Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] z-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent h-[200%] animate-[scan_10s_linear_infinite]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block p-4 mb-6 border border-border bg-card/50 rounded-full"
          >
            <Cpu className="w-8 h-8 text-primary" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-sans text-white mb-6"
          >
            Industrial <span className="text-gradient">Infrastructure</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 font-sans text-lg"
          >
            Our facility operates like a well-oiled machine, driven by data, precision robotics, and relentless quality control standards.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-[#0a0f16] border border-border p-6 rounded-sm relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                <metric.icon className="w-24 h-24 text-primary" />
              </div>
              
              <div className="relative z-10">
                <div className="text-primary font-mono text-sm mb-8 flex justify-between items-center border-b border-border/50 pb-2">
                  <span>SYS.{metric.id}</span>
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                </div>
                
                <h4 className="text-gray-400 font-sans text-sm tracking-widest uppercase mb-2">{metric.label}</h4>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold font-sans text-white tracking-tight">{metric.value}</span>
                  <span className="text-primary/70 font-mono text-sm">{metric.unit}</span>
                </div>
              </div>
              
              <div className="absolute bottom-0 left-0 h-1 bg-primary w-0 group-hover:w-full transition-all duration-700 ease-out" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
