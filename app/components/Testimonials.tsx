// src/components/Testimonials.tsx

import React from "react";
import StarRating from "./StarRating"; // Import komponen bintang kita
import Image from "next/image";

const testimonialsData = [
  {
    id: 1,
    name: "Budi Santoso",
    title: "Pemilik Rumah, Semarang",
    quote:
      "Hasilnya melebihi ekspektasi! Tim ArchiHome sangat profesional dan detail. Rumah impian kami benar-benar terwujud.",
    rating: 5,
    avatar: "/Image/budi.jpg",
  },
  {
    id: 2,
    name: "Citra Lestari",
    title: "Pengusaha Kafe",
    quote:
      "Desain interior kafenya keren banget! Pengunjung jadi betah dan omzet meningkat. Prosesnya juga cepat dan komunikatif.",
    rating: 4.5,
    avatar: "/Image/citra.jpg",
  },
  {
    id: 3,
    name: "Ahmad Yudha",
    title: "Keluarga Muda",
    quote:
      "Sangat direkomendasikan. Mereka bisa menerjemahkan keinginan kami yang abstrak menjadi desain yang fungsional dan indah.",
    rating: 5,
    avatar: "/Image/yudha.jpg",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="py-24 bg-gradient-to-br from-white via-slate-50 to-emerald-50 animate-fade-in-up"
    >
      <div className="container mx-auto text-center px-6">
        <h3 className="text-4xl font-bold mb-4 text-slate-800 animate-fade-in">
          Apa Kata Klien Kami
        </h3>
        <p className="text-slate-600 mb-16 max-w-3xl mx-auto text-lg animate-fade-in-delay">
          Kepercayaan dan kepuasan klien adalah prioritas utama kami.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonialsData.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="group bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up border border-slate-100"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex-grow mb-6">
                <p className="text-slate-700 italic text-lg leading-relaxed">
                  "{testimonial.quote}"
                </p>
              </div>
              <div className="flex items-center">
                <div className="relative mr-4">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={64}
                    height={64}
                    className="rounded-full border-4 border-emerald-100 group-hover:border-emerald-200 transition-colors duration-300"
                  />
                  <div className="absolute inset-0 rounded-full bg-emerald-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-slate-900 text-lg">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-slate-500 mb-2">
                    {testimonial.title}
                  </p>
                  <StarRating rating={testimonial.rating} className="mt-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
