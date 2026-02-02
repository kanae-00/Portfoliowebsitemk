import imgImage18 from "figma:asset/7fa2730a3ad7344c918f13bdedf9c6ec25607aba.png";
import imgImage19 from "figma:asset/4278c9f889f42deaec46280467eee5a3ed333adb.png";

function UseCase() {
  return (
    <div className="bg-white h-[150px] relative rounded-[8px] shrink-0 w-[318px]" data-name="UseCase">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[363px] left-[0.5px] top-[-14px] w-[318px]" data-name="image 18">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage18} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function BusinessFlow() {
  return (
    <div className="bg-white h-[150px] relative rounded-[8px] shrink-0 w-[318px]" data-name="BusinessFlow">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[174px] left-0 top-0 w-[318px]" data-name="image 19">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage19} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

export default function Frame() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative size-full">
      <UseCase />
      <BusinessFlow />
    </div>
  );
}