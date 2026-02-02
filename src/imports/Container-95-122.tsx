import svgPaths from "./svg-daz1d11gjq";

function Heading() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">Buttons</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p1512b0b0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <Frame />
      <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[16px] text-right text-white whitespace-nowrap">
        <p className="leading-[24px]">レーベルから探す</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d="M5.5 3L10.5 8L5.5 13" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function IconButton() {
  return (
    <div className="bg-[#374151] content-stretch flex h-[56px] items-center justify-between p-[16px] relative shrink-0 w-[320px]" data-name="icon_button">
      <Frame4 />
      <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153.5" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <Frame1 />
        </div>
      </div>
    </div>
  );
}

function Div() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px min-w-px relative" data-name="<div>">
      <div className="flex flex-col font-['Noto_Sans_JP:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#121212] text-[12px] w-full">
        <p className="leading-[16px] whitespace-pre-wrap">G-Lish</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d="M6 3L11 8L6 13" id="Vector" stroke="var(--stroke-0, #F4AF00)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function FooterLabelB() {
  return (
    <div className="bg-white content-stretch flex h-[64px] items-center justify-between max-h-[64px] min-h-[64px] p-[16px] relative rounded-[4px] shrink-0 w-[175px]" data-name="footer_label_B">
      <div aria-hidden="true" className="absolute border border-[#9ca3af] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <Div />
      <Frame2 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0">
      <IconButton />
      <FooterLabelB />
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p6b12f00} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-br-[8px] rounded-tr-[8px]" data-name="button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Frame3 />
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex items-center pr-[16px] py-[4px] relative shrink-0" data-name="button">
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[12px] text-right w-[192px]">
        <p className="leading-[16px] whitespace-pre-wrap">検索したい作品名、カテゴリを入力</p>
      </div>
    </div>
  );
}

function SearchBox() {
  return (
    <div className="bg-white content-stretch flex h-[44px] items-center justify-center relative rounded-[4px] shrink-0 w-[256px]" data-name="Search_box">
      <div aria-hidden="true" className="absolute border border-[#9ca3af] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <Button />
      <Button1 />
    </div>
  );
}

function Div1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[8px] shrink-0" data-name="div">
      <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-right text-white whitespace-nowrap">
        <p className="leading-[20px]">ご感想・お問合せ</p>
      </div>
    </div>
  );
}

function ButtonB() {
  return (
    <div className="bg-[#374151] content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" data-name="button_B">
      <Div1 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[24px] items-center justify-end relative shrink-0">
      <SearchBox />
      <ButtonB />
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex flex-col gap-[12px] items-start p-[32px] relative rounded-[8px] size-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Heading />
      <Frame6 />
      <Frame5 />
    </div>
  );
}