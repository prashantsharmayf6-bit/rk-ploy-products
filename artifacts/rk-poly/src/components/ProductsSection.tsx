import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Industrial", "Automotive", "Electrical", "Medical", "Agriculture"];

const products = [
  { id: 1, name: "Aerospace Bracket", category: "Industrial", img: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&q=80&w=800", desc: "High-temperature resistant polymer bracket." },
  { id: 2, name: "Transmission Gear", category: "Automotive", img: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&q=80&w=800", desc: "Precision moulded transmission component." },
  { id: 3, name: "Circuit Housing", category: "Electrical", img: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=800", desc: "Flame-retardant industrial circuit housing." },
  { id: 4, name: "Syringe Plunger", category: "Medical", img: "https://images.unsplash.com/photo-1584308666744-24d5e4799564?auto=format&fit=crop&q=80&w=800", desc: "Medical-grade sterile polymer plunger." },
  { id: 5, name: "Irrigation Valve", category: "Agriculture", img: "https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&q=80&w=800", desc: "UV-resistant heavy-duty water valve." },
  { id: 6, name: "Motor Casing", category: "Industrial", img: "https://images.unsplash.com/photo-1611078502598-cb8680321a64?auto=format&fit=crop&q=80&w=800", desc: "Impact-resistant electric motor casing." },
];

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProducts = activeTab === "All" ? products : products.filter(p => p.category === activeTab);

  return (
    <section id="products" className="py-24 bg-background relative z-10 border-t border-border">
      <div className="container mx-auto px-4">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-sans font-semibold tracking-[0.2em] text-primary uppercase mb-4 flex items-center gap-4">
              <span className="w-12 h-[1px] bg-primary"></span>
              Our Output
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold font-sans text-white">
              Engineered <span className="text-gray-500">Components</span>
            </h3>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-sm text-sm font-sans font-semibold tracking-wider transition-all duration-300 border ${
                  activeTab === cat 
                    ? "bg-primary text-white border-primary shadow-[0_0_15px_rgba(14,165,233,0.3)]" 
                    : "bg-transparent text-gray-400 border-border hover:border-gray-500 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group perspective-1000"
              >
                <div className="relative h-80 rounded-sm overflow-hidden glass-panel border border-border group-hover:border-primary/50 transition-all duration-500 transform-gpu group-hover:rotate-y-2 group-hover:rotate-x-2">
                  <div className="absolute inset-0 bg-black/60 group-hover:bg-black/20 transition-colors duration-500 z-10" />
                  <img 
                    src={product.img} 
                    alt={product.name}
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                    <span className="text-primary font-mono text-xs mb-2 block tracking-widest">{product.category}</span>
                    <h4 className="text-xl font-bold font-sans text-white mb-2">{product.name}</h4>
                    <p className="text-gray-300 font-sans text-sm opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">{product.desc}</p>
                  </div>
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 z-30 pointer-events-none rounded-sm transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
