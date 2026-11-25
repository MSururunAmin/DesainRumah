import { ArrowUpRight, MessageCircle } from "lucide-react";

const CTASection: React.FC = () => {
  return (
    <section id="contact" className="bg-[#dead30]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-9 px-5 py-16 sm:px-8 sm:py-20 md:flex-row md:items-end md:justify-between lg:px-14">
        <div>
          <p className="eyebrow mb-5 text-[#3d351f]">Punya rencana?</p>
          <h2 className="display-font max-w-2xl text-4xl uppercase leading-[1.05] text-[#0a0a09] sm:text-6xl">
            Mari mulai dari
            <br />
            obrolan sederhana.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-[#3d351f]">
            Ceritakan ide, kebutuhan, atau pertanyaan Anda. Kami senang
            mendengarkan.
          </p>
        </div>
        <a
          href="https://wa.me/6281234567890?text=Halo%20ArchiHome,%20saya%20tertarik%20untuk%20konsultasi%20desain%20rumah."
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-14 items-center justify-between gap-8 bg-[#0a0a09] px-5 py-4 text-[0.8rem] font-medium text-white transition-colors hover:bg-[#42452a] sm:min-w-[250px]"
        >
          <span className="inline-flex items-center gap-3">
            <MessageCircle size={17} strokeWidth={1.7} />
            Konsultasi via WhatsApp
          </span>
          <ArrowUpRight
            size={17}
            strokeWidth={1.7}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </section>
  );
};

export default CTASection;
