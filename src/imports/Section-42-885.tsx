import imgImage13 from "figma:asset/f9d4d7a73109d2f902aadbc047bd848449e32fb4.png";
import imgImage14 from "figma:asset/bd4406fee1f059397e913c5db1432e50cf06bdd2.png";
import imgImage15 from "figma:asset/394df6630369b98f99a50463e50210a903c41f38.png";
import imgImage16 from "figma:asset/5b516bb68aefe84bc548eeb9efcfcf4e3be62ffb.png";

function Title() {
  return (
    <div className="h-[49px] relative shrink-0 w-[782px]" data-name="Title">
      <div aria-hidden="true" className="absolute border-[#4b6333] border-b border-solid inset-0 pointer-events-none" />
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[32px] left-0 not-italic text-[#0e1829] text-[24px] top-0 tracking-[0.0703px]">Visual Design</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Heading 3">
      <p className="css-ew64yg font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[28px] not-italic relative shrink-0 text-[#0e1829] text-[18px] tracking-[-0.4395px]">TOPページ</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="h-[342px] relative rounded-[8px] shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="image 13">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage13} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <Frame5 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] self-stretch">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="image 14">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage14} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-white flex-[1_0_0] h-[150px] min-h-px min-w-px relative rounded-[8px]" data-name="Container">
      <div className="content-stretch flex flex-col items-center justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <div className="aspect-[2124/1430] relative shrink-0 w-full" data-name="image 15">
          <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage15} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] self-stretch">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[inherit] size-full">
        <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="image 16">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage16} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full">
      <Frame1 />
      <Container2 />
      <Frame2 />
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-[#f7f7f0] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center p-[32px] relative w-full">
          <Frame4 />
          <Frame />
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return <div className="absolute bg-[#152b58] left-[18px] rounded-[4px] size-[32px] top-[18px]" data-name="Container" />;
}

function Paragraph() {
  return (
    <div className="absolute h-[20px] left-[18px] top-[58px] w-[214px]" data-name="Paragraph">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">Primary Color</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[18px] top-[82px] w-[214px]" data-name="Paragraph">
      <p className="css-4hzbpn flex-[1_0_0] font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[#0e1829] text-[12px]">主要なアクション・強調色</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="bg-[#f7f7f0] col-[1] css-3foyfs relative rounded-[8px] row-[1] self-stretch shrink-0" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container5 />
      <Paragraph />
      <Paragraph1 />
    </div>
  );
}

function Container7() {
  return <div className="absolute bg-[#ac3939] left-[18px] rounded-[4px] size-[32px] top-[18px]" data-name="Container" />;
}

function Paragraph2() {
  return (
    <div className="absolute h-[20px] left-[18px] top-[58px] w-[214px]" data-name="Paragraph">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">Accent Color</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[18px] top-[82px] w-[214px]" data-name="Paragraph">
      <p className="css-4hzbpn flex-[1_0_0] font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[#0e1829] text-[12px]">補助的な要素</p>
    </div>
  );
}

function Container6() {
  return (
    <div className="bg-[#f7f7f0] col-[2] css-3foyfs relative rounded-[8px] row-[1] self-stretch shrink-0" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container7 />
      <Paragraph2 />
      <Paragraph3 />
    </div>
  );
}

function Container9() {
  return <div className="bg-[#b2a799] rounded-[4px] shrink-0 size-[32px]" data-name="Container" />;
}

function Container10() {
  return <div className="bg-[#ebe6e5] rounded-[4px] shrink-0 size-[32px]" data-name="Container" />;
}

function Frame3() {
  return (
    <div className="absolute content-stretch flex gap-[9px] items-center left-[18px] top-[18px]">
      <Container9 />
      <Container10 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute h-[20px] left-[18px] top-[58px] w-[214px]" data-name="Paragraph">
      <p className="absolute css-ew64yg font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">Other</p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-start left-[18px] top-[82px] w-[214px]" data-name="Paragraph">
      <p className="css-4hzbpn flex-[1_0_0] font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[#0e1829] text-[12px]">背景・ボーダー要素</p>
    </div>
  );
}

function Container8() {
  return (
    <div className="bg-[#f7f7f0] col-[3] css-3foyfs relative rounded-[8px] row-[1] self-stretch shrink-0" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Frame3 />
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