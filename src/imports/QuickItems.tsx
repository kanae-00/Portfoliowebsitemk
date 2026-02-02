import svgPaths from "./svg-c56g5waw9o";

function ChevronForwardIcon() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="chevron-forward-icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="chevron-forward-icon">
          <path d={svgPaths.p15166600} fill="var(--fill-0, #B2A799)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

export default function QuickItems() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center p-[16px] relative rounded-[8px] size-full" data-name="quick-items">
      <div aria-hidden="true" className="absolute border border-[#b2a799] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="css-4hzbpn font-['Zen_Kaku_Gothic_New:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4e4e4e] text-[14px] text-center w-[126px]">詳細ページを確認</p>
      <ChevronForwardIcon />
    </div>
  );
}