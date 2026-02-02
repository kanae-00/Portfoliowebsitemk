import svgPaths from "@/imports/svg-st2ifetfbr";
import imgImage41 from "figma:asset/9c706feb565d209798abe271c9604a4395a4a1e4.png";

function Heading() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Heading 6">
      <p className="absolute font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">会社情報関連カード：角丸・ボーダー無しで統一</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-[#ebe6e5] content-stretch flex gap-[10px] h-[240px] items-center justify-center overflow-clip relative rounded-[16px] shrink-0 w-full">
      <div className="h-[240px] relative shrink-0 w-[253.2px]" data-name="image 41">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-full left-[-11.04%] max-w-none top-0 w-[134.08%]" src={imgImage41} />
        </div>
      </div>
    </div>
  );
}

function NewsCategoryItem() {
  return (
    <div className="content-stretch flex items-center justify-center min-w-[100px] p-[8px] relative shrink-0" data-name="news-category-item">
      <div aria-hidden="true" className="absolute border border-[#4e4e4e] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-[1_0_0] flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#4e4e4e] text-[14px] text-center">
        <p className="leading-[normal] whitespace-pre-wrap">物件情報</p>
      </div>
    </div>
  );
}

function NewsCategoryWrap() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full" data-name="news-category-wrap">
      <div className="flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4e4e4e] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">2025/01/07</p>
      </div>
      <NewsCategoryItem />
    </div>
  );
}

function Span() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[240px] relative shrink-0 w-[240px]" data-name="<span>">
      <div className="flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4e4e4e] text-[16px] w-full">
        <p className="leading-[normal] whitespace-pre-wrap">ヴォーガコルテ狛江分譲開始</p>
      </div>
    </div>
  );
}

function Div() {
  return (
    <div className="content-stretch flex h-[92px] items-start relative shrink-0" data-name="<div>">
      <Span />
    </div>
  );
}

function NewsItem() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="news-item">
      <div aria-hidden="true" className="absolute border-0 border-[#4e4e4e] border-solid inset-0 pointer-events-none" />
      <NewsCategoryWrap />
      <Div />
    </div>
  );
}

function NewsCardItems() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[392px] items-start relative shrink-0" data-name="news-card-items">
      <Frame />
      <NewsItem />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center leading-[normal] not-italic relative shrink-0">
      <p className="font-['Zen_Old_Mincho:Bold',sans-serif] relative shrink-0 text-[#b2a799] text-[18px]">OUTLINE</p>
      <p className="font-['Zen_Kaku_Gothic_New:Bold',sans-serif] relative shrink-0 text-[#4e4e4e] text-[30px]">会社概要</p>
    </div>
  );
}

function Line() {
  return (
    <div className="h-[72.36px] relative w-[307.53px]" data-name="line">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 307.53 72.36">
        <g clipPath="url(#clip0_100_871)" id="line">
          <path d={svgPaths.p1280180} id="Vector 115" stroke="var(--stroke-0, #D9D3C9)" strokeWidth="5" />
        </g>
        <defs>
          <clipPath id="clip0_100_871">
            <rect fill="white" height="72.36" width="307.53" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function CompanyCard() {
  return (
    <div className="bg-[#ebe6e5] content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[64px] pt-[24px] px-[16px] relative rounded-[16px] shrink-0 w-[360px]" data-name="company-card">
      <Frame1 />
      <div className="font-['Zen_Kaku_Gothic_New:Regular','Noto_Sans:Regular',sans-serif] leading-[normal] min-w-full relative shrink-0 text-[#4e4e4e] text-[16px] w-[min-content] whitespace-pre-wrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 400" }}>
        <p className="mb-0">{`豊富な実績に基づいた確かな信頼で、幅広い不動産サービスを提供しています。 `}</p>
        <p>&nbsp;</p>
      </div>
      <div className="absolute flex h-[120.467px] items-center justify-center left-[81px] top-[159px] w-[315.133px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-[-9.17deg]">
          <Line />
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <NewsCardItems />
      <CompanyCard />
    </div>
  );
}

export function CompanyNewsCards() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative size-full">
      <Heading />
      <Frame2 />
    </div>
  );
}
