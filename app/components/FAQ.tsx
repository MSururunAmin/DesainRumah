import React from "react";
import FAQItem from "./FAQitem";

const faqData = [
  {
    question: "Berapa lama proses desain biasanya berlangsung?",
    answer:
      "Proses desain biasanya memakan waktu antara 4 hingga 8 minggu, tergantung pada kompleksitas proyek dan kecepatan feedback dari klien. Kami akan memberikan timeline yang lebih detail setelah konsultasi awal.",
  },
  {
    question: "Apa saja yang saya dapatkan di akhir proses desain?",
    answer:
      "Anda akan menerima satu set lengkap gambar kerja, termasuk denah, tampak, potongan, detail arsitektur, rencana MEP (Mekanikal, Elektrikal, Plumbing), serta visualisasi 3D render yang realistis.",
  },
  {
    question: "Apakah ArchiHome juga melayani jasa pembangunan?",
    answer:
      "Fokus utama kami adalah pada jasa desain arsitektur dan interior. Namun, kami memiliki jaringan kontraktor rekanan yang terpercaya dan dapat memberikan rekomendasi serta membantu mengawasi proses pembangunan jika diperlukan.",
  },
  {
    question: "Bagaimana jika saya ingin melakukan revisi desain?",
    answer:
      "Kami menyediakan beberapa sesi revisi pada setiap tahap desain (konsep, pengembangan, dan detail). Kami percaya komunikasi yang baik adalah kunci, jadi jangan ragu untuk menyampaikan masukan Anda agar hasilnya sesuai impian.",
  },
];

const FAQ: React.FC = () => {
  return (
    <section id="faq" className="bg-[#f5f5f3]">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:px-14">
        <div>
          <p className="eyebrow mb-5">Sebelum mulai</p>
          <h2 className="display-font text-4xl uppercase leading-[1.05] text-[#0a0a09] sm:text-5xl">
            Ada yang ingin
            <br />
            <span className="text-[#77786f]">ditanyakan?</span>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-6 text-[#65655f]">
            Sedikit gambaran untuk memulai. Kalau masih ada yang belum terjawab,
            kami siap ngobrol.
          </p>
          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-2 border-b border-[#b2881f] pb-1 text-[0.78rem] font-medium text-[#0a0a09] transition-colors hover:border-[#0a0a09]"
          >
            Hubungi tim kami <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="border-t border-[#d6d5ce]">
          {faqData.map((item, index) => (
            <FAQItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              number={`0${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
