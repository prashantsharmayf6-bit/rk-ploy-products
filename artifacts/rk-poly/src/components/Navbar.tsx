import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    { name: "About", id: "about" },
    { name: "Process", id: "process" },
    { name: "Products", id: "products" },
    { name: "Infrastructure", id: "infrastructure" },
    { name: "Quality", id: "quality" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#03060d]/90 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_32px_rgba(0,0,0,0.6)] py-3"
          : "bg-transparent border-transparent py-5"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => scrollTo("hero")}
        >
          <div className="relative w-9 h-9 flex items-center justify-center">
            <div className="absolute inset-0 bg-primary rounded-sm glow-primary opacity-80 group-hover:opacity-100 transition-opacity" />
            <span className="relative text-[#03060d] font-bold text-lg leading-none" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>R</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-white font-bold text-base tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.01em" }}>
              RK POLY
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-primary/70" style={{ fontFamily: "'Rajdhani', monospace" }}>
              Products
            </span>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="px-4 py-2 text-sm font-medium text-white/60 hover:text-white transition-colors duration-200 rounded-sm hover:bg-white/5"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={() => scrollTo("contact")}
            data-testid="button-get-quote"
            className="ml-4 px-5 py-2 bg-primary text-[#03060d] font-bold text-sm rounded-sm glow-primary hover:bg-primary/90 transition-all duration-200"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Get Quote
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white/70 hover:text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#03060d]/95 backdrop-blur-xl border-b border-white/5 overflow-hidden"
          >
            <div className="container mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-left py-3 px-3 text-sm text-white/60 hover:text-white hover:bg-white/5 rounded-sm transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={() => scrollTo("contact")}
                className="mt-3 py-3 bg-primary text-[#03060d] font-bold text-sm rounded-sm"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Get Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
