import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProcessSection from "@/components/ProcessSection";
import ProductsSection from "@/components/ProductsSection";
import InfrastructureSection from "@/components/InfrastructureSection";
import QualitySection from "@/components/QualitySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-background text-foreground min-h-screen font-sans">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProcessSection />
      <ProductsSection />
      <InfrastructureSection />
      <QualitySection />
      <ContactSection />
      <Footer />
    </main>
  );
}
