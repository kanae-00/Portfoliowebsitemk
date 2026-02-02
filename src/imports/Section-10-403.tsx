import svgPaths from "./svg-1zhn9f0440";

function Text() {
  return (
    <div className="h-[20px] relative shrink-0 w-[33.563px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-[0.5px] tracking-[-0.1504px]">Filter</p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-4hzbpn font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#4b6333] text-[14px] top-[0.5px] tracking-[-0.1504px] w-[65px]">3 projects</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[20px] relative shrink-0 w-[110.43px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Text />
        <Text1 />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[33px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#bec6b9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-px pr-[695.57px] relative size-full">
          <Container2 />
        </div>
      </div>
    </div>
  );
}

function FilterChip() {
  return (
    <div className="absolute bg-white content-stretch flex h-[34px] items-center left-0 px-[13px] py-[7px] rounded-[6px] top-0 w-[135.484px]" data-name="FilterChip">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#4b6333] text-[14px] text-center tracking-[-0.1504px]">UI/UX / Frontend</p>
    </div>
  );
}

function FilterChip1() {
  return (
    <div className="absolute bg-white content-stretch flex h-[34px] items-center left-[143.48px] px-[13px] py-[7px] rounded-[6px] top-0 w-[97.031px]" data-name="FilterChip">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#4b6333] text-[14px] text-center tracking-[-0.1504px]">UI/UX / PM</p>
    </div>
  );
}

function FilterChip2() {
  return (
    <div className="absolute bg-white content-stretch flex h-[34px] items-center left-[248.52px] px-[13px] py-[7px] rounded-[6px] top-0 w-[111.469px]" data-name="FilterChip">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#4b6333] text-[14px] text-center tracking-[-0.1504px]">Webサービス</p>
    </div>
  );
}

function FilterChip3() {
  return (
    <div className="absolute bg-white content-stretch flex h-[34px] items-center left-[367.98px] px-[13px] py-[7px] rounded-[6px] top-0 w-[135.625px]" data-name="FilterChip">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#4b6333] text-[14px] text-center tracking-[-0.1504px]">デザインシステム</p>
    </div>
  );
}

function FilterChip4() {
  return (
    <div className="absolute bg-white content-stretch flex h-[34px] items-center left-[511.61px] px-[13px] py-[7px] rounded-[6px] top-0 w-[108.461px]" data-name="FilterChip">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#4b6333] text-[14px] text-center tracking-[-0.1504px]">業務システム</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[34px] relative shrink-0 w-full" data-name="Container">
      <FilterChip />
      <FilterChip1 />
      <FilterChip2 />
      <FilterChip3 />
      <FilterChip4 />
    </div>
  );
}

function Container() {
  return (
    <div className="bg-white h-[125px] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-px pt-[21px] px-[21px] relative size-full">
        <Container1 />
        <Container3 />
      </div>
    </div>
  );
}

function SampleImg() {
  return (
    <div className="bg-[#697065] content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px min-w-px relative rounded-tl-[8px] rounded-tr-[8px] w-full" data-name="SampleImg">
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#fefffc] text-[20px]">IMAGE</p>
    </div>
  );
}

function Container7() {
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

function Frame3() {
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

function Container8() {
  return (
    <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Badge />
      <Badge1 />
      <Badge2 />
      <Badge3 />
    </div>
  );
}

function Container6() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative w-full">
        <Container7 />
        <Paragraph />
        <Frame3 />
        <Container8 />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex items-start pb-[24px] pt-[16px] px-[16px] relative w-full">
        <Container6 />
      </div>
    </div>
  );
}

function ProjectCard() {
  return (
    <div className="flex-[1_0_0] h-[516px] min-h-[516px] min-w-px relative rounded-[16px]" data-name="ProjectCard">
      <div className="content-stretch flex flex-col items-start min-h-[inherit] overflow-clip relative rounded-[inherit] size-full">
        <SampleImg />
        <Container5 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function SampleImg1() {
  return (
    <div className="bg-[#697065] content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px min-w-px relative rounded-tl-[8px] rounded-tr-[8px] w-full" data-name="SampleImg">
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#fefffc] text-[20px]">IMAGE</p>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <p className="css-4hzbpn flex-[1_0_0] font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.75] min-h-px min-w-px relative text-[#0e1829] text-[20px] tracking-[0.8px]" style={{ fontFeatureSettings: "'pwid'" }}>
        不動産業界コーポレートリニューアル
      </p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[1.75] relative shrink-0 text-[#4e534b] text-[14px] tracking-[0.56px]" style={{ fontFeatureSettings: "'pwid'" }}>
        既存の管理画面を全面的に再設計し、操作性とデータ視認性を向上
      </p>
    </div>
  );
}

function Frame1() {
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

function CaseStudyIcon1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-name="CaseStudyIcon">
      <Frame1 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <CaseStudyIcon1 />
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4e534b] text-[14px]">2025年1月</p>
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4e534b] text-[14px]">-</p>
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4e534b] text-[14px]">2025年7月</p>
    </div>
  );
}

function Badge4() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex items-center px-[9px] py-[5px] relative rounded-[6px] shrink-0" data-name="Badge">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#0e1829] text-[12px]">WEBサイト</p>
    </div>
  );
}

function Badge5() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex items-center px-[9px] py-[5px] relative rounded-[6px] shrink-0" data-name="Badge">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#0e1829] text-[12px]">不動産・建築</p>
    </div>
  );
}

function Badge6() {
  return (
    <div className="bg-white content-stretch flex items-center px-[9px] py-[5px] relative rounded-[6px] shrink-0" data-name="Badge">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4b6333] text-[12px]">UI/UX / Frontend</p>
    </div>
  );
}

function Badge7() {
  return (
    <div className="bg-white content-stretch flex items-center px-[9px] py-[5px] relative rounded-[6px] shrink-0" data-name="Badge">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4b6333] text-[12px]">UI/UX / Frontend</p>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Badge4 />
      <Badge5 />
      <Badge6 />
      <Badge7 />
    </div>
  );
}

function Container10() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative w-full">
        <Container11 />
        <Paragraph1 />
        <Frame4 />
        <Container12 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex items-start pb-[24px] pt-[16px] px-[16px] relative w-full">
        <Container10 />
      </div>
    </div>
  );
}

function ProjectCard1() {
  return (
    <div className="flex-[1_0_0] h-[516px] min-h-[516px] min-w-px relative rounded-[16px]" data-name="ProjectCard">
      <div className="content-stretch flex flex-col items-start min-h-[inherit] overflow-clip relative rounded-[inherit] size-full">
        <SampleImg1 />
        <Container9 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function SampleImg2() {
  return (
    <div className="bg-[#697065] content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px min-w-px relative rounded-tl-[8px] rounded-tr-[8px] w-full" data-name="SampleImg">
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#fefffc] text-[20px]">IMAGE</p>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <p className="css-4hzbpn flex-[1_0_0] font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.75] min-h-px min-w-px relative text-[#0e1829] text-[20px] tracking-[0.8px]" style={{ fontFeatureSettings: "'pwid'" }}>
        不動産業界コーポレートリニューアル
      </p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[1.75] relative shrink-0 text-[#4e534b] text-[14px] tracking-[0.56px]" style={{ fontFeatureSettings: "'pwid'" }}>
        既存の管理画面を全面的に再設計し、操作性とデータ視認性を向上
      </p>
    </div>
  );
}

function Frame2() {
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

function CaseStudyIcon2() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-name="CaseStudyIcon">
      <Frame2 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <CaseStudyIcon2 />
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4e534b] text-[14px]">2025年1月</p>
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4e534b] text-[14px]">-</p>
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4e534b] text-[14px]">2025年7月</p>
    </div>
  );
}

function Badge8() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex items-center px-[9px] py-[5px] relative rounded-[6px] shrink-0" data-name="Badge">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#0e1829] text-[12px]">WEBサイト</p>
    </div>
  );
}

function Badge9() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex items-center px-[9px] py-[5px] relative rounded-[6px] shrink-0" data-name="Badge">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#0e1829] text-[12px]">不動産・建築</p>
    </div>
  );
}

function Badge10() {
  return (
    <div className="bg-white content-stretch flex items-center px-[9px] py-[5px] relative rounded-[6px] shrink-0" data-name="Badge">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4b6333] text-[12px]">UI/UX / Frontend</p>
    </div>
  );
}

function Badge11() {
  return (
    <div className="bg-white content-stretch flex items-center px-[9px] py-[5px] relative rounded-[6px] shrink-0" data-name="Badge">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#4b6333] text-[12px]">UI/UX / Frontend</p>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Badge8 />
      <Badge9 />
      <Badge10 />
      <Badge11 />
    </div>
  );
}

function Container14() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative w-full">
        <Container15 />
        <Paragraph2 />
        <Frame5 />
        <Container16 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex items-start pb-[24px] pt-[16px] px-[16px] relative w-full">
        <Container14 />
      </div>
    </div>
  );
}

function ProjectCard2() {
  return (
    <div className="flex-[1_0_0] h-[516px] min-h-[516px] min-w-px relative rounded-[16px]" data-name="ProjectCard">
      <div className="content-stretch flex flex-col items-start min-h-[inherit] overflow-clip relative rounded-[inherit] size-full">
        <SampleImg2 />
        <Container13 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-start flex flex-wrap gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <ProjectCard />
      <ProjectCard1 />
      <ProjectCard2 />
    </div>
  );
}

export default function Section() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start p-[80px] relative size-full" data-name="Section">
      <div className="css-g0mm18 flex flex-col font-['Playfair_Display:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#4b6333] text-[60px]">
        <p className="css-ew64yg leading-[normal]">{`Projects `}</p>
      </div>
      <Container />
      <Container4 />
    </div>
  );
}