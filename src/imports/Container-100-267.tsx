import svgPaths from "./svg-611hmwb6o5";
import imgResidentButton from "figma:asset/d7deb68db1f42d879e945d1a24e17ceb49325fb9.png";
import imgDetailButton from "figma:asset/bc966ca55497705475dcccaf6c755d66a221317c.png";
import imgNavigationButtons from "figma:asset/3ecfedc9fde39a3e0c5e43892ed7be3b457fef16.png";
import imgRiskCardClosed from "figma:asset/893bc2511b7571fcedd4d6e00d822e12f8c1d5c8.png";
import imgRiskCardOpen from "figma:asset/65243ea0e9ccd051ea0d600364c3589252531925.png";

function Heading() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">Buttons</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <div className="relative shrink-0 cursor-pointer hover:opacity-80 transition-opacity">
        <img src={imgResidentButton} alt="ご入居者様向け" className="block h-[48px] w-auto object-contain" />
      </div>
      <div className="relative shrink-0 cursor-pointer hover:opacity-80 transition-opacity">
        <img src={imgDetailButton} alt="詳細ページを確認" className="block h-[48px] w-auto object-contain" />
      </div>
      <div className="relative shrink-0 cursor-pointer hover:opacity-80 transition-opacity">
        <img src={imgNavigationButtons} alt="Navigation" className="block h-[64px] w-auto object-contain" />
      </div>
    </div>
  );
}

// Risk Card Closed

function RiskCardClosedInner() {
  return (
    <div className="relative shrink-0 w-full cursor-pointer hover:opacity-90 transition-opacity" data-name="quick-items">
      <img src={imgRiskCardClosed} alt="01 空室リスク" className="block w-full h-auto object-contain" />
    </div>
  );
}

function RiskCard() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="risk-card">
      <RiskCardClosedInner />
    </div>
  );
}

// Risk Card Open

function RiskCard1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="risk-card">
      <div className="relative shrink-0 w-full">
        <img src={imgRiskCardOpen} alt="01 空室リスク 詳細" className="block w-full h-auto object-contain" />
      </div>
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex flex-col gap-[12px] items-start p-[32px] relative rounded-[8px] size-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Heading />
      <Frame5 />
      <RiskCard />
      <RiskCard1 />
    </div>
  );
}
// Rebuild trigger for Supabase deployment 403 error
