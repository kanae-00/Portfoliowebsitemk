function Heading() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[28px] left-0 not-italic text-[#0e1829] text-[18px] top-0 tracking-[-0.4395px]">ユーザーの課題</p>
    </div>
  );
}

function Text() {
  return <div className="absolute bg-[#94b177] left-0 rounded-[33554400px] size-[8px] top-[8px]" data-name="Text" />;
}

function Text1() {
  return (
    <div className="absolute h-[48px] left-[20px] top-0 w-[710px]" data-name="Text">
      <p className="absolute css-4hzbpn font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#0e1829] text-[16px] top-0 tracking-[-0.3125px] w-[699px]">入居・投資・金融機関・リノベーションなど、立場ごとに必要な情報が異なるにも関わらず、どこから情報を探せばよいか分かりづらい</p>
    </div>
  );
}

function ListItem() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="List Item">
      <Text />
      <Text1 />
    </div>
  );
}

function Text2() {
  return <div className="absolute bg-[#94b177] left-0 rounded-[33554400px] size-[8px] top-[8px]" data-name="Text" />;
}

function Text3() {
  return (
    <div className="absolute h-[24px] left-[20px] top-0 w-[607.203px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#0e1829] text-[16px] top-0 tracking-[-0.3125px]">情報が一律に並列配置されており、自身の目的に合った情報を素早く見つけられない</p>
    </div>
  );
}

function ListItem1() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Text2 />
      <Text3 />
    </div>
  );
}

function Text4() {
  return <div className="absolute bg-[#94b177] left-0 rounded-[33554400px] size-[8px] top-[8px]" data-name="Text" />;
}

function Text5() {
  return (
    <div className="absolute h-[24px] left-[20px] top-0 w-[589.281px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#0e1829] text-[16px] top-0 tracking-[-0.3125px]">回遊中にサービス情報・会社情報・採用情報の区別がつかず、目的を見失いやすい</p>
    </div>
  );
}

function ListItem2() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Text4 />
      <Text5 />
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[112px] items-start relative shrink-0 w-full" data-name="List">
      <ListItem />
      <ListItem1 />
      <ListItem2 />
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex flex-col gap-[12px] items-start pl-[28px] pr-[24px] pt-[24px] relative rounded-br-[8px] rounded-tr-[8px] size-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#a1aa9c] border-l-4 border-solid inset-0 pointer-events-none rounded-br-[8px] rounded-tr-[8px]" />
      <Heading />
      <List />
    </div>
  );
}