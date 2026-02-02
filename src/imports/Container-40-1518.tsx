function Heading() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[28px] left-0 not-italic text-[#0e1829] text-[18px] top-0 tracking-[-0.4395px]">UX Principles</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="bg-[#4b6333] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.1504px]">1</p>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[27.188px] relative shrink-0 w-[394.563px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[27.2px] left-0 not-italic text-[#4b6333] text-[16px] top-0 tracking-[-0.3125px]">ユースケースごとに情報を切り分け、認知負荷を下げる</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-[#f7f7f0] h-[61.188px] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex gap-[12px] items-start pb-px pl-[17px] pr-px pt-[17px] relative size-full">
        <Container4 />
        <Paragraph />
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="bg-[#4b6333] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.1504px]">2</p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[27.188px] relative shrink-0 w-[319.047px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[27.2px] left-0 not-italic text-[#4b6333] text-[16px] top-0 tracking-[-0.3125px]">ユーザーの利用目的を起点に導線を設計する</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="bg-[#f7f7f0] h-[61.188px] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex gap-[12px] items-start pb-px pl-[17px] pr-px pt-[17px] relative size-full">
        <Container6 />
        <Paragraph1 />
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="bg-[#4b6333] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.1504px]">3</p>
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[27.188px] relative shrink-0 w-[429.125px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[27.2px] left-0 not-italic text-[#4b6333] text-[16px] top-0 tracking-[-0.3125px]">迷わせず、最短距離で目的の情報へ到達できる構造をつくる</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="bg-[#f7f7f0] h-[61.188px] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex gap-[12px] items-start pb-px pl-[17px] pr-px pt-[17px] relative size-full">
        <Container8 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[207.563px] items-start relative shrink-0 w-full" data-name="Container">
      <Container3 />
      <Container5 />
      <Container7 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[247.563px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading />
      <Container2 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[28px] left-0 not-italic text-[#0e1829] text-[18px] top-0 tracking-[-0.4395px]">情報の優先度付け</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[78px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[26px] left-0 not-italic text-[#0e1829] text-[16px] top-0 tracking-[-0.3125px] w-[745px]">マンション入居者、投資用購入・売却者、金融機関、リノベーション希望者といった主要ユースケースを定義し、それぞれに必要な情報を優先的に配置。従来3クリック必要だった情報については、トップページおよびグローバルナビゲーションから直接アクセスできる導線を設計した。</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-[#f7f7f0] h-[134px] relative rounded-br-[8px] rounded-tr-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#a1aa9c] border-l-4 border-solid inset-0 pointer-events-none rounded-br-[8px] rounded-tr-[8px]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start pl-[28px] pt-[8px] relative size-full">
        <Heading1 />
        <Paragraph3 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[28px] left-0 not-italic text-[#0e1829] text-[18px] top-0 tracking-[-0.4395px]">Design Rationale</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[78px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[26px] left-0 not-italic text-[#0e1829] text-[16px] top-0 tracking-[-0.3125px] w-[732px]">情報が並列に配置されていた状態を見直し、カード型UIやメガメニューを採用。異なるセグメントの導線が共存しても視認性を損なわない構造とし、ユーザーが自身の立場に応じて直感的に行動できる設計を目指した。</p>
    </div>
  );
}

function Container10() {
  return (
    <div className="bg-[#f7f7f0] h-[168px] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start pb-px pt-[25px] px-[25px] relative size-full">
        <Heading2 />
        <Paragraph4 />
      </div>
    </div>
  );
}

export default function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative size-full" data-name="Container">
      <Container1 />
      <Container9 />
      <Container10 />
    </div>
  );
}