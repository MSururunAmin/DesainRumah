import React from "react";

const HeroSection: React.FC = () => {
  return (
    <section
      className="relative h-[75vh] md:h-[100vh] bg-cover bg-center text-white overflow-hidden"
      style={{ backgroundImage: "url('/Image/rumah1.jpeg')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <div className="animate-fade-in">
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-shadow-lg animate-fade-in-up">
            Mewujudkan Hunian Impian Anda
          </h2>
          <p className="text-xl md:text-2xl max-w-3xl mb-8 text-gray-200 animate-fade-in-delay leading-relaxed">
            Desain arsitektur dan interior profesional yang fungsional, estetis,
            dan penuh inspirasi untuk kehidupan modern.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#portfolio"
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-10 py-4 rounded-full text-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
            >
              Lihat Proyek Kami
            </a>
            <a
              href="#contact"
              className="border-2 border-white text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
