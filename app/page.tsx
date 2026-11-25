// src/app/page.js

import CTASection from "./components/CTA";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import PortfolioSection from "./components/Portofolio";
import ServicesSection from "./components/Service";
import Testimonials from "./components/Testimonials";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#f5f5f3]">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <PortfolioSection />
        <Testimonials />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
