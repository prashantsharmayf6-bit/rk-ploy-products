import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Engineering & Industrial", "Electronics", "Automotive", "Consumer Products", "Healthcare", "Packaging"];

const products = [
  { id: 1, name: "Industrial Brackets & Housings", category: "Engineering & Industrial", img: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&q=80&w=800", desc: "High-strength moulded brackets and structural housings for engineering applications." },
  { id: 2, name: "Electronic Enclosures", category: "Electronics", img: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=800", desc: "Precision enclosures with tight tolerances for PCB and component protection." },
  { id: 3, name: "Telecom Component Parts", category: "Electronics", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800", desc: "Moulded telecom parts for switches, connectors, and junction assemblies." },
  { id: 4, name: "Automotive Trim & Fittings", category: "Automotive", img: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&q=80&w=800", desc: "Precision automotive interior and exterior plastic trim components." },
  { id: 5, name: "Consumer Product Components", category: "Consumer Products", img: "https://images.unsplash.com/photo-1611078502598-cb8680321a64?auto=format&fit=crop&q=80&w=800", desc: "Durable, aesthetically finished components for household and consumer goods." },
  { id: 6, name: "Medical-Grade Mouldings", category: "Healthcare", img: "https://images.unsplash.com/photo-1584308666744-24d5e4799564?auto=format&fit=crop&q=80&w=800", desc: "High-purity, dimensionally accurate plastic parts for healthcare applications." },
  { id: 7, name: "Protective Caps & Closures", category: "Packaging", img: "https://images.unsplash.com/photo-1627483298606-cf54c61779a9?auto=format&fit=crop&q=80&w=800", desc: "Custom caps, closures, and protective covers for industrial and consumer packaging." },
  { id: 8, name: "Injection Molds & Tooling", category: "Engineering & Industrial", img: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&q=80&w=800", desc: "In-house designed and built injection molds including hot runner and split mold configurations." },
  { id: 9, name: "Rigid Packaging Components", category: "Packaging", img: "https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?auto=format&fit=crop&q=80&w=800", desc: "Rigid plastic packaging inserts, trays, and structural packaging solutions." },
];

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState("All");
  const filtered = activeTab === "All" ? products : products.filter(p => p.category === activeTab);

  return (
    <section id="products" className="py-28 relative z-10" style={{ background: "linear-gradient(180deg, #060b14 0%, #03060d 100%)" }}>
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.3), transparent)" }} />

      <div className="container mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div>
            <div className="section-label mb-5">Our Products</div>
            <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              Moulded Plastic<br />
              <span className="text-white/40">Components</span>
            </h2>
          </div>
          <p className="body-text text-sm max-w-xs">
            Manufactured across all major plastic types and applications. From prototype to full production runs.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              data-testid={`filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              className="px-4 py-2 text-xs font-semibold rounded-sm transition-all duration-300"
              style={{
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "0.05em",
                background: activeTab === cat ? "hsl(196,100%,50%)" : "rgba(255,255,255,0.04)",
                color: activeTab === cat ? "#03060d" : "rgba(255,255,255,0.5)",
                border: activeTab === cat ? "1px solid hsl(196,100%,50%)" : "1px solid rgba(255,255,255,0.08)",
                boxShadow: activeTab === cat ? "0 0 20px rgba(0,212,255,0.3)" : "none",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence>
            {filtered.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
                data-testid={`card-product-${product.id}`}
                className="group relative h-72 rounded-sm overflow-hidden cursor-pointer"
                style={{ border: "1px solid rgba(255,255,255,0.06)" }}
              >
                {/* Image */}
                <img
                  src={product.img}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-110 filter grayscale group-hover:grayscale-[30%]"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 transition-opacity duration-500"
                  style={{ background: "linear-gradient(to top, rgba(3,6,13,0.97) 0%, rgba(3,6,13,0.6) 50%, rgba(3,6,13,0.1) 100%)" }} />

                {/* Hover highlight border */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none rounded-sm"
                  style={{ boxShadow: "inset 0 0 0 1px rgba(0,212,255,0.35)" }} />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end z-10">
                  <span className="text-[10px] uppercase tracking-widest mb-2 block transition-colors duration-300 group-hover:text-primary"
                    style={{ fontFamily: "'Rajdhani', monospace", color: "rgba(0,212,255,0.6)" }}>
                    {product.category}
                  </span>
                  <h4 className="text-white font-bold text-lg mb-2 leading-tight">{product.name}</h4>
                  <p className="text-sm leading-relaxed translate-y-3 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400"
                    style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.55)" }}>
                    {product.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="body-text mb-6 text-sm">Looking for a specific component? We manufacture across all plastic types and applications.</p>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            data-testid="button-enquire-products"
            className="px-8 py-3.5 font-bold text-sm rounded-sm transition-all duration-200 hover:scale-[1.02]"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              background: "rgba(0,212,255,0.08)",
              border: "1px solid rgba(0,212,255,0.25)",
              color: "hsl(196,100%,50%)",
            }}
          >
            Enquire Now
          </button>
        </div>

      </div>
    </section>
  );
}
