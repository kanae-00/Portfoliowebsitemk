import svgPaths from "./svg-y56a1av4mu";
import imgContainer from "figma:asset/684c91b5e593bccab89079b79d83bf9ea75098d0.png";

function Icon() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p296ad200} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M20 3V7" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M22 5H18" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M4 17V19" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M5 18H3" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[12px] self-stretch shrink-0 w-[168px]" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgContainer} />
      <Icon />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] items-start leading-[1.75] relative shrink-0 text-center">
      <p className="css-ew64yg relative shrink-0 text-[#0e1829] text-[16px] tracking-[0.64px]" style={{ fontFeatureSettings: "'pwid'" }}>{`叶 真衣　 ｜　かなえ まい`}</p>
      <p className="css-ew64yg relative shrink-0 text-[#4b6333] text-[14px] tracking-[0.56px]" style={{ fontFeatureSettings: "'pwid'" }}>{`Design Engineer `}</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col font-normal gap-[8px] items-start relative shrink-0 w-[636px]" data-name="Heading 1">
      <div className="css-g0mm18 flex flex-col font-['Playfair_Display:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#4b6333] text-[60px]">
        <p className="css-ew64yg leading-[normal]">Portfolio</p>
      </div>
      <Frame />
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex gap-[24px] items-start p-[80px] relative w-full">
        <Container1 />
        <Heading />
      </div>
    </div>
  );
}

export default function Section() {
  return (
    <div className="content-stretch flex flex-col items-center relative size-full" data-name="Section">
      <Container />
    </div>
  );
}