function Heading() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[28px] left-0 not-italic text-[#0e1829] text-[18px] top-0 tracking-[-0.4395px]">リノベーション検討者がマンションリノベーションを検討する</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-[#4b6333] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.1504px]">1</p>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[31.188px] relative shrink-0 w-[349.125px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[27.2px] left-0 not-italic text-[#0e1829] text-[16px] top-[4px] tracking-[-0.3125px]">トップページから「フルリノベーションマンション」を選択</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[16px] h-[32px] items-start relative shrink-0 w-full" data-name="Container">
      <Container3 />
      <Paragraph />
    </div>
  );
}

function Container5() {
  return (
    <div className="bg-[#4b6333] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.1504px]">2</p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[31.188px] relative shrink-0 w-[192px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[27.2px] left-0 not-italic text-[#0e1829] text-[16px] top-[4px] tracking-[-0.3125px]">販売実績やこだわりポイントを閲覧</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex gap-[16px] h-[32px] items-start relative shrink-0 w-full" data-name="Container">
      <Container5 />
      <Paragraph1 />
    </div>
  );
}

function Container7() {
  return (
    <div className="bg-[#4b6333] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.1504px]">3</p>
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[31.188px] relative shrink-0 w-[239.203px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[27.2px] left-0 not-italic text-[#0e1829] text-[16px] top-[4px] tracking-[-0.3125px]">問い合わせフォームから資料請求</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[16px] h-[32px] items-start relative shrink-0 w-full" data-name="Container">
      <Container7 />
      <Paragraph2 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[120px] items-start relative shrink-0 w-full" data-name="Container">
      <Container2 />
      <Container4 />
      <Container6 />
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex flex-col gap-[16px] items-start pb-px pt-[25px] px-[25px] relative rounded-[8px] size-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Heading />
      <Container1 />
    </div>
  );
}