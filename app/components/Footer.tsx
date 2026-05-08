import React from "react";
// Tambahkan ikon untuk media sosial
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-400 py-16 animate-fade-in-up">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left px-6">
        {/* Kolom 1: Tentang Perusahaan */}
        <div className="animate-fade-in-up">
          <h4 className="text-2xl font-bold text-white mb-6">ArchiHome</h4>
          <p className="text-sm leading-relaxed">
            Jasa desain arsitektur dan interior profesional untuk hunian impian
            Anda.
          </p>
        </div>

        {/* Kolom 2: Info Kontak Interaktif */}
        <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <h4 className="text-2xl font-bold text-white mb-6">Hubungi Kami</h4>
          <ul className="space-y-4">
            <li className="flex items-center justify-center md:justify-start group">
              <Mail className="mr-4 h-6 w-6 text-emerald-400 group-hover:text-emerald-300 transition-colors duration-300" />
              <a
                href="mailto:contact@archihome.com"
                className="hover:text-white transition-all duration-300 hover:scale-105 transform"
              >
                contact@archihome.com
              </a>
            </li>
            <li className="flex items-center justify-center md:justify-start group">
              <Phone className="mr-4 h-6 w-6 text-emerald-400 group-hover:text-emerald-300 transition-colors duration-300" />
              <a
                href="tel:+6281234567890"
                className="hover:text-white transition-all duration-300 hover:scale-105 transform"
              >
                +62 812 3456 7890
              </a>
            </li>
            <li className="flex items-center justify-center md:justify-start group">
              <MapPin className="mr-4 h-6 w-6 text-emerald-400 group-hover:text-emerald-300 transition-colors duration-300" />
              <span className="hover:text-white transition-colors duration-300">
                Semarang, Indonesia
              </span>
            </li>
          </ul>
        </div>

        {/* Kolom 3: Media Sosial dengan Ikon */}
        <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <h4 className="text-2xl font-bold text-white mb-6">Ikuti Kami</h4>
          <div className="flex space-x-6 justify-center md:justify-start">
            <a
              href="https://www.facebook.com/?locale=id_ID"
              aria-label="Facebook"
              className="text-slate-400 hover:text-white hover:scale-125 transform transition-all duration-300 p-2 rounded-full hover:bg-slate-700"
            >
              <Facebook size={28} />
            </a>
            <a
              href="https://www.instagram.com/"
              aria-label="Instagram"
              className="text-slate-400 hover:text-white hover:scale-125 transform transition-all duration-300 p-2 rounded-full hover:bg-slate-700"
            >
              <Instagram size={28} />
            </a>
            <a
              href="https://www.linkedin.com/"
              aria-label="LinkedIn"
              className="text-slate-400 hover:text-white hover:scale-125 transform transition-all duration-300 p-2 rounded-full hover:bg-slate-700"
            >
              <Linkedin size={28} />
            </a>
          </div>
        </div>
      </div>

      {/* Garis Pemisah dan Copyright */}
      <div
        className="text-center text-slate-500 mt-12 pt-8 border-t border-slate-700/50 animate-fade-in-up"
        style={{ animationDelay: "0.3s" }}
      >
        <p className="text-sm">
          &copy; {new Date().getFullYear()} ArchiHome. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
