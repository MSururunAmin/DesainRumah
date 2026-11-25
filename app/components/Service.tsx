import { Box, Building2, House } from "lucide-react";

const services = [
  {
    number: "01",
    icon: Building2,
    title: "Arsitektur",
    description:
      "Dari denah hingga gambar kerja, setiap keputusan desain punya alasan dan tujuan.",
  },
  {
    number: "02",
    icon: House,
    title: "Interior",
    description:
      "Ruang yang menyatukan fungsi, cahaya, dan material dengan cara hidup Anda.",
  },
  {
    number: "03",
    icon: Box,
    title: "Visualisasi 3D",
    description:
      "Lihat dan rasakan rancangan lebih awal sebelum proses pembangunan dimulai.",
  },
];

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="bg-[#f5f5f3]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <p className="eyebrow mb-5">Apa yang kami kerjakan</p>
            <h2 className="display-font max-w-lg text-4xl uppercase leading-[1.05] text-[#0a0a09] sm:text-5xl">
              Baik desainnya.
              <br />
              <span className="text-[#77786f]">Lebih baik rasanya.</span>
            </h2>
          </div>
          <p className="max-w-[440px] text-sm leading-7 text-[#686d64] md:justify-self-end md:pb-1">
            Satu tim untuk memikirkan rumah secara utuh. Kami menjaga setiap
            detail tetap selaras, dari konsep pertama hingga visualisasi akhir.
          </p>
        </div>

        <div className="mt-12 grid border-t border-[#d6d5ce] sm:mt-16 md:grid-cols-3">
          {services.map(({ number, icon: Icon, title, description }) => (
            <article
              key={number}
              className="group border-b border-[#d6d5ce] py-7 md:border-b-0 md:px-7 md:py-9 md:first:pl-0 md:last:pr-0 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-[#d6d5ce]"
            >
              <div className="flex items-start justify-between">
                <span className="text-[0.68rem] font-medium tracking-[0.12em] text-[#77786f]">
                  {number} / 03
                </span>
                <Icon
                  aria-hidden="true"
                  className="text-[#b2881f] transition-transform duration-300 group-hover:-translate-y-1"
                  size={23}
                  strokeWidth={1.4}
                />
              </div>
              <h3 className="display-font mt-8 text-3xl text-[#0a0a09]">
                {title}
              </h3>
              <p className="mt-3 max-w-[300px] text-[0.83rem] leading-6 text-[#65655f]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
