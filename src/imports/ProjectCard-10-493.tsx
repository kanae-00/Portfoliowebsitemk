import svgPaths from "./svg-rdiy47pm14";

function SampleImg() {
  return (
    <div className="bg-[#697065] content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px min-w-px relative rounded-tl-[8px] rounded-tr-[8px] w-full" data-name="SampleImg">
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#fefffc] text-[20px]">IMAGE</p>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <p className="css-4hzbpn flex-[1_0_0] font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.75] min-h-px min-w-px relative text-[#0e1829] text-[20px] tracking-[0.8px]" style={{ fontFeatureSettings: "'pwid'" }}>
        不動産業界コーポレートリニューアル
      </p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[1.75] relative shrink-0 text-[#4e534b] text-[14px] tracking-[0.56px]" style={{ fontFeatureSettings: "'pwid'" }}>
        既存の管理画面を全面的に再設計し、操作性とデータ視認性を向上
      </p>
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d="M5.33333 1.33333V4" id="Vector" stroke="var(--stroke-0, #697065)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10.6667 1.33333V4" id="Vector_2" stroke="var(--stroke-0, #697065)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p3ee34580} id="Vector_3" stroke="var(--stroke-0, #697065)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2 6.66666H14" id="Vector_4" stroke="var(--stroke-0, #697065)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p125f6e00} id="Vector_5" stroke="var(--stroke-0, #697065)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function CaseStudyIcon() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-name="CaseStudyIcon">
      <Frame />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <CaseStudyIcon />
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4e534b] text-[14px]">2025年1月</p>
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4e534b] text-[14px]">-</p>
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4e534b] text-[14px]">2025年7月</p>
    </div>
  );
}

function Badge() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex items-center px-[9px] py-[5px] relative rounded-[6px] shrink-0" data-name="Badge">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#0e1829] text-[12px]">WEBサイト</p>
    </div>
  );
}

function Badge1() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex items-center px-[9px] py-[5px] relative rounded-[6px] shrink-0" data-name="Badge">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#0e1829] text-[12px]">不動産・建築</p>
    </div>
  );
}

function Badge2() {
  return (
    <div className="bg-white content-stretch flex items-center px-[9px] py-[5px] relative rounded-[6px] shrink-0" data-name="Badge">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4b6333] text-[12px]">UI/UX / Frontend</p>
    </div>
  );
}

function Badge3() {
  return (
    <div className="bg-white content-stretch flex items-center px-[9px] py-[5px] relative rounded-[6px] shrink-0" data-name="Badge">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4b6333] text-[12px]">UI/UX / Frontend</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Badge />
      <Badge1 />
      <Badge2 />
      <Badge3 />
    </div>
  );
}

function Container1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative w-full">
        <Container2 />
        <Paragraph />
        <Frame1 />
        <Container3 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex items-start pb-[24px] pt-[16px] px-[16px] relative w-full">
        <Container1 />
      </div>
    </div>
  );
}

export default function ProjectCard() {
  return (
    <div className="relative rounded-[16px] size-full" data-name="ProjectCard">
      <div className="content-stretch flex flex-col items-start min-h-[inherit] overflow-clip relative rounded-[inherit] size-full">
        <SampleImg />
        <Container />
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}