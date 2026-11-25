import Image from "next/image";
import { MoveUpRight } from "lucide-react";

interface PortfolioItem {
  id: number;
  src: string;
  alt: string;
  title: string;
  category: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    src: "/Image/rumah1.jpeg",
    alt: "Rumah modern dengan komposisi material yang hangat",
    title: "Rumah untuk bertumbuh",
    category: "Arsitektur · Hunian",
  },
  {
    id: 2,
    src: "/Image/modern.jpg",
    alt: "Interior modern dengan suasana yang tenang",
    title: "Ruang yang lapang",
    category: "Interior · Hunian",
  },
  {
    id: 3,
    src: "/Image/klasik.jpg",
    alt: "Fasad rumah bergaya klasik",
    title: "Klasik dengan sentuhan baru",
    category: "Arsitektur · Hunian",
  },
  {
    id: 4,
    src: "/Image/dapur.jpg",
    alt: "Dapur fungsional dengan detail yang rapi",
    title: "Ritual di dapur",
    category: "Interior · Dapur",
  },
  {
    id: 5,
    src: "/Image/taman.jpg",
    alt: "Taman hijau sebagai ruang santai di rumah",
    title: "Sedikit lebih dekat dengan alam",
    category: "Lanskap · Hunian",
  },
  {
    id: 6,
    src: "/Image/kerja.jpg",
    alt: "Ruang kerja dengan suasana yang nyaman",
    title: "Fokus, dengan nyaman",
    category: "Interior · Ruang kerja",
  },
];

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="bg-[#f5f5f3]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
        <div className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-5">Pilihan karya</p>
            <h2 className="display-font text-4xl uppercase leading-none text-[#0a0a09] sm:text-5xl">
              Dibuat dengan rasa.
            </h2>
          </div>
          <p className="max-w-[340px] text-sm leading-6 text-[#65655f] sm:text-right">
            Setiap ruang punya ceritanya sendiri. Ini beberapa yang telah kami
            bantu wujudkan.
          </p>
        </div>

        <div className="portfolio-grid">
          {portfolioItems.map((item, index) => (
            <article key={item.id} className="portfolio-item group">
              <div className="portfolio-image relative overflow-hidden bg-[#e1ded4]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
                <span className="absolute left-4 top-4 bg-[#f5f5f3]/90 px-2.5 py-1.5 text-[0.62rem] font-medium tracking-wide text-[#303029] backdrop-blur-sm">
                  0{index + 1}
                </span>
                <a
                  href="#contact"
                  aria-label={`Diskusikan proyek seperti ${item.title}`}
                  className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center bg-[#dead30] text-[#0a0a09] opacity-0 transition-all duration-300 hover:bg-white group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100"
                >
                  <MoveUpRight size={17} strokeWidth={1.6} />
                </a>
              </div>
              <div className="flex items-start justify-between gap-4 pt-3.5">
                <div>
                  <h3 className="text-[0.94rem] font-medium tracking-[-0.025em] text-[#0a0a09]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[0.67rem] tracking-wide text-[#777d72]">
                    {item.category}
                  </p>
                </div>
                <span className="pt-1 text-[0.62rem] text-[#8b9086]">
                  ARCHIHOME
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
