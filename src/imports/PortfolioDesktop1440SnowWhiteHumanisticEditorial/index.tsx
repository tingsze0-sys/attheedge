import { motion } from "motion/react";
import imgKeyVisualAtTheEdgeOfVoice from "./6e04e0d2a171306c210dea10b7b5d67cb54dcd92.png";
import imgArchiveLinkThumbnailResearchSiteArchive from "./2782bb92a2fabb7ea54e17ebbefabbe3801aa0af.png";
import imgArchiveLinkThumbnailSelectedWorksPath from "./a24be9d85c610dee68206a391b48c51a4deeb5b5.png";
import imgArchiveLinkThumbnailPublicProgrammeBrochure from "./9efed19018c1cc37d70dcd107d10269fb85107d5.png";

function TopNavigation() {
  return <div className="content-stretch flex h-[25px] items-center justify-between overflow-clip relative shrink-0 w-full" data-name="Top Navigation" />;
}

function ChipLeadCuratorialProposal() {
  return (
    <div className="bg-[rgba(233,224,203,0.7)] relative rounded-[1px] shrink-0" data-name="Chip / Lead curatorial proposal">
      <div className="content-stretch flex items-start overflow-clip px-[12px] py-[7px] relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[25px] leading-[1.2] not-italic relative shrink-0 text-[#8e4b37] text-[12px] w-[156px]">Lead curatorial proposal</p>
      </div>
      <div aria-hidden className="absolute border border-[rgba(142,75,55,0.82)] border-solid inset-0 pointer-events-none rounded-[1px]" />
    </div>
  );
}

function ChipSoundSilence() {
  return (
    <div className="bg-[rgba(233,224,203,0.7)] relative rounded-[1px] shrink-0" data-name="Chip / Sound / silence">
      <div className="content-stretch flex items-start overflow-clip px-[12px] py-[7px] relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[25px] leading-[1.2] not-italic relative shrink-0 text-[#66724b] text-[12px] w-[112px]">Sound / silence</p>
      </div>
      <div aria-hidden className="absolute border border-[rgba(102,114,75,0.82)] border-solid inset-0 pointer-events-none rounded-[1px]" />
    </div>
  );
}

function ChipSpatialResearch() {
  return (
    <div className="bg-[rgba(233,224,203,0.7)] relative rounded-[1px] shrink-0" data-name="Chip / Spatial research">
      <div className="content-stretch flex items-start overflow-clip px-[12px] py-[7px] relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[25px] leading-[1.2] not-italic relative shrink-0 text-[#6f543f] text-[12px] w-[126px]">Spatial research</p>
      </div>
      <div aria-hidden className="absolute border border-[rgba(111,84,63,0.82)] border-solid inset-0 pointer-events-none rounded-[1px]" />
    </div>
  );
}

function HeroTags() {
  return (
    <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0" data-name="Hero Tags">
      <ChipLeadCuratorialProposal />
      <ChipSoundSilence />
      <ChipSpatialResearch />
    </div>
  );
}

function HeroCopy() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-start overflow-clip relative shrink-0 w-[610px]" data-name="Hero Copy">
      <HeroTags />
      <div className="[word-break:break-word] font-['Cormorant_Garamond:Bold',sans-serif] font-bold h-[185px] leading-[0] relative shrink-0 text-[#211e19] text-[78px] w-[610px]">
        <p className="leading-[0.96] mb-0">AT THE EDGE</p>
        <p className="leading-[0.96]">OF VOICE</p>
      </div>
      <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold',sans-serif] font-bold h-[278px] leading-[0.96] relative shrink-0 text-[#211e19] text-[78px] w-[610px]">When Identity Speaks before the Self</p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal h-[135px] leading-[1.45] not-italic relative shrink-0 text-[#5f564b] text-[20px] w-[600px]">A Snow White group proposal led by Sze Wa Ting, examining silence as a sonic and political condition shaped by identity, in-betweenness, and the architecture of the Church of the Light.</p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal h-[30px] leading-[1.38] not-italic relative shrink-0 text-[#211e19] text-[14px] w-[600px]">Church of the Light, Osaka / 28 Mar - 30 Apr 2026</p>
    </div>
  );
}

function KeyVisualAtTheEdgeOfVoice() {
  return (
    <div className="h-[371px] relative shrink-0 w-[662px]" data-name="Key Visual / At the Edge of Voice">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgKeyVisualAtTheEdgeOfVoice} />
      <div className="overflow-clip relative rounded-[inherit] size-full" />
      <div aria-hidden className="absolute border border-[rgba(111,84,63,0.55)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function VisualCaption() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Inter:Semi_Bold',sans-serif] font-semibold items-center justify-between leading-[1.2] not-italic overflow-clip relative shrink-0 text-[#6f543f] text-[12px] w-[662px]" data-name="Visual Caption">
      <p className="h-[25px] relative shrink-0 w-[160px]">KEY VISUAL</p>
      <p className="h-[25px] relative shrink-0 w-[360px]">VOICE AS WAVE / SILENCE AS THRESHOLD</p>
    </div>
  );
}

function HeroVisual() {
  return (
    <motion.div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip relative shrink-0 w-[662px]" data-name="Hero Visual">
      <KeyVisualAtTheEdgeOfVoice />
      <VisualCaption />
    </motion.div>
  );
}

function HeroProjectIntroduction() {
  return (
    <div className="content-stretch flex gap-[56px] items-start overflow-clip relative shrink-0 w-full" data-name="Hero / Project Introduction">
      <HeroCopy />
      <HeroVisual />
    </div>
  );
}

function MetaRole() {
  return (
    <div className="bg-[rgba(239,230,210,0.95)] relative rounded-[2px] shrink-0 w-[320px]" data-name="Meta / Role">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[18px] items-start not-italic overflow-clip p-[18px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold h-[24px] leading-[1.2] relative shrink-0 text-[#6f543f] text-[11px] w-[284px]">ROLE</p>
        <p className="font-['Inter:Regular',sans-serif] font-normal h-[60px] leading-[1.38] relative shrink-0 text-[#211e19] text-[18px] w-[284px]">Lead concept framework / project positioning</p>
      </div>
      <div aria-hidden className="absolute border border-[rgba(180,166,143,0.65)] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function MetaVenue() {
  return (
    <div className="bg-[rgba(239,230,210,0.95)] relative rounded-[2px] shrink-0 w-[320px]" data-name="Meta / Venue">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[18px] items-start not-italic overflow-clip p-[18px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold h-[24px] leading-[1.2] relative shrink-0 text-[#6f543f] text-[11px] w-[284px]">VENUE</p>
        <p className="font-['Inter:Regular',sans-serif] font-normal h-[60px] leading-[1.38] relative shrink-0 text-[#211e19] text-[18px] w-[284px]">Church of the Light, Ibaraki, Osaka</p>
      </div>
      <div aria-hidden className="absolute border border-[rgba(180,166,143,0.65)] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function MetaDates() {
  return (
    <div className="bg-[rgba(239,230,210,0.95)] relative rounded-[2px] shrink-0 w-[320px]" data-name="Meta / Dates">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[18px] items-start not-italic overflow-clip p-[18px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold h-[24px] leading-[1.2] relative shrink-0 text-[#6f543f] text-[11px] w-[284px]">DATES</p>
        <p className="font-['Inter:Regular',sans-serif] font-normal h-[35px] leading-[1.38] relative shrink-0 text-[#211e19] text-[18px] w-[284px]">03.28 - 04.30 2026</p>
      </div>
      <div aria-hidden className="absolute border border-[rgba(180,166,143,0.65)] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function MetaFormat() {
  return (
    <div className="bg-[rgba(239,230,210,0.95)] relative rounded-[2px] shrink-0 w-[320px]" data-name="Meta / Format">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[18px] items-start not-italic overflow-clip p-[18px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold h-[24px] leading-[1.2] relative shrink-0 text-[#6f543f] text-[11px] w-[284px]">FORMAT</p>
        <p className="font-['Inter:Regular',sans-serif] font-normal h-[60px] leading-[1.38] relative shrink-0 text-[#211e19] text-[18px] w-[284px]">Curatorial proposal, sound art, moving image</p>
      </div>
      <div aria-hidden className="absolute border border-[rgba(180,166,143,0.65)] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function ProjectMetadata() {
  return (
    <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-name="Project Metadata">
      <MetaRole />
      <MetaVenue />
      <MetaDates />
      <MetaFormat />
    </div>
  );
}

function TextBlockCuratorialPosition() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[18px] items-start overflow-clip relative shrink-0 w-[575px]" data-name="Text Block / Curatorial position">
      <p className="font-['Cormorant_Garamond:Bold',sans-serif] font-bold h-[47px] leading-[1.22] relative shrink-0 text-[#211e19] text-[28px] w-[575px]">Curatorial position</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[115px] leading-[1.45] not-italic relative shrink-0 text-[#5f564b] text-[18px] w-[575px]">The exhibition centers on the in-between state where identity has not yet found a stable language. Silence is treated as an unfinished voice: not the opposite of speech, but the condition that appears before, around, and after speaking.</p>
    </div>
  );
}

function QuotePanel() {
  return (
    <div className="bg-[rgba(239,230,210,0.92)] relative rounded-[2px] shrink-0 w-[705px]" data-name="Quote Panel">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[22px] items-start overflow-clip p-[34px] relative rounded-[inherit] size-full">
        <p className="font-['Cormorant_Garamond:Bold',sans-serif] font-bold h-[132px] leading-[1.22] relative shrink-0 text-[#211e19] text-[32px] w-[637px]">Silence becomes a surface where voice, identity, and the architecture of absence press against one another.</p>
        <p className="font-['Inter:Regular',sans-serif] font-normal h-[60px] leading-[1.45] not-italic relative shrink-0 text-[#5f564b] text-[17px] w-[637px]">The Church of the Light is used as a spatial echo: light, closure, and the cross become devices for listening to what remains unsaid.</p>
      </div>
      <div aria-hidden className="absolute border border-[rgba(180,166,143,0.65)] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function ConceptSection() {
  return (
    <div className="content-stretch flex gap-[48px] items-start overflow-clip relative shrink-0 w-full" data-name="Concept Section">
      <TextBlockCuratorialPosition />
      <QuotePanel />
    </div>
  );
}

function RegisterInBetweenness() {
  return (
    <div className="bg-[rgba(239,230,210,0.88)] relative rounded-[2px] shrink-0 w-[253px]" data-name="Register / In-betweenness">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-start not-italic overflow-clip p-[18px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold h-[31px] leading-[1.2] relative shrink-0 text-[#66724b] text-[17px] w-[217px]">In-betweenness</p>
        <p className="font-['Inter:Regular',sans-serif] font-normal h-[71px] leading-[1.45] relative shrink-0 text-[#5f564b] text-[14px] w-[217px]">Identity appears before it can be named, fixed, or safely translated.</p>
      </div>
      <div aria-hidden className="absolute border border-[rgba(180,166,143,0.65)] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function RegisterVoice() {
  return (
    <div className="bg-[rgba(239,230,210,0.88)] relative rounded-[2px] shrink-0 w-[253px]" data-name="Register / Voice">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-start not-italic overflow-clip p-[18px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold h-[31px] leading-[1.2] relative shrink-0 text-[#66724b] text-[17px] w-[217px]">Voice</p>
        <p className="font-['Inter:Regular',sans-serif] font-normal h-[71px] leading-[1.45] relative shrink-0 text-[#5f564b] text-[14px] w-[217px]">Speech is fragmented, repeated, overwritten, and technically mediated.</p>
      </div>
      <div aria-hidden className="absolute border border-[rgba(180,166,143,0.65)] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function RegisterSilence() {
  return (
    <div className="bg-[rgba(239,230,210,0.88)] relative rounded-[2px] shrink-0 w-[253px]" data-name="Register / Silence">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-start not-italic overflow-clip p-[18px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold h-[31px] leading-[1.2] relative shrink-0 text-[#8e4b37] text-[17px] w-[217px]">Silence</p>
        <p className="font-['Inter:Regular',sans-serif] font-normal h-[51px] leading-[1.45] relative shrink-0 text-[#5f564b] text-[14px] w-[217px]">Silence is framed as pressure, not emptiness.</p>
      </div>
      <div aria-hidden className="absolute border border-[rgba(180,166,143,0.65)] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function RegisterArchitecture() {
  return (
    <div className="bg-[rgba(239,230,210,0.88)] relative rounded-[2px] shrink-0 w-[253px]" data-name="Register / Architecture">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-start not-italic overflow-clip p-[18px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold h-[31px] leading-[1.2] relative shrink-0 text-[#6f543f] text-[17px] w-[217px]">Architecture</p>
        <p className="font-['Inter:Regular',sans-serif] font-normal h-[71px] leading-[1.45] relative shrink-0 text-[#5f564b] text-[14px] w-[217px]">{`Light and absence organize the visitor's sense of confession.`}</p>
      </div>
      <div aria-hidden className="absolute border border-[rgba(180,166,143,0.65)] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function RegisterThreshold() {
  return (
    <div className="bg-[rgba(239,230,210,0.88)] relative rounded-[2px] shrink-0 w-[252px]" data-name="Register / Threshold">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-start not-italic overflow-clip p-[18px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold h-[31px] leading-[1.2] relative shrink-0 text-[#66724b] text-[17px] w-[216px]">Threshold</p>
        <p className="font-['Inter:Regular',sans-serif] font-normal h-[51px] leading-[1.45] relative shrink-0 text-[#5f564b] text-[14px] w-[216px]">The audience enters a zone between saying and withholding.</p>
      </div>
      <div aria-hidden className="absolute border border-[rgba(180,166,143,0.65)] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function ResearchRegisters() {
  return (
    <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-name="Research Registers">
      <RegisterInBetweenness />
      <RegisterVoice />
      <RegisterSilence />
      <RegisterArchitecture />
      <RegisterThreshold />
    </div>
  );
}

function SelectedWorksCopy() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[18px] items-start overflow-clip relative shrink-0 w-[420px]" data-name="Selected Works Copy">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold h-[25px] leading-[1.2] not-italic relative shrink-0 text-[#8e4b37] text-[12px] w-[420px]">SELECTED WORKS</p>
      <p className="font-['Cormorant_Garamond:Bold',sans-serif] font-bold h-[81px] leading-[1.22] relative shrink-0 text-[#211e19] text-[28px] w-[420px]">A route through obstruction, translation, erasure, and return</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[84px] leading-[1.45] not-italic relative shrink-0 text-[#5f564b] text-[17px] w-[420px]">The works list maps a movement from bodily blockage to collective memory, then toward intimate and unstable forms of address.</p>
    </div>
  );
}

function WorksList() {
  return (
    <div className="bg-[rgba(239,230,210,0.92)] relative rounded-[2px] shrink-0 w-[872px]" data-name="Works List">
      <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[24px] relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal h-[60px] leading-[1.45] not-italic relative shrink-0 text-[#5f564b] text-[17px] w-[824px]">{`Mona Hatoum - Impenetrable / Glenn Ligon - Untitled / Lethokuhle Msimang & Veronika Yadukha - RANTAU`}</p>
        <div className="bg-[rgba(180,166,143,0.72)] h-px relative shrink-0 w-full" data-name="Rule" />
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal h-[60px] leading-[1.45] not-italic relative shrink-0 text-[#5f564b] text-[17px] w-[824px]">Lawrence Abu Hamdan - Contra Diction / Ho Tzu Nyen - The Nameless / Felix Gonzalez-Torres - Untitled (Perfect Lovers)</p>
        <div className="bg-[rgba(180,166,143,0.72)] h-px relative shrink-0 w-full" data-name="Rule" />
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal h-[60px] leading-[1.45] not-italic relative shrink-0 text-[#5f564b] text-[17px] w-[824px]">Pipilotti Rist - Administrating Eternity / Theresa Hak Kyung Cha - Mouth to Mouth / Kana Kim - (I) decided to embrace...</p>
      </div>
      <div aria-hidden className="absolute border border-[rgba(180,166,143,0.65)] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function SelectedWorksSection() {
  return (
    <div className="content-stretch flex gap-[36px] items-start overflow-clip relative shrink-0 w-full" data-name="Selected Works Section">
      <SelectedWorksCopy />
      <WorksList />
    </div>
  );
}

function ArchiveLinkThumbnailResearchSiteArchive() {
  return (
    <div className="h-[180px] pointer-events-none relative shrink-0 w-[380px]" data-name="Archive Link Thumbnail / Research & Site Archive">
      <img alt="" className="absolute inset-0 max-w-none object-cover size-full" src={imgArchiveLinkThumbnailResearchSiteArchive} />
      <div aria-hidden className="absolute border border-[rgba(111,84,63,0.45)] border-solid inset-0" />
    </div>
  );
}

function ArchiveLinkResearchSiteArchive() {
  return (
    <div className="bg-[#efe6d2] relative rounded-[2px] shrink-0 w-[416px]" data-name="Archive Link / Research & Site Archive">
      <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[18px] relative rounded-[inherit] size-full">
        <ArchiveLinkThumbnailResearchSiteArchive />
        <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold',sans-serif] font-bold h-[36px] leading-[1.16] relative shrink-0 text-[#211e19] text-[22px] w-[380px]">{`Research & Site Archive`}</p>
        <a className="[word-break:break-word] block font-['Inter:Semi_Bold',sans-serif] font-semibold h-[28px] leading-[0] not-italic relative shrink-0 text-[#8e4b37] text-[14px] w-[380px]" href="https://www.figma.com/design/5MAz1zkUlIiVSlA8cYG58E?node-id=15-2" target="_blank">
          <p className="cursor-pointer leading-[1.26]">Open linked frame</p>
        </a>
      </div>
      <div aria-hidden className="absolute border border-[#b4a68f] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function ArchiveLinkThumbnailSelectedWorksPath() {
  return (
    <div className="h-[180px] pointer-events-none relative shrink-0 w-[380px]" data-name="Archive Link Thumbnail / Selected Works Path">
      <img alt="" className="absolute inset-0 max-w-none object-cover size-full" src={imgArchiveLinkThumbnailSelectedWorksPath} />
      <div aria-hidden className="absolute border border-[rgba(111,84,63,0.45)] border-solid inset-0" />
    </div>
  );
}

function ArchiveLinkSelectedWorksPath() {
  return (
    <div className="bg-[#efe6d2] relative rounded-[2px] shrink-0 w-[416px]" data-name="Archive Link / Selected Works Path">
      <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[18px] relative rounded-[inherit] size-full">
        <ArchiveLinkThumbnailSelectedWorksPath />
        <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold',sans-serif] font-bold h-[36px] leading-[1.16] relative shrink-0 text-[#211e19] text-[22px] w-[380px]">Selected Works Path</p>
        <a className="[word-break:break-word] block font-['Inter:Semi_Bold',sans-serif] font-semibold h-[28px] leading-[0] not-italic relative shrink-0 text-[#66724b] text-[14px] w-[380px]" href="https://www.figma.com/design/5MAz1zkUlIiVSlA8cYG58E?node-id=15-25" target="_blank">
          <p className="cursor-pointer leading-[1.26]">Open linked frame</p>
        </a>
      </div>
      <div aria-hidden className="absolute border border-[#b4a68f] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function ArchiveLinkThumbnailPublicProgrammeBrochure() {
  return (
    <div className="h-[180px] pointer-events-none relative shrink-0 w-[380px]" data-name="Archive Link Thumbnail / Public Programme & Brochure">
      <img alt="" className="absolute inset-0 max-w-none object-cover size-full" src={imgArchiveLinkThumbnailPublicProgrammeBrochure} />
      <div aria-hidden className="absolute border border-[rgba(111,84,63,0.45)] border-solid inset-0" />
    </div>
  );
}

function ArchiveLinkPublicProgrammeBrochure() {
  return (
    <div className="bg-[#efe6d2] relative rounded-[2px] shrink-0 w-[416px]" data-name="Archive Link / Public Programme & Brochure">
      <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[18px] relative rounded-[inherit] size-full">
        <ArchiveLinkThumbnailPublicProgrammeBrochure />
        <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold',sans-serif] font-bold h-[36px] leading-[1.16] relative shrink-0 text-[#211e19] text-[22px] w-[380px]">{`Public Programme & Brochure`}</p>
        <a className="[word-break:break-word] block font-['Inter:Semi_Bold',sans-serif] font-semibold h-[28px] leading-[0] not-italic relative shrink-0 text-[#6f543f] text-[14px] w-[380px]" href="https://www.figma.com/design/5MAz1zkUlIiVSlA8cYG58E?node-id=15-52" target="_blank">
          <p className="cursor-pointer leading-[1.26]">Open linked frame</p>
        </a>
      </div>
      <div aria-hidden className="absolute border border-[#b4a68f] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function ArchiveLinkCards() {
  return (
    <div className="content-stretch flex gap-[22px] items-start overflow-clip relative shrink-0 w-full" data-name="Archive Link Cards">
      <ArchiveLinkResearchSiteArchive />
      <ArchiveLinkSelectedWorksPath />
      <ArchiveLinkPublicProgrammeBrochure />
    </div>
  );
}

function ProjectArchiveLinks() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-name="Project Archive Links">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[25px] leading-[1.2] not-italic relative shrink-0 text-[#8e4b37] text-[12px] w-[1328px]">PROJECT ARCHIVE LINKS</p>
      <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold',sans-serif] font-bold h-[92px] leading-[1.12] relative shrink-0 text-[#211e19] text-[34px] w-[760px]">Open the project materials as linked archive pages</p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal h-[57px] leading-[1.45] not-italic relative shrink-0 text-[#5f564b] text-[16px] w-[880px]">The main page keeps the curatorial reading clear. Full visual material is organized in separate linked Figma frames: research and site, selected works, and public programme.</p>
      <ArchiveLinkCards />
    </div>
  );
}

function PersonalLeft() {
  return (
    <div className="content-stretch flex flex-col gap-[18px] items-start overflow-clip relative shrink-0 w-[410px]" data-name="Personal Left">
      <p className="font-['Cormorant_Garamond:Bold','Noto_Sans_JP:Bold','Noto_Sans_SC:Bold',sans-serif] font-bold h-[47px] leading-[1.2] relative shrink-0 text-[#f3ebd9] text-[28px] w-[410px]">丁诗桦 / SZE WA TING</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[62px] leading-[1.42] not-italic relative shrink-0 text-[#d7cebc] text-[18px] w-[410px]">Research-based artist and curatorial practitioner</p>
    </div>
  );
}

function PersonalRight() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[18px] items-start leading-[1.42] not-italic overflow-clip relative shrink-0 text-[#d7cebc] w-[808px]" data-name="Personal Right">
      <p className="h-[91px] relative shrink-0 text-[19px] w-[808px]">{`Working across artistic practice, theoretical research, cultural communication, and expanded curation, Sze Wa Ting's practice connects contemporary art, digital culture, platform capitalism, and decentralized curatorial methods.`}</p>
      <p className="h-[53px] relative shrink-0 text-[15px] w-[808px]">Education: BA Fine Art, University of the Arts London, 2022-2025 / MA Creative Media (Expanded Curation), City University of Hong Kong, 2025-2026</p>
    </div>
  );
}

function PersonalPositioning() {
  return (
    <div className="bg-[rgba(43,41,36,0.96)] relative rounded-[2px] shrink-0 w-full" data-name="Personal Positioning">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[42px] items-start p-[34px] relative size-full">
          <PersonalLeft />
          <PersonalRight />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[rgba(111,84,63,0.35)] border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

export default function PortfolioDesktop1440SnowWhiteHumanisticEditorial() {
  return (
    <div className="bg-[#e9e0cb] content-stretch flex flex-col gap-[58px] items-start pb-[56px] pt-[48px] px-[56px] relative size-full" data-name="Portfolio / Desktop 1440 - Snow White / Humanistic Editorial">
      <TopNavigation />
      <div className="bg-[rgba(180,166,143,0.72)] h-px relative shrink-0 w-full" data-name="Rule" />
      <HeroProjectIntroduction />
      <ProjectMetadata />
      <ConceptSection />
      <ResearchRegisters />
      <SelectedWorksSection />
      <ProjectArchiveLinks />
      <PersonalPositioning />
      <div className="absolute bg-[rgba(142,75,55,0.32)] h-[8px] left-[56px] top-[150px] w-[54px]" data-name="Archive tape / desktop top" />
      <div className="absolute bg-[rgba(142,75,55,0.32)] h-[8px] left-[1300px] top-[2711px] w-[54px]" data-name="Archive tape / desktop bio" />
    </div>
  );
}