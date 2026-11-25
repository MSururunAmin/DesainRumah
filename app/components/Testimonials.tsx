import Image from "next/image";
import StarRating from "./StarRating";

const testimonialsData = [
  {
    id: 1,
    name: "Budiono",
    title: "Pemilik Rumah, Semarang",
    quote:
      "Hasilnya melebihi ekspektasi! Tim ArchiHome sangat profesional dan detail. Rumah impian kami benar-benar terwujud.",
    rating: 5,
    avatar: "/Image/budi.jpg",
  },
  {
    id: 2,
    name: "sulis tya wati",
    title: "Pengusaha Kafe",
    quote:
      "Desain interior kafenya keren banget! Pengunjung jadi betah dan omzet meningkat. Prosesnya juga cepat dan komunikatif.",
    rating: 4.5,
    avatar: "/Image/citra.jpg",
  },
  {
    id: 3,
    name: "Yudha Pamungkas",
    title: "Keluarga Muda",
    quote:
      "Sangat direkomendasikan. Mereka bisa menerjemahkan keinginan kami yang abstrak menjadi desain yang fungsional dan indah.",
    rating: 5,
    avatar: "/Image/yudha.jpg",
  },
];

const Testimonials: React.FC = () => {
  const [featured, ...others] = testimonialsData;

  return (
    <section id="testimonials" className="bg-[#0a0a09] text-[#f5f5f3]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
        <div className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-5 text-[#d2b65f]">Cerita dari klien</p>
            <h2 className="display-font max-w-lg text-4xl uppercase leading-[1.05] sm:text-5xl">
              Ruang yang pas,
              <br />
              <span className="text-[#d2b65f]">cerita yang berbeda.</span>
            </h2>
          </div>
          <p className="max-w-[330px] text-sm leading-6 text-[#c7c5bc]">
            Yang paling penting bukan hanya bagaimana ruang terlihat, tapi
            bagaimana rasanya saat ditinggali.
          </p>
        </div>

        <div className="grid gap-8 border-t border-white/20 pt-8 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
          <article className="flex flex-col justify-between">
            <div>
              <StarRating
                rating={featured.rating}
                className="mb-7 gap-1 [&_svg]:h-4 [&_svg]:w-4 [&_svg]:text-[#dead30]"
              />
              <blockquote className="display-font max-w-2xl text-[1.8rem] leading-[1.25] sm:text-[2.4rem]">
                “{featured.quote}”
              </blockquote>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <Image
                src={featured.avatar}
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium">{featured.name}</p>
                <p className="text-xs text-[#b2b0a7]">{featured.title}</p>
              </div>
            </div>
          </article>

          <div className="divide-y divide-white/20 border-y border-white/20">
            {others.map((testimonial) => (
              <article
                key={testimonial.id}
                className="py-6 first:pt-5 last:pb-5"
              >
                <StarRating
                  rating={testimonial.rating}
                  className="mb-3 gap-0.5 [&_svg]:h-3.5 [&_svg]:w-3.5 [&_svg]:text-[#dead30]"
                />
                <blockquote className="text-[0.88rem] leading-6 text-[#e2e4dc]">
                  “{testimonial.quote}”
                </blockquote>
                <div className="mt-4 flex items-center gap-3">
                  <Image
                    src={testimonial.avatar}
                    alt=""
                    width={34}
                    height={34}
                    className="h-[34px] w-[34px] rounded-full object-cover"
                  />
                  <div>
                    <p className="text-xs font-medium">{testimonial.name}</p>
                    <p className="text-[0.67rem] text-[#b2b0a7]">
                      {testimonial.title}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
