import svgPaths from "./svg-wb0x7212gy";

function Heading() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">Buttons</p>
    </div>
  );
}

function PeopleinIcon() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="peoplein-icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="peoplein-icon">
          <path d={svgPaths.p1ee47200} fill="var(--fill-0, #152B58)" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p25c8b1b0} fill="var(--fill-0, #AC3939)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function TopSubmenuItem() {
  return (
    <div className="backdrop-blur-[2px] bg-white content-stretch flex gap-[8px] h-[48px] items-center justify-center px-[16px] py-[4px] relative rounded-[8px] shrink-0" data-name="top-submenu-item">
      <PeopleinIcon />
      <p className="css-ew64yg font-['Zen_Kaku_Gothic_New:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4e4e4e] text-[14px]">ご入居者様向け</p>
    </div>
  );
}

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

function QuickItems() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center p-[16px] relative rounded-[8px] shrink-0" data-name="quick-items">
      <div aria-hidden="true" className="absolute border border-[#b2a799] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="css-4hzbpn font-['Zen_Kaku_Gothic_New:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4e4e4e] text-[14px] text-center w-[126px]">詳細ページを確認</p>
      <ChevronForwardIcon />
    </div>
  );
}

function ExpandCircleIcon() {
  return (
    <div className="relative size-[64px]" data-name="expand-circle-icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
        <g id="expand-circle-icon">
          <path d={svgPaths.pd40e780} id="Vector" stroke="var(--stroke-0, #4E4E4E)" />
        </g>
      </svg>
    </div>
  );
}

function ExpandCircleIcon1() {
  return (
    <div className="relative shrink-0 size-[64px]" data-name="expand-circle-icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
        <g id="expand-circle-icon">
          <path d={svgPaths.p2d25e300} fill="var(--fill-0, #4E4E4E)" id="Vector" stroke="var(--stroke-0, #4E4E4E)" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-180">
          <ExpandCircleIcon />
        </div>
      </div>
      <ExpandCircleIcon1 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <TopSubmenuItem />
      <QuickItems />
      <Frame />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center leading-[0] not-italic relative shrink-0">
      <div className="css-g0mm18 flex flex-col font-['Zen_Old_Mincho:Regular',sans-serif] justify-end relative shrink-0 text-[#ac3939] text-[30px]">
        <p className="css-ew64yg leading-[normal]">01</p>
      </div>
      <div className="css-g0mm18 flex flex-col font-['Zen_Kaku_Gothic_New:Bold',sans-serif] justify-end relative shrink-0 text-[#152b58] text-[18px] tracking-[0.9px]">
        <p className="css-ew64yg leading-[normal]">空室リスク</p>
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

function QuickItems1() {
  return (
    <div className="bg-[#ebe6e5] relative rounded-[8px] shrink-0 w-full" data-name="quick-items">
      <div aria-hidden="true" className="absolute border border-[#b2a799] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[16px] relative w-full">
          <Frame1 />
          <AddIcon />
        </div>
      </div>
    </div>
  );
}

function RiskCard() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="risk-card">
      <QuickItems1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center leading-[0] not-italic relative shrink-0">
      <div className="css-g0mm18 flex flex-col font-['Zen_Old_Mincho:Regular',sans-serif] justify-end relative shrink-0 text-[#ac3939] text-[30px]">
        <p className="css-ew64yg leading-[normal]">01</p>
      </div>
      <div className="css-g0mm18 flex flex-col font-['Zen_Kaku_Gothic_New:Bold',sans-serif] justify-end relative shrink-0 text-[#152b58] text-[18px] tracking-[0.9px]">
        <p className="css-ew64yg leading-[normal]">空室リスク</p>
      </div>
    </div>
  );
}

function RemoveIcon() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="remove-icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="remove-icon">
          <path d="M5 13V11H19V13H5Z" fill="var(--fill-0, #152B58)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function QuickItems2() {
  return (
    <div className="bg-[#ebe6e5] relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-full" data-name="quick-items">
      <div aria-hidden="true" className="absolute border border-[#b2a799] border-solid inset-0 pointer-events-none rounded-tl-[8px] rounded-tr-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[16px] relative w-full">
          <Frame2 />
          <RemoveIcon />
        </div>
      </div>
    </div>
  );
}

function RiskSubItle1() {
  return (
    <div className="bg-[#d9d3c9] content-stretch flex gap-[17px] items-center pr-[24px] py-[4px] relative shrink-0" data-name="risk-sub-itle">
      <div className="relative shrink-0 size-[6px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
          <circle cx="3" cy="3" fill="var(--fill-0, #FAF5EB)" id="Ellipse 22" r="3" />
        </svg>
      </div>
      <div className="css-g0mm18 flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[#4e4e4e] text-[16px]">
        <p className="css-ew64yg leading-[normal]">{`詳細 `}</p>
      </div>
    </div>
  );
}

function RiskSubItle() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="risk-sub-itle">
      <div className="h-[31px] relative shrink-0 w-[16px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 31">
          <path d="M16 31V0L0 14.8261L16 31Z" fill="var(--fill-0, #D9D3C9)" id="Vector 30" />
        </svg>
      </div>
      <RiskSubItle1 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <RiskSubItle />
      <div className="flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-end leading-[0] min-w-full not-italic relative shrink-0 text-[#4e4e4e] text-[16px] w-[min-content]">
        <p className="css-4hzbpn leading-[normal]">所有している物件に誰も借り手がつかず、空室が発生し家賃収入がゼロになるリスクです。マンション経営を行う上で最大のリスクといえます。</p>
      </div>
    </div>
  );
}

function RiskSubItle3() {
  return (
    <div className="bg-[#d9d3c9] content-stretch flex gap-[17px] items-center pr-[24px] py-[4px] relative shrink-0" data-name="risk-sub-itle">
      <div className="relative shrink-0 size-[6px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
          <circle cx="3" cy="3" fill="var(--fill-0, #FAF5EB)" id="Ellipse 22" r="3" />
        </svg>
      </div>
      <div className="css-g0mm18 flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[#4e4e4e] text-[16px]">
        <p className="css-ew64yg leading-[normal]">リスク対策</p>
      </div>
    </div>
  );
}

function RiskSubItle2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[132px]" data-name="risk-sub-itle">
      <div className="h-[31px] relative shrink-0 w-[16px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 31">
          <path d="M16 31V0L0 14.8261L16 31Z" fill="var(--fill-0, #D9D3C9)" id="Vector 30" />
        </svg>
      </div>
      <RiskSubItle3 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <RiskSubItle2 />
      <div className="flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-end leading-[0] min-w-full not-italic relative shrink-0 text-[#4e4e4e] text-[16px] w-[min-content]">
        <p className="css-4hzbpn leading-[normal]">避けるためには、立地条件の優れたマンションを選ぶことです。東京都心でロケーションを間違わなければ、長期間空室になることはまずありません。弊社で開発・管理する新築マンション・ヴォーガコルテシリーズは、地域を厳選していますし、さらに入居率を高める最新設備が設置されており高い入居率を誇ります。</p>
      </div>
    </div>
  );
}

function QuickItems3() {
  return (
    <div className="bg-white relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-full" data-name="quick-items">
      <div aria-hidden="true" className="absolute border-[#b2a799] border-b border-l border-r border-solid inset-0 pointer-events-none rounded-bl-[8px] rounded-br-[8px]" />
      <div className="content-stretch flex flex-col gap-[32px] items-start px-[16px] py-[24px] relative w-full">
        <Frame3 />
        <Frame4 />
      </div>
    </div>
  );
}

function RiskCard1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="risk-card">
      <QuickItems2 />
      <QuickItems3 />
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex flex-col gap-[12px] items-start p-[32px] relative rounded-[8px] size-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Heading />
      <Frame5 />
      <RiskCard />
      <RiskCard1 />
    </div>
  );
}