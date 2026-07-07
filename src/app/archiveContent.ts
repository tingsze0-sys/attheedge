import researchMindMap from "../assets/archive/research-mind-map.jpg";
import researchSiteView from "../assets/archive/research-site-view.jpg";
import researchExhibitionPlan from "../assets/archive/research-exhibition-plan.jpg";
import researchQuestionnaire from "../assets/archive/research-questionnaire.jpg";
import worksMonaHatoum from "../assets/archive/works-mona-hatoum.jpg";
import worksLawrenceAbuHamdan from "../assets/archive/works-lawrence-abu-hamdan.jpg";
import worksFelixGonzalezTorres from "../assets/archive/works-felix-gonzalez-torres.jpg";
import worksPipilottiRist from "../assets/archive/works-pipilotti-rist.jpg";
import worksKanaKim from "../assets/archive/works-kana-kim.jpg";
import programmeThreshold from "../assets/archive/programme-threshold.jpg";
import programmeTourGuide from "../assets/archive/programme-tour-guide.jpg";
import programmeBrochureThreshold from "../assets/archive/programme-brochure-threshold.jpg";

export type ArchiveMaterial = {
  label: string;
  note: string;
  image: string;
};

export type ArchivePage = {
  id: "research" | "works" | "programme";
  path: string;
  title: string;
  subtitle: string;
  items: ArchiveMaterial[];
};

export const archivePages: ArchivePage[] = [
  {
    id: "research",
    path: "/archive/research-site-archive",
    title: "Research & Site Archive",
    subtitle: "Concept map, Church of the Light site material, visitor route, and participatory prompt.",
    items: [
      {
        label: "01 / Mind Map",
        note: "Research structure and conceptual mapping",
        image: researchMindMap,
      },
      {
        label: "02 / Site View",
        note: "Church site and spatial atmosphere",
        image: researchSiteView,
      },
      {
        label: "03 / Exhibition Plan",
        note: "Visitor path and work placement",
        image: researchExhibitionPlan,
      },
      {
        label: "04 / Questionnaire",
        note: "Participatory research prompt",
        image: researchQuestionnaire,
      },
    ],
  },
  {
    id: "works",
    path: "/archive/selected-works-path",
    title: "Selected Works Path",
    subtitle: "A route through obstruction, sonic evidence, synchronized time, immersion, and material trace.",
    items: [
      {
        label: "01 / Mona Hatoum",
        note: "Bodily obstruction as threshold",
        image: worksMonaHatoum,
      },
      {
        label: "02 / Lawrence Abu Hamdan",
        note: "Voice, contradiction, sonic evidence",
        image: worksLawrenceAbuHamdan,
      },
      {
        label: "03 / Felix Gonzalez-Torres",
        note: "Time, intimacy, synchronized loss",
        image: worksFelixGonzalezTorres,
      },
      {
        label: "04 / Pipilotti Rist",
        note: "Immersive color and interior voice",
        image: worksPipilottiRist,
      },
      {
        label: "05 / Kana Kim",
        note: "Language, material trace, refusal",
        image: worksKanaKim,
      },
    ],
  },
  {
    id: "programme",
    path: "/archive/public-programme-brochure",
    title: "Public Programme & Brochure",
    subtitle: "Audience-facing material: threshold happening, tour guide, and brochure page for the public programme.",
    items: [
      {
        label: "01 / At the Threshold",
        note: "Participatory happening and audience voice",
        image: programmeThreshold,
      },
      {
        label: "02 / Brochure / Tour Guide",
        note: "Visitor guide and exhibition route",
        image: programmeTourGuide,
      },
      {
        label: "03 / Brochure / At the Threshold",
        note: "Public programme page and spatial voice",
        image: programmeBrochureThreshold,
      },
    ],
  },
];

export function getArchivePageByPath(pathname: string) {
  const normalizedPathname = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;

  return archivePages.find((page) => page.path === normalizedPathname);
}
