import Image from "next/image";

const products = [
  {
    title: "Home Delivery",
    description:
      "Reliable recurring supply for households that want pure water on hand every day.",
  },
  {
    title: "Office Water",
    description:
      "A polished hydration solution for studios, clinics, hospitality spaces and workplaces.",
  },
  {
    title: "Premium Bottles",
    description:
      "Refined still and sparkling formats designed for table service, retail and events.",
  },
];

export default function Products() {
  return (
    <section id="products" className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="section-shell">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <p className="section-eyebrow">Products &amp; Service</p>
            <h2 className="section-title mt-4">
              Water For Home, Office And Table
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-brand-blue">
              Built for everyday delivery and elevated hospitality alike, our
              range is designed to move seamlessly from kitchen bench to board
              room to restaurant table.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-brand-line bg-brand-cream p-5 shadow-[0_28px_80px_rgba(11,45,90,0.08)] sm:p-7">
            <div className="relative aspect-[1010/456] overflow-hidden rounded-[1.5rem]">
              <Image
                src="/assets/product-images.png"
                alt="Southern Highlands Water Co. product lineup"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 52vw, 100vw"
              />
            </div>
          </div>
        </div>

        <div
          id="delivery"
          className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-16 lg:gap-8"
        >
          {products.map((product) => (
            <article
              key={product.title}
              className="rounded-[1.75rem] border border-brand-line bg-brand-cream/55 p-8 shadow-[0_20px_60px_rgba(11,45,90,0.06)]"
            >
              <p className="text-sm tracking-[0.24em] text-brand-blue/70 uppercase">
                Service
              </p>
              <h3 className="mt-4 font-serif text-3xl leading-tight text-brand-navy">
                {product.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-brand-blue">
                {product.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
