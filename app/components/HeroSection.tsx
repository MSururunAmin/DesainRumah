import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";

const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-[min(88svh,850px)] items-center overflow-hidden bg-[#0a0a09] px-5 pb-12 pt-28 text-white sm:px-8 sm:pt-32 lg:px-14"
    >
      <Image
        src="/Image/rumah1.jpeg"
        alt="Rumah modern dengan permainan material dan cahaya alami"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#0a0a09]/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a09]/35 via-[#0a0a09]/25 to-[#0a0a09]/75" />

      <div className="relative z-10 mx-auto w-full max-w-[1050px] text-center">
        <p className="mb-6 inline-flex items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-white/85 sm:text-xs">
          <span className="h-px w-7 bg-[#dead30]" />
          ArchiHome · Arsitektur & Interior
          <span className="h-px w-7 bg-[#dead30]" />
        </p>
        <h1 className="text-[clamp(2.5rem,5.1vw,5.5rem)] font-semibold uppercase leading-[1.07] tracking-[0.035em] text-white">
          Wujudkan rumah
          <br />
          <span className="text-[#e7c55e]">impian dengan</span>
          <br />
          desain yang tepat.
        </h1>
        <p className="mx-auto mt-6 max-w-[610px] text-sm leading-7 text-white/80 sm:mt-7 sm:text-base">
          Rancangan arsitektur dan interior yang membantu Anda merencanakan
          hunian dengan lebih yakin—dari konsep hingga visualisasi.
        </p>
        <a
          href="#contact"
          className="group mt-8 inline-flex items-center gap-6 bg-[#dead30] px-6 py-4 text-[0.77rem] font-semibold uppercase tracking-[0.08em] text-[#0a0a09] transition-colors hover:bg-[#f1c84f]"
        >
          Konsultasi desain
          <ArrowRight
            size={17}
            strokeWidth={1.8}
            className="transition-transform group-hover:translate-x-1"
          />
        </a>
        <div className="mx-auto mt-10 flex items-center justify-center gap-3 text-[0.63rem] font-medium uppercase tracking-[0.17em] text-white/60 sm:mt-14">
          <span>Arsitektur</span>
          <span className="h-1 w-1 rounded-full bg-[#dead30]" />
          <span>Interior</span>
          <span className="h-1 w-1 rounded-full bg-[#dead30]" />
          <span>Visualisasi 3D</span>
        </div>
      </div>

      <a
        href="#services"
        aria-label="Lihat layanan ArchiHome"
        className="absolute bottom-7 right-6 z-10 hidden h-11 w-11 items-center justify-center border border-white/40 text-white transition-colors hover:border-[#dead30] hover:text-[#dead30] sm:flex lg:right-14"
      >
        <ArrowDown size={17} strokeWidth={1.5} />
      </a>
    </section>
  );
};

export default HeroSection;
