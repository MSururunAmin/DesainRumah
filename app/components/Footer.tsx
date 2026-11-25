import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0a09] text-[#c7c5bc]">
      <div className="mx-auto max-w-[1440px] px-5 pb-6 pt-12 sm:px-8 sm:pt-14 lg:px-14">
        <div className="grid gap-10 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.7fr]">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center bg-[#dead30] text-[0.8rem] font-bold tracking-tighter text-[#0a0a09]">
                A.
              </span>
              <span className="text-[1.1rem] font-semibold tracking-[-0.045em]">
                ArchiHome
              </span>
            </a>
            <p className="mt-4 max-w-[290px] text-[0.8rem] leading-6 text-[#b2b0a7]">
              Studio desain arsitektur dan interior untuk ruang yang terasa
              personal.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[#d2b65f]">
              Mari terhubung
            </h2>
            <ul className="space-y-3 text-[0.78rem]">
              <li>
                <a
                  href="mailto:contact@archihome.com"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail size={14} strokeWidth={1.5} />
                  contact@archihome.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+6281234567890"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone size={14} strokeWidth={1.5} />
                  +62 812 3456 7890
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin size={14} strokeWidth={1.5} />
                Semarang, Indonesia
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[#d2b65f]">
              Ikuti perjalanan kami
            </h2>
            <div className="flex gap-2">
              {[
                {
                  href: "https://www.instagram.com/",
                  label: "Instagram",
                  icon: Instagram,
                },
                {
                  href: "https://www.facebook.com/?locale=id_ID",
                  label: "Facebook",
                  icon: Facebook,
                },
                {
                  href: "https://www.linkedin.com/",
                  label: "LinkedIn",
                  icon: Linkedin,
                },
              ].map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center border border-white/20 transition-colors hover:border-[#dead30] hover:text-[#dead30]"
                >
                  <Icon size={16} strokeWidth={1.5} />
                </a>
              ))}
              <a
                href="#home"
                aria-label="Kembali ke atas"
                className="ml-auto flex h-9 w-9 items-center justify-center bg-[#dead30] text-[#0a0a09] transition-colors hover:bg-white"
              >
                <ArrowUpRight size={17} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-5 text-[0.67rem] text-[#9f9e96] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ArchiHome. Hak cipta dilindungi.</p>
          <p>Dirancang dengan perhatian di Semarang.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
