function Heading() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[28px] left-0 not-italic text-[#0e1829] text-[18px] top-0 tracking-[-0.4395px]">既存UIの問題点</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[60px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#4b6333] text-[14px] top-0 tracking-[-0.1504px] w-[210px]">ユーザーの利用目的を起点とした情報設計・導線設計が行われていない</p>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute bg-[#f7f7f0] content-stretch flex flex-col h-[94px] items-start left-0 pb-px pt-[17px] px-[17px] rounded-[8px] top-0 w-[252.656px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Paragraph />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[40px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#4b6333] text-[14px] top-0 tracking-[-0.1504px] w-[210px]">企業ブランドが十分に反映されたUIデザインになっていない</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute bg-[#f7f7f0] content-stretch flex flex-col h-[94px] items-start left-[264.66px] pb-px pt-[17px] px-[17px] rounded-[8px] top-0 w-[252.672px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Paragraph1 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[60px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#4b6333] text-[14px] top-0 tracking-[-0.1504px] w-[213px]">更新頻度の高いコンテンツをCMSで適切に管理できておらず、情報の鮮度が保てていない</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute bg-[#f7f7f0] content-stretch flex flex-col h-[94px] items-start left-[529.33px] pb-px pt-[17px] px-[17px] rounded-[8px] top-0 w-[252.672px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Paragraph2 />
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[60px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#4b6333] text-[14px] top-0 tracking-[-0.1504px] w-[210px]">情報更新を外部制作会社に依存しており、更新対応に時間がかかっている</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute bg-[#f7f7f0] content-stretch flex flex-col h-[94px] items-start left-0 pb-px pt-[17px] px-[17px] rounded-[8px] top-[106px] w-[252.656px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Paragraph3 />
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[200px] relative shrink-0 w-full" data-name="Container">
      <Container2 />
      <Container3 />
      <Container4 />
      <Container5 />
    </div>
  );
}

export default function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative size-full" data-name="Container">
      <Heading />
      <Container1 />
    </div>
  );
}