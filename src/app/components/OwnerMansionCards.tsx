import imgFrame6 from "figma:asset/85da31da9f9d8d074e7367e10fca7fd7ba56f18f.png";
import imgImage47 from "figma:asset/b4c925b464fe5ee73e602ab768a317e944cf9930.png";

function Frame3() {
  return (
    <div className="bg-[#ebe6e5] opacity-80 relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex font-['Zen_Kaku_Gothic_New:Bold',sans-serif] gap-[8px] items-center leading-[0] not-italic p-[16px] relative text-[#4e4e4e] w-full whitespace-nowrap">
          <div className="flex flex-col justify-end relative shrink-0 text-[18px] tracking-[0.9px]">
            <p className="leading-[normal]">R.Tさん</p>
          </div>
          <div className="flex flex-col justify-end relative shrink-0 text-[16px]">
            <p className="leading-[normal]">医師</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="h-[170px] relative shrink-0 w-full">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFrame6} />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
          <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[16px] text-[rgba(0,0,0,0.8)] text-center">画像</p>
        </div>
      </div>
    </div>
  );
}

function OwnersItem() {
  return (
    <div className="bg-[#ebe6e5] content-stretch flex items-center justify-center px-[12px] py-[4px] relative rounded-[999px] shrink-0" data-name="owners-item">
      <div className="flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[#4e4e4e] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">40代</p>
      </div>
    </div>
  );
}

function OwnersItem1() {
  return (
    <div className="bg-[#ebe6e5] content-stretch flex items-center justify-center px-[12px] py-[4px] relative rounded-[999px] shrink-0" data-name="owners-item">
      <div className="flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[#4e4e4e] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">神奈川在住</p>
      </div>
    </div>
  );
}

function OwnersItem2() {
  return (
    <div className="bg-[#ebe6e5] content-stretch flex items-center justify-center px-[12px] py-[4px] relative rounded-[999px] shrink-0" data-name="owners-item">
      <div className="flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[#4e4e4e] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">所有物件6件</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      <OwnersItem />
      <OwnersItem1 />
      <OwnersItem2 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame4 />
      <p className="font-['Zen_Kaku_Gothic_New:Regular',sans-serif] h-[71px] leading-[normal] not-italic overflow-hidden relative shrink-0 text-[#4e4e4e] text-[16px] text-ellipsis w-full whitespace-pre-wrap">物件購入だけでなく管理も重要。きちんと対応してくれるPIMを選んで良かった。</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center justify-center px-[16px] py-[8px] relative rounded-[999px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#b2a799] border-solid inset-0 pointer-events-none rounded-[999px]" />
      <div className="flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[#4e4e4e] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">{`VIEW MORE `}</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-full">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center justify-center px-[16px] py-[24px] relative w-full">
          <Frame5 />
          <Frame2 />
        </div>
      </div>
    </div>
  );
}

function OwnerCard() {
  return (
    <div className="bg-white min-w-[300px] relative rounded-[16px] shrink-0 w-[300px]" data-name="owner-card">
      <div className="content-stretch flex flex-col items-start min-w-[inherit] overflow-clip relative rounded-[inherit] w-full">
        <Frame3 />
        <Frame />
        <Frame1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#b2a799] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Frame14() {
  return (
    <div className="bg-[#ac3939] content-stretch flex items-center justify-center px-[16px] py-[4px] relative rounded-[4px] shrink-0">
      <div className="flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">
        <p className="leading-[normal]">販売中</p>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="タイトル">
      <p className="font-['Zen_Kaku_Gothic_New:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4e4e4e] text-[30px]">ヴォーガコルテ目白台</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-end relative shrink-0 text-[14px]">
        <p className="leading-[normal]">副都心線「雑司が谷」駅　徒歩</p>
      </div>
      <div className="flex flex-col font-['Zen_Kaku_Gothic_New:Bold',sans-serif] justify-end relative shrink-0 text-[18px] tracking-[0.9px]">
        <p className="leading-[normal]">10分</p>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-end relative shrink-0 text-[14px]">
        <p className="leading-[normal]">都電荒川線「早稲田」駅　徒歩</p>
      </div>
      <div className="flex flex-col font-['Zen_Kaku_Gothic_New:Bold',sans-serif] justify-end relative shrink-0 text-[18px] tracking-[0.9px]">
        <p className="leading-[normal]">5分</p>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-end relative shrink-0 text-[14px]">
        <p className="leading-[normal]">都電荒川線「鬼子母神前」駅　徒歩</p>
      </div>
      <div className="flex flex-col font-['Zen_Kaku_Gothic_New:Bold',sans-serif] justify-end relative shrink-0 text-[18px] tracking-[0.9px]">
        <p className="leading-[normal]">9分</p>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[0] not-italic relative shrink-0 text-[#4e4e4e] whitespace-nowrap">
      <Frame6 />
      <Frame7 />
      <Frame11 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] items-start justify-center leading-[0] not-italic relative shrink-0 text-[#4e4e4e] text-[16px] whitespace-nowrap">
      <div className="flex flex-col justify-end relative shrink-0">
        <p className="leading-[normal]">築年月：2024年10月</p>
      </div>
      <div className="flex flex-col justify-end relative shrink-0">
        <p className="leading-[normal]">総戸数：30戸</p>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[8px] items-start pb-[16px] pt-[24px] px-[32px] relative w-full">
        <Frame14 />
        <Component />
        <Frame10 />
        <Frame8 />
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <div className="h-[260px] relative shrink-0 w-full" data-name="image 47">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage47} />
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col h-[260px] items-start relative shrink-0 w-[390px]">
      <Frame13 />
    </div>
  );
}

function MansionCardItem() {
  return (
    <div className="bg-white h-[565px] min-h-[500px] relative rounded-[16px] shrink-0 w-[390px]" data-name="mansion-card-item">
      <div className="content-stretch flex flex-col items-start justify-between min-h-[inherit] overflow-clip relative rounded-[inherit] size-full">
        <Frame9 />
        <Frame12 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#b2a799] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

export function OwnerMansionCards() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative size-full">
      <OwnerCard />
      <MansionCardItem />
    </div>
  );
}
