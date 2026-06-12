import type { ReactNode } from "react";
import Image from "next/image";

type HeroProps = {
  children?: ReactNode;
};

export default function Hero({ children }: HeroProps) {
  return (
    <section className="relative flex min-h-screen overflow-hidden bg-brand-navy text-white">
      <Image
        src="/assets/southern-highland-2000x1333.jpg"
        alt="Southern Highlands landscape"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,45,90,0.52)_0%,rgba(11,45,90,0.78)_64%,rgba(11,45,90,0.9)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_34%)]" />

      {children}

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-end px-6 pb-18 pt-40 sm:pb-24 lg:px-10 lg:pb-28 lg:pt-44">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-medium tracking-[0.28em] text-white/74 uppercase">
            Premium Artesian Water
          </p>
          <h1 className="max-w-4xl text-5xl leading-[0.94] font-semibold text-balance sm:text-6xl lg:text-8xl">
            Pure Water.
            <br />
            From the Southern Highlands.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
            Naturally filtered through ancient sandstone aquifers and bottled
            at source in NSW.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#products" className="btn-primary">
              Shop Water
            </a>
            <a href="#delivery" className="btn-secondary">
              Home &amp; Office Delivery
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
