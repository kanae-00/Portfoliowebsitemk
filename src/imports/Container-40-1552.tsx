function Heading() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[28px] left-0 not-italic text-[#0e1829] text-[18px] top-0 tracking-[-0.4395px]">画面構造</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[52px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[26px] left-0 not-italic text-[#0e1829] text-[16px] top-0 tracking-[-0.3125px] w-[718px]">トップページを起点に、利用目的別の導線を明確化。サービス情報・会社情報・採用情報の境界を整理し、各情報カテゴリが混在しない構造とした。</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute bg-[#f7f7f0] border border-[#bec6b9] border-solid h-[30px] left-0 rounded-[4px] top-0 w-[69.703px]" data-name="Container">
      <p className="absolute css-ew64yg font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-[12px] not-italic text-[#0e1829] text-[14px] top-[4px] tracking-[-0.1504px]">Level 1</p>
    </div>
  );
}

function Text() {
  return (
    <div className="absolute h-[20px] left-[77.7px] top-[5px] w-[12.531px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#858d80] text-[14px] top-0 tracking-[-0.1504px]">→</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute bg-[#c3d8ae] border border-[#a1aa9c] border-solid h-[30px] left-[98.23px] rounded-[4px] top-0 w-[71.672px]" data-name="Container">
      <p className="absolute css-ew64yg font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-[12px] not-italic text-[#0e1829] text-[14px] top-[4px] tracking-[-0.1504px]">Level 2</p>
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute h-[20px] left-[177.91px] top-[5px] w-[12.531px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#858d80] text-[14px] top-0 tracking-[-0.1504px]">→</p>
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute bg-[#f7f7f0] border border-[#bec6b9] border-solid h-[30px] left-[198.44px] rounded-[4px] top-0 w-[72px]" data-name="Container">
      <p className="absolute css-ew64yg font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-[12px] not-italic text-[#0e1829] text-[14px] top-[4px] tracking-[-0.1504px]">Level 3</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[30px] relative shrink-0 w-full" data-name="Container">
      <Container4 />
      <Text />
      <Container5 />
      <Text1 />
      <Container6 />
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-white h-[64px] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#f7f7f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start pb-px pt-[17px] px-[17px] relative size-full">
        <Container3 />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-[#f7f7f0] h-[222px] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start pb-px pt-[25px] px-[25px] relative size-full">
        <Heading />
        <Paragraph />
        <Container2 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[28px] left-0 not-italic text-[#0e1829] text-[18px] top-0 tracking-[-0.4395px]">ユーザーフロー</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[52px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[26px] left-0 not-italic text-[#0e1829] text-[16px] top-0 tracking-[-0.3125px] w-[777px]">トップページで利用目的を選択 → 関連情報を集約した中間ページへ遷移 → 詳細情報へ到達、というシンプルで迷いの少ない導線を設計。</p>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[92px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading1 />
      <Paragraph1 />
    </div>
  );
}

export default function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative size-full" data-name="Container">
      <Container1 />
      <Container7 />
    </div>
  );
}