import { ArrowUp, Phone, Mail, MapPin } from "lucide-react";

const navLinks = ["About", "Process", "Products", "Infrastructure", "Quality", "Contact"];
const capabilities = ["Injection Moulding", "Tool Development", "Product Development"];
const industries = ["Engineering & Industrial", "Electronics", "Automotive", "Healthcare", "Packaging", "Consumer Products"];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollTo = (id: string) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="relative z-10 pt-16 pb-8" style={{ background: "#020509", borderTop: "1px solid rgba(255,255,255,0.05)" }}>

      {/* Top glow accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.4), transparent)" }} />

      <div className="container mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 pb-12" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5 cursor-pointer" onClick={scrollToTop}>
              <div className="relative w-8 h-8 flex items-center justify-center">
                <div className="absolute inset-0 bg-primary rounded-sm" style={{ boxShadow: "0 0 12px rgba(0,212,255,0.4)" }} />
                <span className="relative font-bold text-[#03060d] text-base" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>R</span>
              </div>
              <div className="leading-none">
                <div className="text-white font-bold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>RK POLY</div>
                <div className="text-[9px] tracking-[0.2em] uppercase" style={{ fontFamily: "'Rajdhani', monospace", color: "rgba(0,212,255,0.6)" }}>Products</div>
              </div>
            </div>
            <p className="text-xs leading-relaxed mb-5" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.35)" }}>
              Anything &amp; Everything in Plastics. Two decades of precision injection moulding excellence from Coimbatore, India.
            </p>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-xs leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.3)" }}>
                  240/A1, Dr. Abdul Kalam Nagar, Thadagam Road, Coimbatore — 641108
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <a href="tel:+914222977888" className="text-xs transition-colors hover:text-primary" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.3)" }}>+91 422 2977888</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <a href="tel:+919366613603" className="text-xs transition-colors hover:text-primary" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.3)" }}>+91 93666 13603</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <a href="mailto:admin@rkpolyproducts.com" className="text-xs transition-colors hover:text-primary" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.3)" }}>admin@rkpolyproducts.com</a>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ fontFamily: "'Rajdhani', monospace", color: "rgba(255,255,255,0.5)" }}>Navigation</h4>
            <ul className="space-y-2.5">
              {navLinks.map(item => (
                <li key={item}>
                  <button onClick={() => scrollTo(item)} className="text-xs transition-colors hover:text-primary" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.3)" }}>
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ fontFamily: "'Rajdhani', monospace", color: "rgba(255,255,255,0.5)" }}>Capabilities</h4>
            <ul className="space-y-2.5">
              {capabilities.map(item => (
                <li key={item}>
                  <button onClick={() => scrollTo("process")} className="text-xs transition-colors hover:text-primary text-left" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.3)" }}>
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ fontFamily: "'Rajdhani', monospace", color: "rgba(255,255,255,0.5)" }}>Industries</h4>
            <ul className="space-y-2.5">
              {industries.map(item => (
                <li key={item} className="text-xs" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.25)" }}>{item}</li>
              ))}
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.2)" }}>
            &copy; {new Date().getFullYear()} RK Poly Products. All rights reserved. Coimbatore, Tamilnadu, India.
          </p>
          <button
            onClick={scrollToTop}
            data-testid="button-scroll-top"
            aria-label="Back to top"
            className="w-9 h-9 rounded-sm flex items-center justify-center transition-all duration-200 hover:scale-110 group"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <ArrowUp className="w-4 h-4 text-white/30 group-hover:text-primary group-hover:-translate-y-0.5 transition-all" />
          </button>
        </div>

      </div>
    </footer>
  );
}
