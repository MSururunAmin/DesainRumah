import React from "react";
import { Building, Home, Dices } from "lucide-react";

const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="py-24 bg-gradient-to-br from-slate-50 via-white to-emerald-50 animate-fade-in-up"
    >
      <div className="container mx-auto text-center px-6">
        <h3 className="text-4xl font-bold mb-4 text-slate-800 animate-fade-in">
          Layanan Kami
        </h3>
        <p className="text-slate-600 mb-16 max-w-3xl mx-auto text-lg animate-fade-in-delay">
          Kami menyediakan solusi desain lengkap dari konsep hingga visualisasi
          akhir.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="group bg-white p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up border border-slate-100">
            <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
              <Building className="mx-auto h-16 w-16 text-emerald-600" />
            </div>
            <h4 className="text-2xl font-semibold mb-4 text-slate-800 group-hover:text-emerald-600 transition-colors duration-300">
              Desain Arsitektur
            </h4>
            <p className="text-slate-600 leading-relaxed">
              Perancangan bangunan dari denah, tampak, hingga gambar kerja
              detail.
            </p>
          </div>
          <div
            className="group bg-white p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up border border-slate-100"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
              <Home className="mx-auto h-16 w-16 text-emerald-600" />
            </div>
            <h4 className="text-2xl font-semibold mb-4 text-slate-800 group-hover:text-emerald-600 transition-colors duration-300">
              Desain Interior
            </h4>
            <p className="text-slate-600 leading-relaxed">
              Menciptakan ruang interior yang nyaman, fungsional, dan sesuai
              gaya Anda.
            </p>
          </div>
          <div
            className="group bg-white p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up border border-slate-100"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
              <Dices className="mx-auto h-16 w-16 text-emerald-600" />
            </div>
            <h4 className="text-2xl font-semibold mb-4 text-slate-800 group-hover:text-emerald-600 transition-colors duration-300">
              Visualisasi 3D
            </h4>
            <p className="text-slate-600 leading-relaxed">
              Gambar dan animasi 3D realistis untuk melihat hasil akhir sebelum
              dibangun.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
