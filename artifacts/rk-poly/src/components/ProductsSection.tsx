import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Engineering & Industrial", "Electronics", "Automotive", "Consumer Products", "Healthcare", "Packaging"];

const products = [
  {
    id: 1,
    name: "Industrial Brackets & Housings",
    category: "Engineering & Industrial",
    img: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&q=80&w=800",
    desc: "High-strength moulded brackets and structural housings for engineering applications.",
  },
  {
    id: 2,
    name: "Electronic Enclosures",
    category: "Electronics",
    img: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=800",
    desc: "Precision electronic enclosures with tight tolerances for PCB and component protection.",
  },
  {
    id: 3,
    name: "Telecom Component Parts",
    category: "Electronics",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    desc: "Moulded telecom parts for switches, connectors, and junction assemblies.",
  },
  {
    id: 4,
    name: "Automotive Trim & Fittings",
    category: "Automotive",
    img: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&q=80&w=800",
    desc: "Precision automotive interior and exterior plastic trim components.",
  },
  {
    id: 5,
    name: "Consumer Product Components",
    category: "Consumer Products",
    img: "https://images.unsplash.com/photo-1611078502598-cb8680321a64?auto=format&fit=crop&q=80&w=800",
    desc: "Durable, aesthetically finished components for household and consumer goods.",
  },
  {
    id: 6,
    name: "Medical-Grade Mouldings",
    category: "Healthcare",
    img: "https://images.unsplash.com/photo-1584308666744-24d5e4799564?auto=format&fit=crop&q=80&w=800",
    desc: "High-purity, dimensionally accurate plastic parts for healthcare applications.",
  },
  {
    id: 7,
    name: "Protective Caps & Closures",
    category: "Packaging",
    img: "https://images.unsplash.com/photo-1627483298606-cf54c61779a9?auto=format&fit=crop&q=80&w=800",
    desc: "Custom caps, closures, and protective covers for industrial and consumer packaging.",
  },
  {
    id: 8,
    name: "Injection Molds & Tooling",
    category: "Engineering & Industrial",
    img: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&q=80&w=800",
    desc: "In-house designed and built injection molds including hot runner and split mold configurations.",
  },
  {
    id: 9,
    name: "Packaging Components",
    category: "Packaging",
    img: "https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?auto=format&fit=crop&q=80&w=800",
    desc: "Rigid plastic packaging inserts, trays, and structural packaging solutions.",
  },
];

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProducts = activeTab === "All" ? products : products.filter(p => p.category === activeTab);

  return (
    <section id="products" className="py-24 bg-background relative z-10 border-t border-border">
      <div className="container mx-auto px-4">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-sans font-semibold tracking-[0.2em] text-primary uppercase mb-4 flex items-center gap-4">
              <span className="w-12 h-[1px] bg-primary"></span>
              Our Products
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold font-sans text-white">
              Moulded Plastic <span className="text-gray-500">Components</span>
            </h3>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              data-testid={`filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              className={`px-4 py-2 rounded-sm text-xs font-sans font-semibold tracking-wider transition-all duration-300 border ${
                activeTab === cat
                  ? "bg-primary text-white border-primary shadow-[0_0_15px_rgba(14,165,233,0.3)]"
                  : "bg-transparent text-gray-400 border-border hover:border-gray-500 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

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
                data-testid={`card-product-${product.id}`}
              >
                <div className="relative h-80 rounded-sm overflow-hidden glass-panel border border-border group-hover:border-primary/50 transition-all duration-500 transform-gpu group-hover:scale-[1.02]">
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 font-sans mb-6">Looking for a specific component? We manufacture across all plastic types and applications.</p>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3 border border-primary text-primary hover:bg-primary hover:text-white rounded-sm font-sans font-bold tracking-wide transition-all duration-300"
            data-testid="button-enquire-products"
          >
            Enquire Now
          </button>
        </motion.div>

      </div>
    </section>
  );
}
