import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useTranslation } from "react-i18next";
import "../i18n";
import { ArchiveMaterialPage } from "./ArchiveMaterialPage";
import { getArchivePageByPath } from "./archiveContent";
import heroMotion from "../assets/archive/distributed-final.mp4";
import archiveResearch from "../imports/PortfolioDesktop1440SnowWhiteHumanisticEditorial/2782bb92a2fabb7ea54e17ebbefabbe3801aa0af.png";
import archiveWorks from "../imports/PortfolioDesktop1440SnowWhiteHumanisticEditorial/a24be9d85c610dee68206a391b48c51a4deeb5b5.png";
import archiveProgramme from "../imports/PortfolioDesktop1440SnowWhiteHumanisticEditorial/9efed19018c1cc37d70dcd107d10269fb85107d5.png";

type ProfileCopy = {
  shortName: string;
};

type ProjectCopy = {
  label: string;
  soundSilence: string;
  spatialResearch: string;
  titleTop: string;
  titleSub: string;
  intro: string;
  location: string;
  dates: string;
  caption: string;
  keyVisualLabel: string;
  imageAlt: string;
};

type MetadataItem = {
  label: string;
  value: string;
};

type ConceptCopy = {
  label: string;
  heading: string;
  body: string;
  quote: string;
  quoteBody: string;
};

type RegisterItem = {
  id: string;
  title: string;
  copy: string;
};

type ArtworkLogicItem = {
  number: string;
  title: string;
  artist: string;
  description: string;
};

type SelectedWorksCopy = {
  label: string;
  heading: string;
  body: string;
  logic: ArtworkLogicItem[];
};

type ArchiveCopy = {
  label: string;
  heading: string;
  linkText: string;
  thumbnailAltSuffix: string;
  links: Array<{
    id: string;
    title: string;
  }>;
};

const archiveAssets = [
  {
    id: "research",
    color: "text-[#8e4b37]",
    image: archiveResearch,
    href: "/archive/research-site-archive",
  },
  {
    id: "works",
    color: "text-[#66724b]",
    image: archiveWorks,
    href: "/archive/selected-works-path",
  },
  {
    id: "programme",
    color: "text-[#6f543f]",
    image: archiveProgramme,
    href: "/archive/public-programme-brochure",
  },
];

const staggerList = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

function FadeUp({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ duration: 0.56, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { i18n, t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const currentLanguage = i18n.resolvedLanguage === "zh" ? "zh" : "en";

  useEffect(() => {
    document.documentElement.lang = currentLanguage;
  }, [currentLanguage]);

  return (
    <motion.button
      type="button"
      aria-label={t("language.switchLabel")}
      onClick={() => {
        i18n.changeLanguage(currentLanguage === "en" ? "zh" : "en");
      }}
      whileHover={reduceMotion ? {} : { y: -1 }}
      whileTap={reduceMotion ? {} : { scale: 0.965, y: 1 }}
      transition={{ type: "spring", stiffness: 520, damping: 34 }}
      className={`group inline-flex h-9 items-center gap-2 border border-[#6f543f]/35 bg-[#efe6d2]/80 px-3 font-['Inter'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4b4339] shadow-[0_8px_24px_rgba(33,30,25,0.06)] backdrop-blur-sm transition-colors duration-200 hover:border-[#8e4b37]/60 hover:bg-[#f3ebd9]/95 hover:text-[#211e19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8e4b37]/35 ${className}`}
    >
      <span className="relative h-3 w-3" aria-hidden="true">
        <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-[#6f543f]/70 transition-colors group-hover:bg-[#8e4b37]" />
        <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-[#6f543f]/45 transition-colors group-hover:bg-[#8e4b37]/70" />
        <span className="absolute inset-[2px] rounded-full border border-[#6f543f]/45 transition-colors group-hover:border-[#8e4b37]/70" />
      </span>
      <span className="tabular-nums">{currentLanguage === "en" ? "EN/中" : "中/EN"}</span>
    </motion.button>
  );
}

function Chip({ children, tone = "brown" }: { children: string; tone?: "brown" | "green" | "rust" }) {
  const reduceMotion = useReducedMotion();
  const color = tone === "green" ? "text-[#66724b] border-[#66724b]/80" : tone === "rust" ? "text-[#8e4b37] border-[#8e4b37]/80" : "text-[#6f543f] border-[#6f543f]/80";

  return (
    <motion.span
      whileTap={reduceMotion ? {} : { scale: 0.96, y: 1 }}
      transition={{ type: "spring", stiffness: 520, damping: 32 }}
      className={`inline-flex cursor-default select-none border bg-[#e9e0cb]/70 px-3 py-2 font-['Inter'] text-[11px] font-semibold uppercase leading-none tracking-[0.08em] ${color}`}
    >
      {children}
    </motion.span>
  );
}

function PressCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      whileTap={reduceMotion ? {} : { scale: 0.985, y: 2 }}
      transition={{ type: "spring", stiffness: 430, damping: 31 }}
      className={`relative overflow-hidden border border-[#b4a68f]/70 bg-[#efe6d2]/90 transition-colors active:border-[#8e4b37]/70 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function AppContent() {
  const { t } = useTranslation();
  const [activeRegister, setActiveRegister] = useState("silence");
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const colorDriftSlow = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 110]);
  const colorDriftSoft = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -70]);
  const heroCardDrift = useTransform(scrollYProgress, [0, 0.35], [0, reduceMotion ? 0 : -26]);
  const profile = t("profile", { returnObjects: true }) as ProfileCopy;
  const project = t("project", { returnObjects: true }) as ProjectCopy;
  const metadata = t("metadata", { returnObjects: true }) as MetadataItem[];
  const concept = t("concept", { returnObjects: true }) as ConceptCopy;
  const registers = t("registers", { returnObjects: true }) as RegisterItem[];
  const selectedWorks = t("selectedWorks", { returnObjects: true }) as SelectedWorksCopy;
  const archive = t("archive", { returnObjects: true }) as ArchiveCopy;
  const archiveLinks = archiveAssets.map((asset) => ({
    ...asset,
    title: archive.links.find((link) => link.id === asset.id)?.title ?? asset.id,
  }));

  return (
    <main className="min-h-screen bg-[#e9e0cb] px-5 py-6 text-[#211e19] sm:px-8 lg:px-14 lg:py-12">
      <div className="mx-auto max-w-[1328px]">
        <header className="sticky top-3 z-50 flex items-center justify-between border border-[#b4a68f]/65 bg-[#efe6d2]/72 px-4 py-3 font-['Inter'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6f543f] shadow-[0_12px_36px_rgba(33,30,25,0.08)] backdrop-blur-md">
          <span>{profile.shortName}</span>
          <LanguageSwitcher />
        </header>

        <section className="relative grid gap-7 overflow-hidden pt-10 lg:grid-cols-[minmax(0,610px)_minmax(420px,1fr)] lg:gap-14 lg:pt-16">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <motion.div style={{ y: colorDriftSlow }} className="absolute -left-20 top-8 h-44 w-72 rounded-full bg-[#8e4b37]/18 blur-3xl sm:h-56 sm:w-96" />
            <motion.div style={{ y: colorDriftSoft }} className="absolute right-[-72px] top-24 h-48 w-64 rounded-full bg-[#66724b]/20 blur-3xl sm:h-64 sm:w-80" />
            <motion.div style={{ y: colorDriftSlow }} className="absolute bottom-2 left-[36%] h-32 w-48 rounded-full bg-[#d5a54a]/18 blur-3xl" />
          </div>
          <div className="absolute left-0 top-9 h-2 w-14 bg-[#8e4b37]/30 lg:top-[88px]" />
          <div className="relative z-10 flex flex-col gap-7 pt-5 lg:gap-8">
            <FadeUp className="flex flex-wrap gap-2">
              <Chip tone="rust">{project.label}</Chip>
              <Chip tone="green">{project.soundSilence}</Chip>
              <Chip>{project.spatialResearch}</Chip>
            </FadeUp>
            <FadeUp delay={0.08} className="space-y-4">
              <h1 className="whitespace-pre-line font-['Cormorant_Garamond'] text-[54px] font-bold leading-[0.9] text-[#211e19] sm:text-[68px] lg:text-[78px]">
                {project.titleTop}
              </h1>
              <p className="font-['Cormorant_Garamond'] text-[38px] font-bold leading-[0.98] text-[#211e19] sm:text-[54px] lg:text-[78px]">
                {project.titleSub}
              </p>
            </FadeUp>
            <FadeUp delay={0.16} className="max-w-[610px] space-y-4 font-['Inter'] text-[16px] leading-[1.55] text-[#5f564b] lg:text-[20px]">
              <p>{project.intro}</p>
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#211e19] lg:text-[14px]">
                {project.location} · {project.dates}
              </p>
            </FadeUp>
          </div>

          <motion.figure
            style={{ y: heroCardDrift }}
            initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.18 }}
            className="relative z-10 space-y-3 self-start lg:pt-12"
          >
            <PressCard className="aspect-video bg-[#050505] p-0">
              <video src={heroMotion} aria-label={project.imageAlt} className="h-full w-full object-cover" autoPlay loop muted playsInline preload="auto" />
            </PressCard>
            <figcaption className="flex justify-between gap-4 font-['Inter'] text-[10px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#6f543f] lg:text-[12px]">
              <span>{project.keyVisualLabel}</span>
              <span className="text-right">{project.caption}</span>
            </figcaption>
          </motion.figure>
        </section>

        <motion.section
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? undefined : "show"}
          viewport={{ once: true, amount: 0.22 }}
          variants={staggerList}
          className="mt-10 grid gap-3 font-['Inter'] sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-4"
        >
          {metadata.map(({ label, value }) => (
            <motion.div key={label} variants={staggerItem}>
              <PressCard className="p-4 lg:p-5">
                <div className="absolute left-0 top-0 h-full w-[3px] bg-[#8e4b37]/0 transition-colors active:bg-[#8e4b37]/45" />
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6f543f]">{label}</p>
                <p className="text-[16px] leading-[1.38] text-[#211e19] lg:text-[18px]">{value}</p>
              </PressCard>
            </motion.div>
          ))}
        </motion.section>

        <section className="mt-12 grid gap-6 border-t border-[#b4a68f]/70 pt-10 lg:grid-cols-[minmax(0,575px)_minmax(420px,1fr)] lg:gap-12">
          <FadeUp className="space-y-4">
            <p className="font-['Inter'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e4b37]">{concept.label}</p>
            <h2 className="font-['Cormorant_Garamond'] text-[31px] font-bold leading-[1.08] lg:text-[34px]">{concept.heading}</h2>
            <p className="font-['Inter'] text-[16px] leading-[1.55] text-[#5f564b] lg:text-[18px]">
              {concept.body}
            </p>
          </FadeUp>
          <motion.blockquote
            initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            whileTap={reduceMotion ? {} : { scale: 0.99, rotate: -0.12 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="border border-[#b4a68f]/70 bg-[#efe6d2]/90 p-5 font-['Cormorant_Garamond'] text-[27px] font-bold leading-[1.16] active:border-[#8e4b37]/60 lg:p-8 lg:text-[32px]"
          >
            {concept.quote}
            <p className="mt-5 font-['Inter'] text-[15px] font-normal leading-[1.55] text-[#5f564b] lg:text-[17px]">
              {concept.quoteBody}
            </p>
          </motion.blockquote>
        </section>

        <section className="mt-10 space-y-3 lg:mt-14">
          <FadeUp>
            <p className="font-['Inter'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e4b37]">{t("registersLabel")}</p>
          </FadeUp>
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView={reduceMotion ? undefined : "show"}
            viewport={{ once: true, amount: 0.22 }}
            variants={staggerList}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4"
          >
            {registers.map(({ id, title, copy }) => {
              const isActive = activeRegister === id;

              return (
                <motion.button
                  key={id}
                  type="button"
                  onClick={() => setActiveRegister(id)}
                  whileTap={reduceMotion ? {} : { scale: 0.975, x: 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 34 }}
                  variants={staggerItem}
                  className={`relative w-full border p-4 text-left transition-colors lg:min-h-[150px] ${isActive ? "border-[#8e4b37]/75 bg-[#efe6d2]" : "border-[#b4a68f]/70 bg-[#efe6d2]/80"}`}
                >
                  <motion.div
                    className="absolute bottom-0 left-0 h-[3px] bg-[#8e4b37]/45"
                    animate={{ width: isActive ? "100%" : "0%" }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <h3 className="font-['Inter'] text-[16px] font-semibold text-[#66724b] lg:text-[17px]">{title}</h3>
                  <p className="mt-2 font-['Inter'] text-[14px] leading-[1.45] text-[#5f564b]">{copy}</p>
                </motion.button>
              );
            })}
          </motion.div>
        </section>

        <section className="mt-12 grid gap-5 border-t border-[#b4a68f]/70 pt-10 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-9">
          <FadeUp className="space-y-4">
            <p className="font-['Inter'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e4b37]">{selectedWorks.label}</p>
            <h2 className="font-['Cormorant_Garamond'] text-[30px] font-bold leading-[1.08] lg:text-[34px]">{selectedWorks.heading}</h2>
            <p className="font-['Inter'] text-[16px] leading-[1.55] text-[#5f564b] lg:text-[17px]">
              {selectedWorks.body}
            </p>
          </FadeUp>
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView={reduceMotion ? undefined : "show"}
            viewport={{ once: true, amount: 0.22 }}
            variants={staggerList}
            whileTap={reduceMotion ? {} : { scale: 0.992, y: 2 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="border-y border-[#b4a68f] bg-[#efe6d2]/70 py-3 text-[#211e19] lg:border lg:p-4"
          >
            <div className="mb-2 flex items-center justify-between gap-4 px-1 font-['Inter'] text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8e4b37] lg:mb-3">
              <span>Artwork Logic</span>
              <span>01-07</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:gap-3">
              {selectedWorks.logic.map((item) => (
                <motion.article key={item.number} variants={staggerItem} className="grid grid-cols-[34px_minmax(0,1fr)] gap-2 border-t border-[#b4a68f]/75 px-1 py-2.5 sm:block sm:border sm:border-[#b4a68f]/75 sm:bg-[#e9e0cb]/55 sm:p-3">
                  <p className="font-['Inter'] text-[12px] font-black leading-none tracking-[0.08em] text-[#8e4b37] sm:mb-2">{item.number}</p>
                  <div>
                    <h3 className="font-['Inter'] text-[14px] font-black leading-[1.1] tracking-[-0.01em] text-[#211e19] lg:text-[15px]">{item.title}</h3>
                    <p className="mt-1 font-['Inter'] text-[11px] font-bold leading-[1.3] text-[#5f564b] lg:text-[12px]">{item.artist}</p>
                    <p className="mt-1 font-['Inter'] text-[11px] leading-[1.35] text-[#5f564b] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden lg:[display:block] lg:text-[12px]">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="mt-12 space-y-5 border-t border-[#b4a68f]/70 pt-10 lg:mt-14">
          <FadeUp className="max-w-[880px] space-y-3">
            <p className="font-['Inter'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e4b37]">{archive.label}</p>
            <h2 className="font-['Cormorant_Garamond'] text-[30px] font-bold leading-[1.08] lg:text-[34px]">{archive.heading}</h2>
          </FadeUp>
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView={reduceMotion ? undefined : "show"}
            viewport={{ once: true, amount: 0.22 }}
            variants={staggerList}
            className="grid gap-4 lg:grid-cols-3 lg:gap-5"
          >
            {archiveLinks.map((link) => (
              <motion.article
                id={`archive-${link.id}`}
                key={link.id}
                variants={staggerItem}
                whileTap={reduceMotion ? {} : { scale: 0.985, y: 2 }}
                transition={{ type: "spring", stiffness: 420, damping: 31 }}
                className="group border border-[#b4a68f] bg-[#efe6d2] p-4 transition-colors active:border-[#8e4b37]/70"
              >
                <div className="overflow-hidden">
                  <img src={link.image} alt={`${link.title} ${archive.thumbnailAltSuffix}`} className="aspect-[16/9] w-full object-cover transition duration-500 group-active:scale-[1.025]" />
                </div>
                {link.id !== "programme" ? (
                  <h3 className="mt-4 font-['Cormorant_Garamond'] text-[24px] font-bold leading-[1.1] lg:text-[26px]">{link.title}</h3>
                ) : null}
                <motion.a
                  whileTap={reduceMotion ? {} : { x: 7 }}
                  transition={{ type: "spring", stiffness: 520, damping: 30 }}
                  className={`${link.id === "programme" ? "mt-5" : "mt-3"} block font-['Inter'] text-[14px] font-semibold ${link.color}`}
                  href={link.href}
                >
                  {archive.linkText}
                </motion.a>
              </motion.article>
            ))}
          </motion.div>
        </section>

      </div>
    </main>
  );
}

export default function App() {
  const archivePage = getArchivePageByPath(window.location.pathname);

  if (archivePage) {
    return <ArchiveMaterialPage page={archivePage} />;
  }

  return <AppContent />;
}
