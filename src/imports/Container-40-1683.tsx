import imgImage9 from "figma:asset/5345240804ad3db0737b34682f406180faa8a119.png";
import imgImage10 from "figma:asset/c37941d9769591a74bbd860b59dab3c0a90e8cde.png";
import imgImage11 from "figma:asset/cdff4bdbc3e0ba203604cd009264c73ca0a87c2b.png";
import imgImage12 from "figma:asset/4d7eae4a498cad4d707b115a725b648af21ea02e.png";

function Heading() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Heading 3">
      <p className="css-ew64yg font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[28px] not-italic relative shrink-0 text-[#0e1829] text-[18px] tracking-[-0.4395px]">TOPページ</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-white h-[150px] relative rounded-[8px] shrink-0 w-[318px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[152px] left-0 top-0 w-[319px]" data-name="image 9">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage9} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame3() {
  return (
    <div className="h-[150px] relative rounded-[8px] shrink-0 w-[320px]">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[2560/1226] relative shrink-0 w-full" data-name="image 10">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage10} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-white h-[150px] relative rounded-[8px] shrink-0 w-[320px]">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[2460/1231] relative shrink-0 w-full" data-name="image 11">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage11} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame2() {
  return (
    <div className="h-[150px] relative rounded-[8px] shrink-0 w-[320px]">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[2560/1660] relative shrink-0 w-full" data-name="image 12">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage12} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-start flex flex-wrap gap-[24px] items-start relative shrink-0 w-[664px]">
      <Frame />
      <Frame3 />
      <Frame1 />
      <Frame2 />
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex flex-col gap-[16px] items-start justify-center p-[32px] relative rounded-[8px] size-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Heading />
      <Frame4 />
    </div>
  );
}