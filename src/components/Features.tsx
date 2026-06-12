import Image from "next/image";

const features = [
  {
    title: "Naturally Mineralised",
    description:
      "A clean, balanced profile shaped slowly underground through sandstone filtration.",
    icon: "/assets/icon-naturally-mineralised.png",
  },
  {
    title: "Bottled At Source",
    description:
      "Captured where it rises to preserve freshness, integrity and minimal handling.",
    icon: "/assets/icon-bottled-at-source.png",
  },
  {
    title: "Australian Made",
    description:
      "Produced locally in New South Wales with a regional identity worth standing behind.",
    icon: "/assets/icon-australian-made.png",
  },
];

export default function Features() {
  return (
    <section
      id="sustainability"
      className="relative overflow-hidden bg-brand-navy py-20 text-white sm:py-24 lg:py-32"
    >
      <div className="absolute inset-x-0 top-0 opacity-22">
        <div className="section-shell">
          <div className="relative h-24 w-full">
            <Image
              src="/assets/section-divider-png.png"
              alt=""
              fill
              className="object-contain object-top"
              sizes="100vw"
            />
          </div>
        </div>
      </div>

      <div className="section-shell relative z-10">
        <div className="max-w-2xl">
          <p className="section-eyebrow text-white/60">Why Southern Highlands Water Co.</p>
          <h2 className="section-title mt-4 text-white">
            Purity shaped by place, not marketing.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-16 lg:gap-8">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-[1.75rem] border border-white/12 bg-white/6 p-8 backdrop-blur-sm"
            >
              <div className="relative h-20 w-20">
                <Image
                  src={feature.icon}
                  alt=""
                  fill
                  className="object-contain"
                  sizes="80px"
                />
              </div>
              <h3 className="mt-6 font-serif text-3xl leading-tight">
                {feature.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-white/72">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
