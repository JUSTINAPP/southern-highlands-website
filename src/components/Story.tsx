import Image from "next/image";

export default function Story() {
  return (
    <section
      id="our-water"
      className="relative overflow-hidden bg-brand-cream py-20 sm:py-24 lg:py-32"
    >
      <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div className="order-2 lg:order-1">
          <p className="section-eyebrow">Origin &amp; Provenance</p>
          <h2 className="section-title mt-4">Water With A Home Address</h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-blue">
            High in the Southern Highlands, rain falls through layers of
            ancient rock before settling deep underground. Naturally
            mineralised and bottled at source, our water arrives exactly as
            nature intended.
          </p>

          <div className="mt-10 max-w-sm rounded-[2rem] border border-brand-line bg-white/70 p-5 shadow-[0_24px_80px_rgba(11,45,90,0.08)] backdrop-blur-sm">
            <div className="relative aspect-[166/93] overflow-hidden rounded-[1.4rem] bg-[#e9edf2]">
              <Image
                src="/assets/map-illustration.png"
                alt="Illustrated map locating the Southern Highlands in NSW"
                fill
                className="object-contain"
                sizes="(min-width: 1024px) 320px, 100vw"
              />
            </div>
            <p className="mt-4 text-sm leading-6 text-brand-blue/82">
              Sourced in regional New South Wales, where rainfall, elevation
              and sandstone geology shape a naturally balanced water.
            </p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative mx-auto aspect-[5/6] w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/60 bg-white/50 p-4 shadow-[0_40px_100px_rgba(11,45,90,0.12)]">
            <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-[#e3e7ec]">
              <Image
                src="/assets/waterfall-etching.png"
                alt="Etching-style illustration of a Southern Highlands waterfall"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 opacity-40">
        <div className="section-shell">
          <div className="relative h-20 w-full">
            <Image
              src="/assets/tree-line-illustration.png"
              alt=""
              fill
              className="object-contain object-bottom"
              sizes="100vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
