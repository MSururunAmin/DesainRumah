// src/components/Portfolio.tsx

import React from "react";
import Image from "next/image";

// Tipe data untuk item portofolio (seperti saran sebelumnya, ini lebih baik)
interface PortfolioItem {
  id: number;
  src: string;
  alt: string;
}

const portfolioItems: PortfolioItem[] = [
  { id: 1, src: "/Image/rumah1.jpeg", alt: "Desain Rumah Minimalis" },
  { id: 2, src: "/Image/modern.jpg", alt: "Interior Modern" },
  { id: 3, src: "/Image/klasik.jpg", alt: "Fasad Klasik" },
  { id: 4, src: "/Image/dapur.jpg", alt: "Renovasi Dapur" },
  { id: 5, src: "/Image/taman.jpg", alt: "Taman Belakang" },
  { id: 6, src: "/Image/kerja.jpg", alt: "Ruang Kerja" },
];

const Portfolio: React.FC = () => {
  return (
    <section
      id="portfolio"
      className="py-24 bg-gradient-to-b from-slate-50 to-white animate-fade-in-up"
    >
      <div className="container mx-auto text-center px-6">
        <h3 className="text-4xl font-bold mb-4 text-slate-800 animate-fade-in">
          Portofolio Proyek
        </h3>
        <p className="text-slate-600 mb-16 max-w-3xl mx-auto text-lg animate-fade-in-delay">
          Beberapa karya terbaik yang telah kami selesaikan untuk klien kami.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-xl shadow-xl hover:shadow-2xl transition-all duration-500 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative w-full h-72 md:h-80 lg:h-96">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                <h4 className="font-semibold text-xl mb-2">{item.alt}</h4>
                <p className="text-sm opacity-90">
                  Klik untuk detail lebih lanjut
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
