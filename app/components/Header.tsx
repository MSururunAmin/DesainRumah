"use client";
import React from "react";

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-slate-200/50 shadow-lg animate-fade-in-down">
      <div className="container mx-auto flex items-center justify-between px-6 py-5 md:py-6">
        <a
          href="#"
          className="text-3xl font-bold tracking-wide text-slate-900 transition-all duration-300 hover:text-emerald-600 hover:scale-105 transform"
        >
          ArchiHome
        </a>
        <nav className="hidden md:flex items-center gap-12 text-sm font-medium text-slate-700">
          <a
            href="#services"
            className="relative transition-all duration-300 hover:text-emerald-600 hover:scale-105 transform before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-emerald-600 before:transition-all before:duration-300 hover:before:w-full"
          >
            Layanan
          </a>
          <a
            href="#portfolio"
            className="relative transition-all duration-300 hover:text-emerald-600 hover:scale-105 transform before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-emerald-600 before:transition-all before:duration-300 hover:before:w-full"
          >
            Portofolio
          </a>
          <a
            href="#faq"
            className="relative transition-all duration-300 hover:text-emerald-600 hover:scale-105 transform before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-emerald-600 before:transition-all before:duration-300 hover:before:w-full"
          >
            FAQ
          </a>
          <a
            href="#contact"
            className="relative transition-all duration-300 hover:text-emerald-600 hover:scale-105 transform before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-emerald-600 before:transition-all before:duration-300 hover:before:w-full"
          >
            Kontak
          </a>
        </nav>
        <a
          href="#contact"
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:from-emerald-600 hover:to-emerald-700 transform"
        >
          Hubungi Kami
        </a>
      </div>
    </header>
  );
};

export default Header;
