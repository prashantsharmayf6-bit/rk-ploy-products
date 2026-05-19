import { ArrowUp, Phone, Mail, MapPin } from "lucide-react";

const navLinks = ["About", "Process", "Products", "Infrastructure", "Quality", "Contact"];
const capabilities = ["Injection Moulding", "Tool Development", "Product Development"];
const industries = ["Engineering & Industrial", "Electronics", "Automotive", "Healthcare", "Packaging", "Consumer Products"];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollTo = (id: string) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-[#020406] border-t border-border pt-16 pb-8 relative z-10">
      <div className="container mx-auto px-4">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 border-b border-border/50 pb-12">

          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-sm shadow-[0_0_15px_rgba(14,165,233,0.4)]">
                <span className="text-white font-bold font-sans text-xl leading-none">R</span>
              </div>
              <span className="text-xl font-bold font-sans tracking-tight text-white">
                RK <span className="text-gray-400">POLY</span>
              </span>
            </div>
            <p className="text-gray-400 font-sans text-sm leading-relaxed mb-6">
              Anything &amp; Everything in Plastics. Two decades of precision injection moulding excellence from Coimbatore, India.
            </p>
            <div className="space-y-2 text-sm font-sans text-gray-500">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span>240/A1, Dr. Abdul Kalam Nagar, Thadagam Road, Coimbatore — 641108</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="tel:+914222977888" className="hover:text-primary transition-colors">+91 422 2977888</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="tel:+919366613603" className="hover:text-primary transition-colors">+91 93666 13603</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="mailto:admin@rkpolyproducts.com" className="hover:text-primary transition-colors">admin@rkpolyproducts.com</a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold font-sans mb-4 tracking-wider uppercase text-sm">Navigation</h4>
            <ul className="space-y-2">
              {navLinks.map(item => (
                <li key={item}>
                  <button
                    onClick={() => scrollTo(item)}
                    className="text-gray-400 hover:text-primary transition-colors font-sans text-sm"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold font-sans mb-4 tracking-wider uppercase text-sm">Capabilities</h4>
            <ul className="space-y-2">
              {capabilities.map(item => (
                <li key={item}>
                  <button
                    onClick={() => scrollTo("process")}
                    className="text-gray-400 hover:text-primary transition-colors font-sans text-sm text-left"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold font-sans mb-4 tracking-wider uppercase text-sm">Industries</h4>
            <ul className="space-y-2">
              {industries.map(item => (
                <li key={item}>
                  <span className="text-gray-500 font-sans text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 font-sans text-xs">
            &copy; {new Date().getFullYear()} RK Poly Products. All rights reserved. Coimbatore, Tamilnadu, India.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 border border-border rounded-sm flex items-center justify-center text-gray-400 hover:text-white hover:bg-card hover:border-primary transition-all group"
            data-testid="button-scroll-top"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
