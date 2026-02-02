import svgPaths from "./svg-y9oqv22hsu";

function Frame() {
  return (
    <div className="content-stretch flex gap-[8px] items-center leading-[0] not-italic relative shrink-0 whitespace-nowrap">
      <div className="flex flex-col font-['Zen_Old_Mincho:Regular',sans-serif] justify-end relative shrink-0 text-[#ac3939] text-[30px]">
        <p className="leading-[normal]">01</p>
      </div>
      <div className="flex flex-col font-['Zen_Kaku_Gothic_New:Bold',sans-serif] justify-end relative shrink-0 text-[#152b58] text-[18px] tracking-[0.9px]">
        <p className="leading-[normal]">空室リスク</p>
      </div>
    </div>
  );
}

function AddIcon() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="add-icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="add-icon">
          <path d={svgPaths.p2a6e0600} fill="var(--fill-0, #152B58)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function QuickItems() {
  return (
    <div className="bg-[#ebe6e5] relative rounded-[8px] shrink-0 w-full" data-name="quick-items">
      <div aria-hidden="true" className="absolute border border-[#b2a799] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[16px] relative w-full">
          <Frame />
          <AddIcon />
        </div>
      </div>
    </div>
  );
}

export default function RiskCard() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="risk-card">
      <QuickItems />
    </div>
  );
}