// src/components/FAQ.tsx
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
    <section id="faq" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600 mb-3">
            Pertanyaan Umum
          </p>
          <h3 className="text-4xl md:text-5xl font-semibold text-slate-900">
            FAQ untuk Desain Anda
          </h3>
          <p className="text-slate-600 max-w-2xl mx-auto mt-4 text-base sm:text-lg">
            Jawaban untuk beberapa pertanyaan yang paling sering diajukan oleh
            klien kami.
          </p>
        </div>
        <div className="grid gap-4">
          {faqData.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
