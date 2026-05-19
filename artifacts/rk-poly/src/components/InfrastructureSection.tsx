import { motion } from "framer-motion";
import { Activity, Cpu, Power, Server, Wrench, Layers } from "lucide-react";

const metrics = [
  { id: "01", label: "Facility Area", value: "Extensive", unit: "SQ FT", icon: Server, desc: "Spacious production floor designed for high-volume output" },
  { id: "02", label: "Moulding Machines", value: "Multiple", unit: "UNITS", icon: Cpu, desc: "Range of tonnage machines for varied component sizes" },
  { id: "03", label: "Clamping Force", value: "Variable", unit: "TONS", icon: Power, desc: "Machines across multiple clamping force ratings" },
  { id: "04", label: "Production", value: "24/7", unit: "ACTIVE", icon: Activity, desc: "Continuous production to meet tight delivery schedules" },
];

const strengths = [
  { icon: Wrench, title: "Multifaceted Manufacturers", desc: "Capable of producing a wide variety of plastic components across diverse industries and applications." },
  { icon: Layers, title: "Bringing Ideas to Life", desc: "From raw concept to finished moulded part — our design and development team supports every stage." },
  { icon: Cpu, title: "State-of-the-Art Equipment", desc: "Modern injection moulding machines paired with precision tooling and advanced process controls." },
  { icon: Activity, title: "High Quality Services", desc: "Rigorous in-process quality checks ensure every component meets your exact specifications." },
  { icon: Server, title: "Industry Knowledge", desc: "Two decades of hands-on experience across engineering, electronics, automotive, and consumer sectors." },
  { icon: Power, title: "Customer Relationship", desc: "We work hand in glove with our clients — responsive, reliable, and committed to long-term partnerships." },
];

export default function InfrastructureSection() {
  return (
    <section id="infrastructure" className="py-24 bg-[#05080c] relative z-10 border-t border-border overflow-hidden">

      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] z-0" />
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
            className="text-sm font-sans font-semibold tracking-[0.2em] text-primary uppercase mb-4"
          >
            Infrastructure
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-sans text-white mb-6"
          >
            Extensive Industry <span className="text-gradient">Knowledge</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 font-sans text-lg"
          >
            Our infrastructure facilities help us manufacture product ranges in bulk within short, stipulated timeframes as per the specifications given by our customers.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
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
                <div className="text-primary font-mono text-sm mb-4 flex justify-between items-center border-b border-border/50 pb-2">
                  <span>SYS.{metric.id}</span>
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                </div>
                <h4 className="text-gray-400 font-sans text-xs tracking-widest uppercase mb-2">{metric.label}</h4>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-3xl font-bold font-sans text-white tracking-tight">{metric.value}</span>
                  <span className="text-primary/70 font-mono text-xs">{metric.unit}</span>
                </div>
                <p className="text-gray-500 font-sans text-xs leading-relaxed">{metric.desc}</p>
              </div>
              <div className="absolute bottom-0 left-0 h-1 bg-primary w-0 group-hover:w-full transition-all duration-700 ease-out" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h3 className="text-sm font-sans font-semibold tracking-[0.2em] text-primary uppercase mb-4 flex items-center gap-4">
            <span className="w-12 h-[1px] bg-primary"></span>
            Our Unique Strengths
          </h3>
          <h4 className="text-3xl md:text-4xl font-bold font-sans text-white mb-2">
            Technology & Innovation
          </h4>
          <p className="text-gray-400 font-sans">Hand in glove — it makes wonders.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {strengths.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-start gap-4 p-6 border border-border bg-card/20 rounded-sm hover:border-primary/40 transition-colors group"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors mt-1">
                <s.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h5 className="text-white font-bold font-sans mb-1">{s.title}</h5>
                <p className="text-gray-400 font-sans text-sm leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
