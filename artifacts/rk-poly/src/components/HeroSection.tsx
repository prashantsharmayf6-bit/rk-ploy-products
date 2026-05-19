import { motion } from "framer-motion";
import HeroScene from "./HeroScene";
import { Button } from "./ui/button";
import { ChevronRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <HeroScene />

      <div className="relative z-10 container mx-auto px-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="max-w-4xl"
        >
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-md">
            <span className="text-primary text-sm font-semibold tracking-wider uppercase tracking-[0.2em]">
              Precision Injection Moulding — Coimbatore, India
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-sans tracking-tight leading-[1.1] mb-6 text-white drop-shadow-lg">
            Anything &amp; Everything<br />
            <span className="text-gradient">in Plastics.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed font-sans border-l-2 border-primary pl-4">
            RK Poly Products has been one of the leading manufacturers and suppliers of moulded plastic components for two decades — engineering precision parts for industries across India and beyond.
          </p>

          <div className="flex flex-wrap gap-4 pointer-events-auto">
            <Button
              size="lg"
              data-testid="button-explore-products"
              className="bg-primary hover:bg-primary/90 text-white border-0 shadow-[0_0_20px_rgba(14,165,233,0.4)] transition-all duration-300 rounded-sm font-sans font-semibold tracking-wide"
              onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
            >
              Explore Products <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              data-testid="button-contact-hero"
              className="border-gray-500 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm rounded-sm font-sans font-semibold tracking-wide"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Enquire Now
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-auto cursor-pointer"
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <span className="text-xs text-gray-400 uppercase tracking-widest font-sans font-semibold">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-8 h-12 rounded-full border-2 border-gray-600 flex justify-center p-1"
        >
          <motion.div className="w-1.5 h-3 bg-primary rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
