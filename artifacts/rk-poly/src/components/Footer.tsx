import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#020406] border-t border-border pt-16 pb-8 relative z-10">
      <div className="container mx-auto px-4">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-border/50 pb-12">
          
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-sm">
                <span className="text-white font-bold font-sans text-xl leading-none">R</span>
              </div>
              <span className="text-xl font-bold font-sans tracking-tight text-white">
                RK <span className="text-gray-400">POLY</span>
              </span>
            </div>
            <p className="text-gray-400 font-sans text-sm max-w-sm leading-relaxed">
              Engineering precision injection moulded components for global industries. Setting the benchmark for manufacturing excellence.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold font-sans mb-4 tracking-wider uppercase text-sm">Navigation</h4>
            <ul className="space-y-2">
              {['About', 'Process', 'Products', 'Infrastructure', 'Quality'].map(item => (
                <li key={item}>
                  <button 
                    onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-gray-400 hover:text-primary transition-colors font-sans text-sm"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold font-sans mb-4 tracking-wider uppercase text-sm">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors font-sans text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors font-sans text-sm">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors font-sans text-sm">ISO Certificates</a></li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 font-sans text-xs">
            &copy; {new Date().getFullYear()} RK Poly Products. All rights reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="w-10 h-10 border border-border rounded-sm flex items-center justify-center text-gray-400 hover:text-white hover:bg-card hover:border-primary transition-all group"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
