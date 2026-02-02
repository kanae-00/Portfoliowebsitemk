import imgImage73 from "figma:asset/97c8c89854f6c12230bd2ff6edac91d0d3fc5e54.png";
import imgImage74 from "figma:asset/49d80b85f3a7ca76483665e4fd46fcf7b251290e.png";
import imgImage75 from "figma:asset/8a1be4014a67ce076d5119db8170123570181961.png";

function Ui() {
  return (
    <div className="bg-white h-[150px] relative rounded-[8px] shrink-0 w-[228.667px]" data-name="UI">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="h-[410px] relative shrink-0 w-[229px]" data-name="image 73">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage73} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Ui1() {
  return (
    <div className="flex-[1_0_0] h-[150px] min-h-px min-w-px relative rounded-[8px]" data-name="UI">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[2446/4096] relative shrink-0 w-full" data-name="image 74">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage74} />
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
        <div className="aspect-[2941/4096] relative shrink-0 w-full" data-name="image 75">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage75} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-[718px]">
      <Ui />
      <Ui1 />
      <Ui2 />
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex flex-col items-center p-[32px] relative rounded-[8px] size-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Frame />
    </div>
  );
}