"use client";

import { Menu, MoveUpRight, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "#services", label: "Layanan" },
  { href: "#portfolio", label: "Karya" },
  { href: "#testimonials", label: "Cerita klien" },
  { href: "#faq", label: "FAQ" },
];

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/20 bg-[#0a0a09]/15 text-white backdrop-blur-[2px]">
      <div className="mx-auto flex h-[4.75rem] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[5.5rem] lg:px-14">
        <a
          href="#home"
          className="flex items-center gap-2.5 text-white"
          aria-label="ArchiHome — beranda"
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex h-8 w-8 items-center justify-center bg-[#dead30] text-[0.8rem] font-bold tracking-tighter text-[#0a0a09]">
            A.
          </span>
          <span className="text-[1.05rem] font-semibold tracking-[-0.045em]">
            ArchiHome
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.74rem] font-medium text-white/85 transition-colors hover:text-[#dead30]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-2 bg-[#dead30] px-5 py-3 text-[0.74rem] font-semibold text-[#0a0a09] transition-colors hover:bg-[#f1c84f] sm:inline-flex"
          >
            Mulai diskusi <MoveUpRight size={14} strokeWidth={1.8} />
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center text-white md:hidden"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi seluler"
          className="border-t border-white/15 bg-[#0a0a09] px-5 pb-5 pt-2 text-white md:hidden"
        >
          {links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between border-b border-white/15 py-3.5 text-sm text-white"
            >
              <span>{link.label}</span>
              <span className="text-[0.65rem] text-[#dead30]">
                0{index + 1}
              </span>
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex items-center justify-center gap-2 bg-[#dead30] px-5 py-3.5 text-sm font-semibold text-[#0a0a09]"
          >
            Mulai diskusi <MoveUpRight size={15} strokeWidth={1.8} />
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
