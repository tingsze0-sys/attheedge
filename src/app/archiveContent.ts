import researchMindMap from "../assets/archive/research-mind-map.jpg";
import researchSiteView from "../assets/archive/research-site-view.jpg";
import researchExhibitionPlan from "../assets/archive/research-exhibition-plan.jpg";
import researchQuestionnaire from "../assets/archive/research-questionnaire.jpg";
import worksMonaHatoum from "../assets/archive/works-mona-hatoum.jpg";
import worksGlennLigon from "../assets/archive/works-glenn-ligon.jpg";
import worksRantau from "../assets/archive/works-rantau.jpg";
import worksLawrenceAbuHamdan from "../assets/archive/works-lawrence-abu-hamdan.jpg";
import worksHoTzuNyen from "../assets/archive/works-ho-tzu-nyen.jpg";
import worksFelixGonzalezTorres from "../assets/archive/works-felix-gonzalez-torres.jpg";
import worksPipilottiRist from "../assets/archive/works-pipilotti-rist.jpg";
import worksTheresaHakKyungCha from "../assets/archive/works-theresa-hak-kyung-cha.jpg";
import worksKanaKim from "../assets/archive/works-kana-kim.jpg";
import programmeThreshold from "../assets/archive/programme-threshold.jpg";
import brochureSpread01 from "../assets/archive/brochure-spread-01.jpg";
import brochureSpread02 from "../assets/archive/brochure-spread-02.jpg";
import brochureSpread03 from "../assets/archive/brochure-spread-03.jpg";
import brochureSpread04 from "../assets/archive/brochure-spread-04.jpg";
import brochureSpread05 from "../assets/archive/brochure-spread-05.jpg";
import brochureSpread06 from "../assets/archive/brochure-spread-06.jpg";
import brochureSpread07 from "../assets/archive/brochure-spread-07.jpg";
import brochureSpread08 from "../assets/archive/brochure-spread-08.jpg";
import brochureSpread09 from "../assets/archive/brochure-spread-09.jpg";
import brochureSpread10 from "../assets/archive/brochure-spread-10.jpg";
import brochureSpread11 from "../assets/archive/brochure-spread-11.jpg";
import brochureSpread12 from "../assets/archive/brochure-spread-12.jpg";
import brochureSpread13 from "../assets/archive/brochure-spread-13.jpg";
import brochureSpread14 from "../assets/archive/brochure-spread-14.jpg";

export type ArchiveMaterial = {
  id: string;
  image: string;
};

export type ArchivePage = {
  id: "research" | "works" | "programme";
  path: string;
  items: ArchiveMaterial[];
};

export const archivePages: ArchivePage[] = [
  {
    id: "research",
    path: "/archive/research-site-archive",
    items: [
      {
        id: "mindMap",
        image: researchMindMap,
      },
      {
        id: "siteView",
        image: researchSiteView,
      },
      {
        id: "exhibitionPlan",
        image: researchExhibitionPlan,
      },
      {
        id: "questionnaire",
        image: researchQuestionnaire,
      },
    ],
  },
  {
    id: "works",
    path: "/archive/selected-works-path",
    items: [
      {
        id: "monaHatoum",
        image: worksMonaHatoum,
      },
      {
        id: "glennLigon",
        image: worksGlennLigon,
      },
      {
        id: "rantau",
        image: worksRantau,
      },
      {
        id: "lawrenceAbuHamdan",
        image: worksLawrenceAbuHamdan,
      },
      {
        id: "hoTzuNyen",
        image: worksHoTzuNyen,
      },
      {
        id: "felixGonzalezTorres",
        image: worksFelixGonzalezTorres,
      },
      {
        id: "pipilottiRist",
        image: worksPipilottiRist,
      },
      {
        id: "theresaHakKyungCha",
        image: worksTheresaHakKyungCha,
      },
      {
        id: "kanaKim",
        image: worksKanaKim,
      },
      {
        id: "atTheThreshold",
        image: programmeThreshold,
      },
    ],
  },
  {
    id: "programme",
    path: "/archive/public-programme-brochure",
    items: [
      {
        id: "brochureSpread01",
        image: brochureSpread01,
      },
      {
        id: "brochureSpread02",
        image: brochureSpread02,
      },
      {
        id: "brochureSpread03",
        image: brochureSpread03,
      },
      {
        id: "brochureSpread04",
        image: brochureSpread04,
      },
      {
        id: "brochureSpread05",
        image: brochureSpread05,
      },
      {
        id: "brochureSpread06",
        image: brochureSpread06,
      },
      {
        id: "brochureSpread07",
        image: brochureSpread07,
      },
      {
        id: "brochureSpread08",
        image: brochureSpread08,
      },
      {
        id: "brochureSpread09",
        image: brochureSpread09,
      },
      {
        id: "brochureSpread10",
        image: brochureSpread10,
      },
      {
        id: "brochureSpread11",
        image: brochureSpread11,
      },
      {
        id: "brochureSpread12",
        image: brochureSpread12,
      },
      {
        id: "brochureSpread13",
        image: brochureSpread13,
      },
      {
        id: "brochureSpread14",
        image: brochureSpread14,
      },
    ],
  },
];

export function getArchivePageByPath(pathname: string) {
  const normalizedPathname = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;

  return archivePages.find((page) => page.path === normalizedPathname);
}
