import svgPaths from "./svg-3rzgzfltwi";
import imgImage69 from "figma:asset/9150e1cf7176462731272441895258724691a3c4.png";
import imgImage70 from "figma:asset/68dcf2f05b4a26c6843d18d1dbb5107c2944d2cc.png";
import imgImage71 from "figma:asset/d4d319f59f5e467f6e6d71632cae52437e5efacc.png";
import imgImage72 from "figma:asset/6248a56c0d0099f0c7534bc2eb1b8c6ebabb46ac.png";

function Icon() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p1cec7ff0} id="Vector" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p38772900} id="Vector_2" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p28a57900} id="Vector_3" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container() {
  return (
    <div className="bg-[#abc491] relative rounded-[8px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[32px] relative shrink-0 w-[122.594px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[32px] left-0 not-italic text-[#0e1829] text-[24px] top-0 tracking-[0.0703px]">Wireframes</p>
      </div>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex gap-[12px] h-[57px] items-center pb-px relative shrink-0 w-[782px]" data-name="Title">
      <div aria-hidden="true" className="absolute border-[#4b6333] border-b border-solid inset-0 pointer-events-none" />
      <Container />
      <Heading />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Heading 3">
      <p className="font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[28px] not-italic relative shrink-0 text-[#0e1829] text-[18px] tracking-[-0.4395px]">主要ページ</p>
    </div>
  );
}

function SystemUiLogin() {
  return (
    <div className="bg-white h-[150px] relative rounded-[8px] shrink-0 w-[318px]" data-name="SystemUI-login">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[738px] left-0 top-0 w-[318px]" data-name="image 69">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage69} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function SystemUiLogin1() {
  return (
    <div className="bg-white h-[150px] relative rounded-[8px] shrink-0 w-[318px]" data-name="SystemUI-login">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[652px] left-0 top-0 w-[318px]" data-name="image 70">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage70} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function SystemUiLogin2() {
  return (
    <div className="bg-white h-[150px] relative rounded-[8px] shrink-0 w-[318px]" data-name="SystemUI-login">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[429px] left-0 top-0 w-[318px]" data-name="image 71">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage71} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function SystemUiLogin3() {
  return (
    <div className="h-[150px] overflow-clip relative shrink-0 w-[318px]" data-name="SystemUI-login">
      <div className="absolute h-[408px] left-0 top-0 w-[318px]" data-name="image 72">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage72} />
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-start flex flex-wrap gap-[24px] items-start relative shrink-0 w-[664px]">
      <SystemUiLogin />
      <SystemUiLogin1 />
      <SystemUiLogin2 />
      <SystemUiLogin3 />
    </div>
  );
}

function Container1() {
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

export default function Section() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] items-start p-[33px] relative rounded-[8px] size-full" data-name="Section">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Title />
      <Heading1 />
      <Container1 />
    </div>
  );
}