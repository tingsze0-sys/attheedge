import type { ArchivePage } from "./archiveContent";

export function ArchiveMaterialPage({ page }: { page: ArchivePage }) {
  return (
    <main className="min-h-screen bg-[#e9e0cb] px-5 py-8 text-[#211e19] sm:px-8 lg:px-14 lg:py-14">
      <div className="mx-auto max-w-[1328px]">
        <header className="font-['Inter'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e4b37]">
          <span>SNOW WHITE SUBMISSION MATERIALS</span>
        </header>

        <section className="pt-12 lg:pt-14">
          <h1 className="font-['Cormorant_Garamond'] text-[44px] font-bold leading-[1.05] text-[#211e19] sm:text-[58px] lg:text-[72px]">
            {page.title}
          </h1>
          <p className="mt-8 max-w-[850px] font-['Inter'] text-[15px] leading-[1.55] text-[#5f564b] sm:text-[17px]">
            {page.subtitle}
          </p>
        </section>

        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {page.items.map((item) => (
            <a
              key={item.label}
              className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8e4b37]/35"
              href={item.image}
              aria-label={`Open ${item.label} image`}
            >
              <article className="h-full border border-[#b4a68f] bg-[#efe6d2] p-3.5">
                <div className="overflow-hidden bg-[#d8ccb4]">
                  <img className="aspect-[364/220] w-full object-cover" src={item.image} alt={`${page.title} - ${item.label}`} />
                </div>
                <h2 className="mt-4 font-['Inter'] text-[13px] font-semibold leading-[1.25] text-[#8e4b37]">
                  {item.label}
                </h2>
                <p className="mt-3 font-['Inter'] text-[12px] leading-[1.45] text-[#5f564b]">
                  {item.note}
                </p>
              </article>
            </a>
          ))}
        </section>
      </div>
    </main>
  );
}
