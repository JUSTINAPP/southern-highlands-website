import Image from "next/image";

export default function Mission() {
  return (
    <section className="relative overflow-hidden bg-brand-cream py-20 sm:py-24 lg:py-32">
      <div className="absolute inset-0">
        <Image
          src="/assets/background-image-mountains.png"
          alt=""
          fill
          className="object-cover object-center opacity-18"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(244,242,237,0.92)_0%,rgba(244,242,237,0.96)_35%,rgba(244,242,237,0.98)_100%)]" />
      </div>

      <div className="section-shell relative z-10">
        <div className="max-w-4xl">
          <p className="section-eyebrow">Brand Mission</p>
          <h2 className="section-title mt-4">
            We believe great water doesn&apos;t need to travel across the world
            to earn a place on the table.
          </h2>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-brand-blue">
            Our mission is to share the natural purity of the Southern
            Highlands through water that is local, trustworthy and unchanged
            from source to glass.
          </p>
        </div>
      </div>
    </section>
  );
}
