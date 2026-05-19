import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { name: "About", id: "about" },
    { name: "Process", id: "process" },
    { name: "Products", id: "products" },
    { name: "Infrastructure", id: "infrastructure" },
    { name: "Quality", id: "quality" },
  ];

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled ? 'bg-background/80 backdrop-blur-lg border-border shadow-lg py-3' : 'bg-transparent border-transparent py-5'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('hero')}>
          <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-sm shadow-[0_0_15px_rgba(14,165,233,0.5)]">
            <span className="text-white font-bold font-sans text-xl leading-none">R</span>
          </div>
          <span className="text-xl font-bold font-sans tracking-tight text-white">
            RK <span className="text-gray-400">POLY</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="text-sm font-sans font-semibold tracking-wide text-gray-300 hover:text-primary transition-colors"
            >
              {link.name}
            </button>
          ))}
          <Button 
            className="bg-primary/20 text-primary hover:bg-primary hover:text-white border border-primary/50 font-sans font-semibold rounded-sm ml-4"
            onClick={() => scrollTo('contact')}
          >
            Get Quote
          </Button>
        </nav>

        <button 
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-left py-2 text-sm font-sans font-semibold tracking-wide text-gray-300 hover:text-primary transition-colors"
                >
                  {link.name}
                </button>
              ))}
              <Button 
                className="bg-primary/20 text-primary hover:bg-primary hover:text-white border border-primary/50 font-sans font-semibold w-full mt-2"
                onClick={() => scrollTo('contact')}
              >
                Get Quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
