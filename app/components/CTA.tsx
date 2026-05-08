import React from "react";
import { MessageCircle } from "lucide-react";

const CTASection: React.FC = () => {
  return (
    <section
      id="contact"
      className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 text-white relative overflow-hidden animate-fade-in-up"
    >
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="container mx-auto text-center py-24 px-6 relative z-10">
        <h3 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">
          Siap Memulai Proyek Anda?
        </h3>
        <p className="max-w-2xl mx-auto mb-10 text-lg md:text-xl animate-fade-in-delay leading-relaxed">
          Hubungi kami untuk konsultasi gratis dan mari kita wujudkan rumah
          impian Anda bersama.
        </p>
        <a
          href="https://wa.me/6281234567890?text=Halo%20ArchiHome,%20saya%20tertarik%20untuk%20konsultasi%20desain%20rumah."
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center bg-white text-emerald-700 px-10 py-4 rounded-full text-lg font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-50 transform animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          <MessageCircle className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
          Konsultasi via WhatsApp
        </a>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white/10 to-transparent"></div>
    </section>
  );
};

export default CTASection;
