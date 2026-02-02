import imgImage47 from "figma:asset/b4c925b464fe5ee73e602ab768a317e944cf9930.png";

function Frame8() {
  return (
    <div className="bg-[#ac3939] content-stretch flex items-center justify-center px-[16px] py-[4px] relative rounded-[4px] shrink-0">
      <div className="css-g0mm18 flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[16px] text-white">
        <p className="css-ew64yg leading-[normal] text-white">
          販売中
        </p>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div
      className="content-stretch flex items-start relative shrink-0 w-full"
      data-name="タイトル"
    >
      <p className="css-ew64yg font-['Zen_Kaku_Gothic_New:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4e4e4e] text-[30px]">
        ヴォーガコルテ目白台
      </p>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="css-g0mm18 flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-end relative shrink-0 text-[14px]">
        <p className="css-ew64yg leading-[normal]">
          副都心線「雑司が谷」駅　徒歩
        </p>
      </div>
      <div className="css-g0mm18 flex flex-col font-['Zen_Kaku_Gothic_New:Bold',sans-serif] justify-end relative shrink-0 text-[18px] tracking-[0.9px]">
        <p className="css-ew64yg leading-[normal]">10分</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="css-g0mm18 flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-end relative shrink-0 text-[14px]">
        <p className="css-ew64yg leading-[normal]">
          都電荒川線「早稲田」駅　徒歩
        </p>
      </div>
      <div className="css-g0mm18 flex flex-col font-['Zen_Kaku_Gothic_New:Bold',sans-serif] justify-end relative shrink-0 text-[18px] tracking-[0.9px]">
        <p className="css-ew64yg leading-[normal]">5分</p>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="css-g0mm18 flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] justify-end relative shrink-0 text-[14px]">
        <p className="css-ew64yg leading-[normal]">
          都電荒川線「鬼子母神前」駅　徒歩
        </p>
      </div>
      <div className="css-g0mm18 flex flex-col font-['Zen_Kaku_Gothic_New:Bold',sans-serif] justify-end relative shrink-0 text-[18px] tracking-[0.9px]">
        <p className="css-ew64yg leading-[normal]">9分</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[0] not-italic relative shrink-0 text-[#4e4e4e]">
      <Frame />
      <Frame1 />
      <Frame5 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col font-['Zen_Kaku_Gothic_New:Regular',sans-serif] items-start justify-center leading-[0] not-italic relative shrink-0 text-[#4e4e4e] text-[16px]">
      <div className="css-g0mm18 flex flex-col justify-end relative shrink-0">
        <p className="css-ew64yg leading-[normal]">
          築年月：2024年10月
        </p>
      </div>
      <div className="css-g0mm18 flex flex-col justify-end relative shrink-0">
        <p className="css-ew64yg leading-[normal]">
          総戸数：30戸
        </p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[8px] items-start pb-[16px] pt-[24px] px-[32px] relative w-full">
        <Frame8 />
        <Component />
        <Frame4 />
        <Frame2 />
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <div
        className="h-[260px] relative shrink-0 w-full"
        data-name="image 47"
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src={imgImage47}
        />
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col h-[260px] items-start relative shrink-0 w-[390px]">
      <Frame7 />
    </div>
  );
}

export default function MansionCardItem() {
  return (
    <div
      className="bg-white relative rounded-[16px] size-full"
      data-name="mansion-card-item"
    >
      <div className="content-stretch flex flex-col items-start justify-between min-h-[inherit] overflow-clip relative rounded-[inherit] size-full">
        <Frame3 />
        <Frame6 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#b2a799] border-solid inset-0 pointer-events-none rounded-[16px]"
      />
    </div>
  );
}