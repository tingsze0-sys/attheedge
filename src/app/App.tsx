import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import keyVisual from "../imports/PortfolioDesktop1440SnowWhiteHumanisticEditorial/6e04e0d2a171306c210dea10b7b5d67cb54dcd92.png";
import archiveResearch from "../imports/PortfolioDesktop1440SnowWhiteHumanisticEditorial/2782bb92a2fabb7ea54e17ebbefabbe3801aa0af.png";
import archiveWorks from "../imports/PortfolioDesktop1440SnowWhiteHumanisticEditorial/a24be9d85c610dee68206a391b48c51a4deeb5b5.png";
import archiveProgramme from "../imports/PortfolioDesktop1440SnowWhiteHumanisticEditorial/9efed19018c1cc37d70dcd107d10269fb85107d5.png";

const profile = {
  name: "丁诗桦 / SZE WA TING",
  shortName: "Sze Wa Ting",
  role: "Research-based artist and curatorial practitioner",
  bio: "Working across artistic practice, theoretical research, cultural communication, and expanded curation, Sze Wa Ting's practice connects contemporary art, digital culture, platform capitalism, and decentralized curatorial methods.",
  education: "Education: BA Fine Art, University of the Arts London, 2022–2025 / MA Creative Media (Expanded Curation), City University of Hong Kong, 2025–2026",
};

const project = {
  label: "Lead Curatorial Proposal",
  titleTop: "AT THE EDGE\nOF VOICE",
  titleSub: "When Identity Speaks before the Self",
  intro: "A Snow White group proposal led by Sze Wa Ting, examining silence as a sonic and political condition shaped by identity, in-betweenness, and the architecture of the Church of the Light.",
  location: "Church of the Light / Ibaraki Kasugaoka Church, Osaka",
  dates: "28 Mar–30 Apr 2026",
  caption: "Voice as wave / silence as threshold",
  image: keyVisual,
};

const metadata = [
  ["Role", "Lead concept framework / project positioning / visual communication direction"],
  ["Venue", "Church of the Light, Ibaraki, Osaka"],
  ["Dates", "03.28–04.30 2026"],
  ["Format", "Curatorial proposal, sound art, moving image"],
];

const registers = [
  ["In-betweenness", "Identity appears before it can be named, fixed, or safely translated."],
  ["Voice", "Speech is fragmented, repeated, overwritten, and technically mediated."],
  ["Silence", "Silence is framed as pressure, not emptiness."],
  ["Architecture", "Light and absence organize the visitor's sense of confession."],
  ["Threshold", "The audience enters a zone between saying and withholding."],
];

const works = [
  "Mona Hatoum — Impenetrable / Glenn Ligon — Untitled / Lethokuhle Msimang & Veronika Yadukha — RANTAU",
  "Lawrence Abu Hamdan — Contra Diction / Ho Tzu Nyen — The Nameless / Felix Gonzalez-Torres — Untitled (Perfect Lovers)",
  "Pipilotti Rist — Administrating Eternity / Theresa Hak Kyung Cha — Mouth to Mouth / Kana Kim — (I) decided to embrace...",
];

const archiveLinks = [
  {
    title: "Research & Site Archive",
    color: "text-[#8e4b37]",
    image: archiveResearch,
    href: "https://www.figma.com/design/5MAz1zkUlIiVSlA8cYG58E?node-id=15-2",
  },
  {
    title: "Selected Works Path",
    color: "text-[#66724b]",
    image: archiveWorks,
    href: "https://www.figma.com/design/5MAz1zkUlIiVSlA8cYG58E?node-id=15-25",
  },
  {
    title: "Public Programme & Brochure",
    color: "text-[#6f543f]",
    image: archiveProgramme,
    href: "https://www.figma.com/design/5MAz1zkUlIiVSlA8cYG58E?node-id=15-52",
  },
];

function LanguageSwitcher({ className = "" }: { className?: string }) {
  const [language, setLanguage] = useState<"EN" | "中">("EN");
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      aria-label="Switch language"
      onClick={() => setLanguage((current) => (current === "EN" ? "中" : "EN"))}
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
      <span className="tabular-nums">{language === "EN" ? "EN/中" : "中/EN"}</span>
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
  const [activeRegister, setActiveRegister] = useState("Silence");
  const reduceMotion = useReducedMotion();

  return (
    <main className="min-h-screen bg-[#e9e0cb] px-5 py-6 text-[#211e19] sm:px-8 lg:px-14 lg:py-12">
      <div className="mx-auto max-w-[1328px]">
        <header className="flex items-center justify-between border-b border-[#b4a68f]/70 pb-4 font-['Inter'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6f543f]">
          <span>{profile.shortName}</span>
          <LanguageSwitcher />
        </header>

        <section className="relative grid gap-7 pt-10 lg:grid-cols-[minmax(0,610px)_minmax(420px,1fr)] lg:gap-14 lg:pt-16">
          <div className="absolute left-0 top-9 h-2 w-14 bg-[#8e4b37]/30 lg:top-[88px]" />
          <div className="flex flex-col gap-7 pt-5 lg:gap-8">
            <div className="flex flex-wrap gap-2">
              <Chip tone="rust">{project.label}</Chip>
              <Chip tone="green">Sound / silence</Chip>
              <Chip>Spatial research</Chip>
            </div>
            <div className="space-y-4">
              <h1 className="whitespace-pre-line font-['Cormorant_Garamond'] text-[54px] font-bold leading-[0.9] text-[#211e19] sm:text-[68px] lg:text-[78px]">
                {project.titleTop}
              </h1>
              <p className="font-['Cormorant_Garamond'] text-[38px] font-bold leading-[0.98] text-[#211e19] sm:text-[54px] lg:text-[78px]">
                {project.titleSub}
              </p>
            </div>
            <div className="max-w-[610px] space-y-4 font-['Inter'] text-[16px] leading-[1.55] text-[#5f564b] lg:text-[20px]">
              <p>{project.intro}</p>
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#211e19] lg:text-[14px]">
                {project.location} · {project.dates}
              </p>
            </div>
          </div>

          <figure className="space-y-3 self-start lg:pt-12">
            <PressCard className="aspect-[16/10] bg-[#d8ccb4] p-0 lg:aspect-[662/371]">
              <img src={project.image} alt="Key visual for At the Edge of Voice" className="h-full w-full object-cover" />
            </PressCard>
            <figcaption className="flex justify-between gap-4 font-['Inter'] text-[10px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#6f543f] lg:text-[12px]">
              <span>Key visual</span>
              <span className="text-right">{project.caption}</span>
            </figcaption>
          </figure>
        </section>

        <section className="mt-10 grid gap-3 font-['Inter'] sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-4">
          {metadata.map(([label, value]) => (
            <PressCard key={label} className="p-4 lg:p-5">
              <div className="absolute left-0 top-0 h-full w-[3px] bg-[#8e4b37]/0 transition-colors active:bg-[#8e4b37]/45" />
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6f543f]">{label}</p>
              <p className="text-[16px] leading-[1.38] text-[#211e19] lg:text-[18px]">{value}</p>
            </PressCard>
          ))}
        </section>

        <section className="mt-12 grid gap-6 border-t border-[#b4a68f]/70 pt-10 lg:grid-cols-[minmax(0,575px)_minmax(420px,1fr)] lg:gap-12">
          <div className="space-y-4">
            <p className="font-['Inter'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e4b37]">Curatorial position</p>
            <h2 className="font-['Cormorant_Garamond'] text-[31px] font-bold leading-[1.08] lg:text-[34px]">Silence becomes an unfinished voice.</h2>
            <p className="font-['Inter'] text-[16px] leading-[1.55] text-[#5f564b] lg:text-[18px]">
              The exhibition centers on the in-between state where identity has not yet found a stable language. Silence is treated as an unfinished voice: not the opposite of speech, but the condition that appears before, around, and after speaking.
            </p>
          </div>
          <motion.blockquote
            whileTap={reduceMotion ? {} : { scale: 0.99, rotate: -0.12 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="border border-[#b4a68f]/70 bg-[#efe6d2]/90 p-5 font-['Cormorant_Garamond'] text-[27px] font-bold leading-[1.16] active:border-[#8e4b37]/60 lg:p-8 lg:text-[32px]"
          >
            Silence becomes a surface where voice, identity, and the architecture of absence press against one another.
            <p className="mt-5 font-['Inter'] text-[15px] font-normal leading-[1.55] text-[#5f564b] lg:text-[17px]">
              The Church of the Light is used as a spatial echo: light, closure, and the cross become devices for listening to what remains unsaid.
            </p>
          </motion.blockquote>
        </section>

        <section className="mt-10 space-y-3 lg:mt-14">
          <p className="font-['Inter'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e4b37]">Research registers</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {registers.map(([title, copy]) => {
              const isActive = activeRegister === title;

              return (
                <motion.button
                  key={title}
                  type="button"
                  onClick={() => setActiveRegister(title)}
                  whileTap={reduceMotion ? {} : { scale: 0.975, x: 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 34 }}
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
          </div>
        </section>

        <section className="mt-12 grid gap-5 border-t border-[#b4a68f]/70 pt-10 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-9">
          <div className="space-y-4">
            <p className="font-['Inter'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e4b37]">Selected works</p>
            <h2 className="font-['Cormorant_Garamond'] text-[30px] font-bold leading-[1.08] lg:text-[34px]">A route through obstruction, translation, erasure, and return</h2>
            <p className="font-['Inter'] text-[16px] leading-[1.55] text-[#5f564b] lg:text-[17px]">
              The works list maps a movement from bodily blockage to collective memory, then toward intimate and unstable forms of address.
            </p>
          </div>
          <PressCard className="divide-y divide-[#b4a68f]/70 p-0 font-['Inter'] text-[15px] leading-[1.5] text-[#5f564b] lg:text-[17px]">
            {works.map((item) => (
              <p key={item} className="p-4 lg:p-6">{item}</p>
            ))}
          </PressCard>
        </section>

        <section className="mt-12 space-y-5 border-t border-[#b4a68f]/70 pt-10 lg:mt-14">
          <div className="max-w-[880px] space-y-3">
            <p className="font-['Inter'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e4b37]">Project archive links</p>
            <h2 className="font-['Cormorant_Garamond'] text-[30px] font-bold leading-[1.08] lg:text-[34px]">Open the project materials as linked archive pages</h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
            {archiveLinks.map((link) => (
              <motion.article
                key={link.title}
                whileTap={reduceMotion ? {} : { scale: 0.985, y: 2 }}
                transition={{ type: "spring", stiffness: 420, damping: 31 }}
                className="group border border-[#b4a68f] bg-[#efe6d2] p-4 transition-colors active:border-[#8e4b37]/70"
              >
                <div className="overflow-hidden">
                  <img src={link.image} alt={`${link.title} thumbnail`} className="aspect-[16/9] w-full object-cover transition duration-500 group-active:scale-[1.025]" />
                </div>
                <h3 className="mt-4 font-['Cormorant_Garamond'] text-[24px] font-bold leading-[1.1] lg:text-[26px]">{link.title}</h3>
                <motion.a
                  whileTap={reduceMotion ? {} : { x: 7 }}
                  transition={{ type: "spring", stiffness: 520, damping: 30 }}
                  className={`mt-3 block font-['Inter'] text-[14px] font-semibold ${link.color}`}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open linked frame →
                </motion.a>
              </motion.article>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}

export default function App() {
  return <AppContent />;
}
