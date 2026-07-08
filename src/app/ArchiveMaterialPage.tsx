import { useTranslation } from "react-i18next";
import type { ArchivePage } from "./archiveContent";

type ArchiveItemCopy = {
  label: string;
  note: string;
};

type ArchivePageCopy = {
  title: string;
  subtitle: string;
  printHeading?: string;
  items: Record<string, ArchiveItemCopy>;
};

const brochureGridPlacement = (index: number) => {
  if (index === 0) return "lg:col-span-2 lg:col-start-2";
  if (index === 1) return "lg:col-span-2 lg:col-start-4";
  return "lg:col-span-2";
};

export function ArchiveMaterialPage({ page }: { page: ArchivePage }) {
  const { t } = useTranslation();
  const pageCopy = t(`archivePages.${page.id}`, { returnObjects: true }) as ArchivePageCopy;

  if (page.id === "programme") {
    return (
      <main className="min-h-screen bg-[#050505] px-3 py-8 text-white sm:px-8 lg:px-14 lg:py-16">
        <div className="mx-auto max-w-[1120px]">
          <section className="mx-auto max-w-[760px] text-center">
            <h1 className="font-['Inter'] text-[42px] font-black leading-none tracking-[-0.03em] text-white sm:text-[68px] lg:text-[76px]">
              {pageCopy.printHeading ?? "Print"}
            </h1>
          </section>

          <section className="mt-8 grid grid-cols-2 gap-x-3 gap-y-4 sm:mt-12 sm:gap-x-7 sm:gap-y-9 lg:mt-16 lg:grid-cols-6 lg:gap-x-9 lg:gap-y-10">
            {page.items.map((item, index) => {
              const itemCopy = pageCopy.items[item.id];

              return (
                <a
                  key={item.id}
                  className={`block focus:outline-none focus-visible:ring-2 focus-visible:ring-white/55 ${brochureGridPlacement(index)}`}
                  href={item.image}
                  aria-label={t("archivePages.openImage", { label: itemCopy.label })}
                >
                  <article className="h-full">
                    <div className="overflow-hidden bg-[#111] shadow-[0_20px_46px_rgba(0,0,0,0.48)] transition duration-300 hover:scale-[1.012]">
                      <img className="w-full object-contain" src={item.image} alt={`${pageCopy.title} - ${itemCopy.label}`} />
                    </div>
                    <p className="sr-only">{itemCopy.label}</p>
                    <p className="sr-only">{itemCopy.note}</p>
                  </article>
                </a>
              );
            })}
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#e9e0cb] px-5 py-8 text-[#211e19] sm:px-8 lg:px-14 lg:py-14">
      <div className="mx-auto max-w-[1328px]">
        <section className="pt-12 lg:pt-14">
          <h1 className="font-['Cormorant_Garamond'] text-[44px] font-bold leading-[1.05] text-[#211e19] sm:text-[58px] lg:text-[72px]">
            {pageCopy.title}
          </h1>
          <p className="mt-8 max-w-[850px] font-['Inter'] text-[15px] leading-[1.55] text-[#5f564b] sm:text-[17px]">
            {pageCopy.subtitle}
          </p>
        </section>

        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {page.items.map((item) => {
            const itemCopy = pageCopy.items[item.id];

            return (
              <a
                key={item.id}
                className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8e4b37]/35"
                href={item.image}
                aria-label={t("archivePages.openImage", { label: itemCopy.label })}
              >
                <article className="h-full border border-[#b4a68f] bg-[#efe6d2] p-3.5">
                  <div className="overflow-hidden bg-[#d8ccb4]">
                    <img className="aspect-[364/220] w-full object-cover" src={item.image} alt={`${pageCopy.title} - ${itemCopy.label}`} />
                  </div>
                  <h2 className="mt-4 font-['Inter'] text-[13px] font-semibold leading-[1.25] text-[#8e4b37]">
                    {itemCopy.label}
                  </h2>
                  <p className="mt-3 font-['Inter'] text-[12px] leading-[1.45] text-[#5f564b]">
                    {itemCopy.note}
                  </p>
                </article>
              </a>
            );
          })}
        </section>
      </div>
    </main>
  );
}
