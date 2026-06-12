import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Our Water", href: "#our-water" },
  { label: "Products", href: "#products" },
  { label: "Delivery", href: "#delivery" },
  { label: "Sustainability", href: "#sustainability" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10 lg:py-8">
        <Link
          href="/"
          className="relative block h-14 w-36 transition-opacity hover:opacity-90 sm:h-16 sm:w-44 lg:h-20 lg:w-56"
          aria-label="Southern Highlands Water Co. home"
        >
          <Image
            src="/assets/logo-primary.png"
            alt="Southern Highlands Water Co."
            fill
            priority
            sizes="(min-width: 1024px) 224px, (min-width: 640px) 176px, 144px"
            className="object-contain object-left"
          />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-sm tracking-[0.24em] text-white/88 uppercase lg:flex"
        >
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Open menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/16 lg:hidden"
        >
          <span className="sr-only">Open navigation menu</span>
          <span className="flex flex-col gap-1.5">
            <span className="block h-px w-5 bg-current" />
            <span className="block h-px w-5 bg-current" />
            <span className="block h-px w-5 bg-current" />
          </span>
        </button>
      </div>
    </header>
  );
}
