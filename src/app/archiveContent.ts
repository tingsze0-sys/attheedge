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
import programmeTourGuide from "../assets/archive/programme-tour-guide.jpg";
import programmeBrochureThreshold from "../assets/archive/programme-brochure-threshold.jpg";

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
        id: "threshold",
        image: programmeThreshold,
      },
      {
        id: "tourGuide",
        image: programmeTourGuide,
      },
      {
        id: "brochureThreshold",
        image: programmeBrochureThreshold,
      },
    ],
  },
];

export function getArchivePageByPath(pathname: string) {
  const normalizedPathname = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;

  return archivePages.find((page) => page.path === normalizedPathname);
}
