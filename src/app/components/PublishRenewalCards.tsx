import imgRoyalKiss1 from "figma:asset/590adaf13c79bc9b4c7f50ad6a80e72503eb1214.png";
import imgTullKiss1 from "figma:asset/48793500517b528b417139602e2d3dd35634a27c.png";
import imgImage76 from "figma:asset/c4c3ec14c90fc528fee54b2f920f8cdbc8656882.png";
import imgFormPlaceholder from "figma:asset/a6e88857888040719a690c7c270a10089edab8ed.png";

function Heading() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">Cards</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#4e534b] text-[14px] top-0 tracking-[-0.1504px]">カードコンポーネント - 情報のグループ化に使用</p>
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-white h-[54px] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#abc491] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start pb-px pt-[17px] px-[17px] relative size-full">
        <Paragraph />
      </div>
    </div>
  );
}

function LabelCard() {
  return (
    <div className="content-stretch flex gap-[24px] h-[120px] items-center justify-center px-[8px] py-[16px] relative shrink-0 w-[300px]" data-name="label_card">
      <div aria-hidden="true" className="absolute border-[#6b7280] border-l border-r border-solid border-t inset-0 pointer-events-none" />
      <div className="h-[80px] relative shrink-0 w-[87.568px]" data-name="royal-kiss 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRoyalKiss1} />
      </div>
      <div className="h-[80px] relative shrink-0 w-[73.253px]" data-name="tull-kiss 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgTullKiss1} />
      </div>
    </div>
  );
}

function Div() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px min-w-px relative" data-name="<div>">
      <div className="flex flex-col font-['Noto_Sans_JP:Bold',sans-serif] font-bold justify-center leading-[20px] relative shrink-0 text-[#1c1c1c] text-[14px] text-center w-full whitespace-pre-wrap">
        <p className="mb-0">ロイヤルキス</p>
        <p>カクテルキス文庫</p>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="bg-[#e5e7eb] content-stretch flex h-[84px] items-center justify-center px-[8px] py-[16px] relative shrink-0 w-[300px]" data-name="label">
      <div aria-hidden="true" className="absolute border-[#6b7280] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <Div />
    </div>
  );
}

function LabelCardRoyalCoctail() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="label_card_royal-coctail">
      <LabelCard />
      <Label />
    </div>
  );
}

function Sectiontitle() {
  return (
    <div className="bg-[#9ca3af] content-stretch flex gap-[10px] h-[240px] items-center justify-center relative shrink-0 w-[170px]" data-name="sectiontitle">
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#121212] text-[16px] text-right whitespace-nowrap">
        <p className="leading-[24px]">画像リンク</p>
      </div>
    </div>
  );
}

function Sectiontitle1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="sectiontitle">
      <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#121212] text-[12px] w-full">
        <p className="leading-[16px] whitespace-pre-wrap">ここに作品タイトル名を掲載</p>
      </div>
    </div>
  );
}

function Sectiontitle3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="sectiontitle">
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">著者名：ここに作家名</p>
      </div>
    </div>
  );
}

function Sectiontitle4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="sectiontitle">
      <div className="flex flex-[1_0_0] flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px relative text-[#6b7280] text-[12px]">
        <p className="leading-[16px] whitespace-pre-wrap">イラスト：ここにイラストレーター名</p>
      </div>
    </div>
  );
}

function Sectiontitle2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="sectiontitle">
      <Sectiontitle3 />
      <Sectiontitle4 />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#262626] h-[16px] relative shrink-0 w-[4px]" data-name="button">
      <div className="flex flex-row items-center size-full">
        <div className="size-full" />
      </div>
    </div>
  );
}

function NewsAndBookCatgory() {
  return (
    <div className="content-stretch flex gap-[5px] items-center p-[5px] relative shrink-0" data-name="news_and_book_catgory">
      <div aria-hidden="true" className="absolute border border-[#9ca3af] border-solid inset-0 pointer-events-none" />
      <Button />
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#1c1c1c] text-[12px] tracking-[-0.18px] whitespace-nowrap">
        <p className="leading-[16px]">arca comics</p>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[170px]">
      <Sectiontitle1 />
      <Sectiontitle2 />
      <NewsAndBookCatgory />
    </div>
  );
}

function Bookcard() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[170px]" data-name="bookcard">
      <Sectiontitle />
      <Frame />
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-white content-stretch flex items-center p-[16px] relative shrink-0">
      <Bookcard />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0">
      <LabelCardRoyalCoctail />
      <Frame4 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="aspect-[1600/720] relative shrink-0 w-full" data-name="image 76">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage76} />
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#4e534b] text-[14px] top-0 tracking-[-0.1504px]">フォームコンポーネント</p>
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-white h-[54px] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#abc491] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start pb-px pt-[17px] px-[17px] relative size-full">
        <Paragraph1 />
      </div>
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[240px]" data-name="label">
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#121212] text-[0px] whitespace-nowrap">
        <p className="text-[16px]">
          <span className="leading-[24px] text-[#1c1c1c]">お名前</span>
          <span className="leading-[24px] text-[#ef4444]">（※）</span>
        </p>
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="bg-white content-stretch flex h-[48px] items-start p-[8px] relative rounded-[4px] shrink-0" data-name="text">
      <div aria-hidden="true" className="absolute border border-[#1c1c1c] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function InputItem() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="input_item">
      <Label1 />
      <Text />
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[240px]" data-name="label">
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#121212] text-[0px] whitespace-nowrap">
        <p className="text-[16px]">
          <span className="leading-[24px]">年齢</span>
          <span className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[24px] text-[#ef4444]">（※）</span>
        </p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="bg-white content-stretch flex h-[48px] items-start p-[8px] relative rounded-[4px] shrink-0" data-name="text">
      <div aria-hidden="true" className="absolute border border-[#1c1c1c] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[16px] text-white whitespace-nowrap">
        <p className="leading-[24px]">ここに入力</p>
      </div>
    </div>
  );
}

function InputItem1() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="input_item">
      <Label2 />
      <Text1 />
    </div>
  );
}

function Label3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[240px]" data-name="label">
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#121212] text-[0px] whitespace-nowrap">
        <p className="text-[16px]">
          <span className="leading-[24px] text-[#1c1c1c]">性別</span>
          <span className="leading-[24px] text-[#ef4444]">（※）</span>
        </p>
      </div>
    </div>
  );
}

function Checkbox() {
  return (
    <div className="bg-white relative rounded-[25px] shrink-0 size-[16px]" data-name="checkbox">
      <div aria-hidden="true" className="absolute border border-[#1c1c1c] border-solid inset-[-1px] pointer-events-none rounded-[26px]" />
    </div>
  );
}

function RadiobuttonText() {
  return (
    <div className="content-stretch flex gap-[16px] items-center p-[8px] relative shrink-0 w-[144px]" data-name="radiobutton_text">
      <Checkbox />
      <div className="flex flex-[1_0_0] flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal h-full justify-center leading-[0] min-h-px min-w-px relative text-[#1c1c1c] text-[16px]">
        <p className="leading-[24px] whitespace-pre-wrap">男性</p>
      </div>
    </div>
  );
}

function Checkbox1() {
  return (
    <div className="bg-white relative rounded-[25px] shrink-0 size-[16px]" data-name="checkbox">
      <div aria-hidden="true" className="absolute border border-[#1c1c1c] border-solid inset-[-1px] pointer-events-none rounded-[26px]" />
    </div>
  );
}

function RadiobuttonText1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center p-[8px] relative shrink-0 w-[144px]" data-name="radiobutton_text">
      <Checkbox1 />
      <div className="flex flex-[1_0_0] flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal h-full justify-center leading-[0] min-h-px min-w-px relative text-[#1c1c1c] text-[16px]">
        <p className="leading-[24px] whitespace-pre-wrap">女性</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0">
      <RadiobuttonText />
      <RadiobuttonText1 />
    </div>
  );
}

function InputItem2() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="input_item">
      <Label3 />
      <Frame1 />
    </div>
  );
}

function Label4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[240px]" data-name="label">
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#121212] text-[0px] whitespace-nowrap">
        <p className="text-[16px]">
          <span className="leading-[24px]">メールアドレス</span>
          <span className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[24px] text-[#ef4444]">（※）</span>
        </p>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="bg-white content-stretch flex h-[48px] items-start p-[8px] relative rounded-[4px] shrink-0" data-name="text">
      <div aria-hidden="true" className="absolute border border-[#1c1c1c] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function InputItem3() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="input_item">
      <Label4 />
      <Text2 />
    </div>
  );
}

function Label5() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[240px]" data-name="label">
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#1c1c1c] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">出版物名</p>
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="bg-white content-stretch flex h-[48px] items-start p-[8px] relative rounded-[4px] shrink-0" data-name="text">
      <div aria-hidden="true" className="absolute border border-[#1c1c1c] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function InputItem4() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="input_item">
      <Label5 />
      <Text3 />
    </div>
  );
}

function Label6() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[240px]" data-name="label">
      <div className="flex flex-col font-['Noto_Sans_JP:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#121212] text-[0px] whitespace-nowrap">
        <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal text-[16px]">
          <span className="leading-[24px] text-[#1c1c1c]">ご感想・お問合せ内容</span>
          <span className="leading-[24px] text-[#ef4444]">（※）</span>
        </p>
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="bg-white content-stretch flex h-full items-start p-[8px] relative rounded-[4px] shrink-0 w-[300px]" data-name="text">
      <div aria-hidden="true" className="absolute border border-[#1c1c1c] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function InputItem5() {
  return (
    <div className="content-stretch flex gap-[16px] h-[200px] items-start relative shrink-0" data-name="input_item">
      <Label6 />
      <Text4 />
    </div>
  );
}

function JPublishingForm() {
  return (
    <div className="bg-[#f8fafc] content-stretch flex flex-col gap-[24px] items-start p-[24px] relative rounded-[12px] shrink-0 w-[600px]" data-name="j-publishing_form">
      <img
        src={imgFormPlaceholder}
        alt="J-Publishing Form Placeholder"
        className="w-full h-auto"
      />
    </div>
  );
}

export function PublishRenewalCardsContainer() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex flex-col gap-[16px] items-start p-[32px] relative rounded-[8px] size-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Heading />
      <Container1 />
      <Frame2 />
      <Frame3 />
      <Container2 />
      <JPublishingForm />
    </div>
  );
}