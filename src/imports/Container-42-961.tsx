function Heading() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">Spacing</p>
    </div>
  );
}

function Container2() {
  return <div className="bg-[#697065] h-[4px] rounded-[4px] shrink-0 w-[8px]" data-name="Container" />;
}

function Container3() {
  return <div className="bg-[#697065] h-[4px] rounded-[4px] shrink-0 w-[16px]" data-name="Container" />;
}

function Container4() {
  return <div className="bg-[#697065] h-[4px] rounded-[4px] shrink-0 w-[24px]" data-name="Container" />;
}

function Container5() {
  return <div className="bg-[#697065] h-[4px] rounded-[4px] shrink-0 w-[32px]" data-name="Container" />;
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Container">
      <Container2 />
      <Container3 />
      <Container4 />
      <Container5 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="css-4hzbpn flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[#0e1829] text-[12px]">8 / 16 / 24 / 32</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Container1 />
      <Paragraph />
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex flex-col gap-[12px] items-start pb-px pt-[17px] px-[17px] relative rounded-[8px] size-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Heading />
      <Frame />
    </div>
  );
}