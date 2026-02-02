function Heading() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute css-ew64yg font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">制約条件</p>
    </div>
  );
}

function Text() {
  return (
    <div className="absolute bg-white content-stretch flex h-[22px] items-center left-0 px-[9px] py-[3px] rounded-[6px] top-0 w-[218.531px]" data-name="Text">
      <div aria-hidden="true" className="absolute border border-[#a1aa9c] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#4b6333] text-[12px]">ユースケース毎の動線入口を配置する</p>
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute bg-white content-stretch flex h-[22px] items-center left-[226.53px] px-[9px] py-[3px] rounded-[6px] top-0 w-[225.859px]" data-name="Text">
      <div aria-hidden="true" className="absolute border border-[#a1aa9c] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#4b6333] text-[12px]">7ヶ月以内にリニューアルを完了させる</p>
    </div>
  );
}

function Text2() {
  return (
    <div className="absolute bg-white content-stretch flex h-[22px] items-center left-[460.39px] px-[9px] py-[3px] rounded-[6px] top-0 w-[260.75px]" data-name="Text">
      <div aria-hidden="true" className="absolute border border-[#a1aa9c] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="css-ew64yg font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#4b6333] text-[12px]">運用担当者がCMSを容易に扱えるようにする</p>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[22px] relative shrink-0 w-full" data-name="Container">
      <Text />
      <Text1 />
      <Text2 />
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex flex-col gap-[12px] items-start pb-px pt-[21px] px-[21px] relative rounded-[8px] size-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Heading />
      <Container1 />
    </div>
  );
}