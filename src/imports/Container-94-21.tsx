import imgWwwJPublishingCoJp2 from "figma:asset/04d08392c06a5e2a7ee4b4c08f961fb363772561.png";
import imgWwwJPublishingCoJpIPhoneSe2 from "figma:asset/a48b2318a7e42124c5f18589859cdb3adc62293a.png";

function Frame() {
  return (
    <div className="bg-white h-[400px] relative rounded-[8px] shrink-0 w-full">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-start justify-center px-[16px] py-[24px] relative size-full">
          <div className="h-[1305.202px] relative shrink-0 w-[492px]" data-name="www.j-publishing.co.jp_ 2">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWwwJPublishingCoJp2} />
          </div>
          <div className="h-[2048px] relative shrink-0 w-[178px]" data-name="www.j-publishing.co.jp_(iPhone SE) 2">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWwwJPublishingCoJpIPhoneSe2} />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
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