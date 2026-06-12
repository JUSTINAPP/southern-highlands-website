import Image from "next/image";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0a2245] py-12 text-white">
      <div className="section-shell flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="relative h-14 w-14 overflow-hidden rounded-full border border-white/12 bg-white/8 p-2">
            <Image
              src="/assets/logo-icon.png"
              alt="Southern Highlands Water Co. brand mark"
              fill
              className="object-contain p-1"
              sizes="56px"
            />
          </div>
          <div>
            <p className="font-serif text-2xl">Southern Highlands Water Co.</p>
            <p className="mt-1 text-sm tracking-[0.22em] text-white/62 uppercase">
              Premium Artesian Water
            </p>
          </div>
        </div>

        <div className="space-y-1 text-sm leading-7 text-white/72 sm:text-right">
          <p>NSW, Australia</p>
          <a
            href="https://www.southernhighlandswater.com.au"
            className="transition-colors hover:text-white"
          >
            www.southernhighlandswater.com.au
          </a>
        </div>
      </div>
    </footer>
  );
}
