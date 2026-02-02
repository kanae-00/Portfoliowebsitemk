import imgImage28 from "figma:asset/5907bcf47a40c99327bc469e1a4ae6da0ca154bf.png";
import imgImage29 from "figma:asset/456995ec6e831c3c58aa0949c08c397926e1680b.png";
import imgImage27 from "figma:asset/d1708392c80eab19e83da834f620aa6f6427693f.png";
import imgImage31 from "figma:asset/87ef72730eabe772c5a57dfd5f5d059f3566ba93.png";
import imgImage32 from "figma:asset/0f937c80db944399686fda492c1f392d1a6df27c.png";
import imgImage33 from "figma:asset/f5c30fddb6ed7d004be55f11794aad795dde1cd8.png";

function Title() {
  return (
    <div className="h-[49px] relative shrink-0 w-[782px]" data-name="Title">
      <div aria-hidden="true" className="absolute border-[#4b6333] border-b border-solid inset-0 pointer-events-none" />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[32px] left-0 not-italic text-[#0e1829] text-[24px] top-0 tracking-[0.0703px]">Visual Design</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Heading 3">
      <p className="font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[28px] not-italic relative shrink-0 text-[#0e1829] text-[18px] tracking-[-0.4395px]">TOP画面</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start justify-center relative self-stretch shrink-0">
      <div className="aspect-[780/1688] flex-[1_0_0] min-h-px min-w-px relative" data-name="image 28">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage28} />
      </div>
      <div className="aspect-[780/1688] flex-[1_0_0] min-h-px min-w-px relative" data-name="image 29">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage29} />
      </div>
    </div>
  );
}

function HomePage() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="HomePage">
      <div className="content-stretch flex gap-[24px] items-start p-[24px] relative w-full">
        <div className="aspect-[2560/1664] flex-[1_0_0] min-h-px min-w-px relative" data-name="image 27">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage27} />
        </div>
        <Frame3 />
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full">
      <div className="content-stretch flex flex-col items-center overflow-clip relative rounded-[inherit] w-full">
        <HomePage />
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-[#f7f7f0] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center p-[32px] relative w-full">
          <Frame2 />
        </div>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Heading 4">
      <p className="font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[28px] not-italic relative shrink-0 text-[#0e1829] text-[18px] tracking-[-0.4395px]">勤怠・経費入力画面</p>
    </div>
  );
}

function Ui() {
  return (
    <div className="bg-white h-[150px] relative rounded-[8px] shrink-0 w-[228.667px]" data-name="UI">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[2689/4096] relative shrink-0 w-full" data-name="image 31">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage31} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Ui1() {
  return (
    <div className="bg-white h-[150px] relative rounded-[8px] shrink-0 w-[228.667px]" data-name="UI">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[3388/3424] relative shrink-0 w-full" data-name="image 32">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage32} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Ui2() {
  return (
    <div className="bg-white h-[150px] relative rounded-[8px] shrink-0 w-[228.667px]" data-name="UI">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[2689/4096] relative shrink-0 w-full" data-name="image 33">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage33} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full">
      <Ui />
      <Ui1 />
      <Ui2 />
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-[#f7f7f0] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center p-[32px] relative w-full">
          <Frame />
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return <div className="absolute bg-[#2563eb] left-[18px] rounded-[4px] size-[32px] top-[18px]" data-name="Container" />;
}

function Paragraph() {
  return (
    <div className="absolute h-[20px] left-[18px] top-[58px] w-[214px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">Primary Color</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[18px] top-[82px] w-[214px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[#0e1829] text-[12px] whitespace-pre-wrap">主要なアクション・強調色</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="bg-[#f7f7f0] col-[1] relative rounded-[8px] row-[1] self-stretch shrink-0" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container5 />
      <Paragraph />
      <Paragraph1 />
    </div>
  );
}

function Container7() {
  return <div className="absolute bg-[#475569] left-[18px] rounded-[4px] size-[32px] top-[18px]" data-name="Container" />;
}

function Paragraph2() {
  return (
    <div className="absolute h-[20px] left-[18px] top-[58px] w-[214px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">Accent Color</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[18px] top-[82px] w-[214px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[#0e1829] text-[12px] whitespace-pre-wrap">補助的な要素</p>
    </div>
  );
}

function Container6() {
  return (
    <div className="bg-[#f7f7f0] col-[2] relative rounded-[8px] row-[1] self-stretch shrink-0" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container7 />
      <Paragraph2 />
      <Paragraph3 />
    </div>
  );
}

function Container9() {
  return <div className="bg-[#e5e7eb] rounded-[4px] shrink-0 size-[32px]" data-name="Container" />;
}

function Container10() {
  return <div className="bg-[#dc2626] rounded-[4px] shrink-0 size-[32px]" data-name="Container" />;
}

function Container11() {
  return <div className="bg-[#16a34a] rounded-[4px] shrink-0 size-[32px]" data-name="Container" />;
}

function Container12() {
  return <div className="bg-[#936b00] rounded-[4px] shrink-0 size-[32px]" data-name="Container" />;
}

function Frame1() {
  return (
    <div className="absolute content-stretch flex gap-[9px] items-center left-[18px] top-[18px]">
      <Container9 />
      <Container10 />
      <Container11 />
      <Container12 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute h-[20px] left-[18px] top-[58px] w-[214px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">Other</p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[18px] top-[82px] w-[214px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[#0e1829] text-[12px] whitespace-pre-wrap">背景・ボーダー要素・システム表示</p>
    </div>
  );
}

function Container8() {
  return (
    <div className="bg-[#f7f7f0] col-[3] relative rounded-[8px] row-[1] self-stretch shrink-0" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Frame1 />
      <Paragraph4 />
      <Paragraph5 />
    </div>
  );
}

function Container3() {
  return (
    <div className="gap-[16px] grid grid-cols-[repeat(3,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[116px] relative shrink-0 w-full" data-name="Container">
      <Container4 />
      <Container6 />
      <Container8 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <Heading1 />
      <Container2 />
      <Container3 />
    </div>
  );
}

export default function Section() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] items-start p-[33px] relative rounded-[8px] size-full" data-name="Section">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Title />
      <Heading />
      <Container />
    </div>
  );
}