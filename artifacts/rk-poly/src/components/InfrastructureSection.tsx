import { motion } from "framer-motion";
import { Activity, Cpu, Power, Server, Wrench, Layers } from "lucide-react";

const metrics = [
  { id: "01", label: "Production", value: "24/7", unit: "Active", icon: Activity, desc: "Continuous operations to meet tight delivery schedules across every order." },
  { id: "02", label: "Moulding Machines", value: "Multiple", unit: "Units", icon: Cpu, desc: "Fleet of machines spanning multiple tonnage ranges for varied component sizes." },
  { id: "03", label: "Clamping Force", value: "Variable", unit: "Tons", icon: Power, desc: "Capable of handling small precision parts to large structural components." },
  { id: "04", label: "Facility", value: "Extensive", unit: "Sq Ft", icon: Server, desc: "Spacious, well-organised production floor designed for high-volume bulk output." },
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
    <section id="infrastructure" className="py-28 relative z-10 overflow-hidden" style={{ background: "linear-gradient(180deg, #03060d 0%, #04080f 100%)" }}>

      {/* Background scanline */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.15]"
        style={{ backgroundImage: "linear-gradient(transparent 50%, rgba(0,0,0,0.6) 50%)", backgroundSize: "100% 3px" }} />
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-label justify-center mb-5" style={{ justifyContent: "center" }}>
            <span className="w-8 h-px bg-primary flex-shrink-0" />
            Infrastructure
            <span className="w-8 h-px bg-primary flex-shrink-0" />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Extensive Industry<br /><span className="text-gradient">Knowledge</span>
          </h2>
          <p className="body-text">
            Our infrastructure facilities help us manufacture product ranges in bulk within short, stipulated timeframes — as per the exact specifications given by our customers.
          </p>
        </div>

        {/* Metrics grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {metrics.map((m, idx) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative p-6 rounded-sm overflow-hidden group hover-card"
              style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              {/* Big icon bg */}
              <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <m.icon className="w-28 h-28 text-primary" />
              </div>
              <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "linear-gradient(90deg, transparent, #00d4ff50, transparent)" }} />

              <div className="relative z-10">
                <div className="flex justify-between items-center mb-6 pb-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <span className="text-xs" style={{ fontFamily: "'Rajdhani', monospace", color: "rgba(0,212,255,0.6)", letterSpacing: "0.15em" }}>SYS.{m.id}</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                </div>
                <div className="text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "'Rajdhani', monospace", color: "rgba(255,255,255,0.35)" }}>{m.label}</div>
                <div className="flex items-baseline gap-1.5 mb-4">
                  <span className="num-display text-3xl font-bold text-white">{m.value}</span>
                  <span className="text-xs" style={{ fontFamily: "'Rajdhani', monospace", color: "rgba(0,212,255,0.6)" }}>{m.unit}</span>
                </div>
                <p className="text-xs leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.35)" }}>{m.desc}</p>
              </div>

              <div className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-700 ease-out"
                style={{ background: "linear-gradient(90deg, #00d4ff, #0077aa)" }} />
            </motion.div>
          ))}
        </div>

        {/* Strengths */}
        <div className="mb-10">
          <div className="section-label mb-5">Our Unique Strengths</div>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-1">Technology &amp; Innovation</h3>
          <p className="body-text text-sm">Hand in glove — it makes wonders.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {strengths.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-start gap-4 p-5 rounded-sm hover-card"
              style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.18)" }}>
                <s.icon className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h5 className="text-white font-semibold mb-1.5 text-sm">{s.title}</h5>
                <p className="text-xs leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.4)" }}>{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
