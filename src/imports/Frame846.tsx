import svgPaths from "./svg-ao0tv9ywh4";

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

function Frame3() {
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
      <Frame3 />
      <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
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

export default function Frame4() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative size-full">
      <IconButton />
      <FooterLabelB />
    </div>
  );
}