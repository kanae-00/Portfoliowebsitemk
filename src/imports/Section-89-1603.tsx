import svgPaths from "./svg-1o1rll3vjb";
import svgPathsPublish from "./svg-daz1d11gjq";
import RealEstateButtonsContainer from "./Container-100-267";
import imgImage34 from "figma:asset/d675c8ce86fe89f9f4ba780cc058194f9fc86268.png";
import { useParams } from "react-router";
import { projectDetails } from "@/app/data/projects.tsx";
import { PublishRenewalCardsContainer } from "@/app/components/PublishRenewalCards";
import { OwnerMansionCards } from "@/app/components/OwnerMansionCards";
import { CompanyNewsCards } from "@/app/components/CompanyNewsCards";

type OnImageClick = (image: {
  src: string;
  title: string;
  description: string[];
}) => void;

function Icon() {
  return (
    <div
      className="relative shrink-0 size-[20px]"
      data-name="Icon"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="Icon">
          <path
            d={svgPaths.p320b8400}
            id="Vector"
            stroke="#4B6333"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.66667"
          />
          <path
            d={svgPaths.p3632fd00}
            id="Vector_2"
            stroke="#4B6333"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.66667"
          />
          <path
            d="M10 18.3333V10"
            id="Vector_3"
            stroke="#4B6333"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.66667"
          />
        </g>
      </svg>
    </div>
  );
}

function Container() {
  return (
    <div
      className="bg-[#abc491] relative rounded-[8px] shrink-0 size-[40px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div
      className="h-[32px] relative shrink-0"
      data-name="Heading 2"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="font-sans font-medium leading-[32px] left-0 not-italic text-[#0e1829] text-[24px] top-0 tracking-[0.0703px]">
          UI Components / Design System
        </p>
      </div>
    </div>
  );
}

function Title() {
  return (
    <div
      className="content-stretch flex gap-[12px] h-[57px] items-center pb-px relative shrink-0 w-[782px]"
      data-name="Title"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#4b6333] border-b border-solid inset-0 pointer-events-none"
      />
      <Container />
      <Heading />
    </div>
  );
}

function Heading1() {
  return (
    <div
      className="h-[37px] relative shrink-0 w-full"
      data-name="Heading 3"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#a1aa9c] border-b border-solid inset-0 pointer-events-none"
      />
      <p className="absolute font-sans font-medium leading-[28px] left-0 not-italic text-[#0e1829] text-[18px] top-0 tracking-[-0.4395px]">
        Atoms
      </p>
    </div>
  );
}

function Heading2() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="Heading 4"
    >
      <p className="absolute font-sans font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">
        Typography
      </p>
    </div>
  );
}

function Paragraph() {
  return (
    <div
      className="content-stretch flex h-[16px] items-start relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="flex-[1_0_0] font-sans font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[#0e1829] text-[12px] whitespace-pre-wrap">
        Heading: Regular weight
      </p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div
      className="content-stretch flex h-[16px] items-start relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="flex-[1_0_0] font-sans font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[#0e1829] text-[12px] whitespace-pre-wrap">
        Body: Regular weight
      </p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div
      className="content-stretch flex h-[16px] items-start relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="flex-[1_0_0] font-sans font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[#0e1829] text-[12px] whitespace-pre-wrap">
        16px-based scale
      </p>
    </div>
  );
}

function Container5() {
  return (
    <div
      className="content-stretch flex flex-col gap-[8px] h-[64px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Paragraph />
      <Paragraph1 />
      <Paragraph2 />
    </div>
  );
}

function Container4() {
  return (
    <div
      className="bg-[#f7f7f0] col-[1] relative rounded-[8px] row-[1] self-stretch shrink-0"
      data-name="Container"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <div className="content-stretch flex flex-col gap-[12px] items-start pb-px pt-[17px] px-[17px] relative size-full">
        <Heading2 />
        <Container5 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="Heading 4"
    >
      <p className="absolute font-sans font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">
        Color System
      </p>
    </div>
  );
}

function Container7() {
  const { id } = useParams<{ id: string }>();
  const project = id ? projectDetails[id] : null;
  const colors = project?.colorPalette
    ? [
        project.colorPalette.primaryColor,
        project.colorPalette.accentColor,
        ...project.colorPalette.other,
      ]
    : ["#2563eb", "#475569", "#e5e7eb", "#dc2626", "#16a34a", "#936b00"];

  return (
    <div
      className="content-stretch flex gap-[4px] h-[24px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      {colors.map((color, index) => (
        <div
          key={index}
          className="rounded-[4px] shrink-0 size-[24px]"
          style={{ backgroundColor: color }}
          data-name="Container"
        />
      ))}
    </div>
  );
}

function Paragraph3() {
  return (
    <div
      className="content-stretch flex h-[16px] items-start relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="flex-[1_0_0] font-sans font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[#0e1829] text-[12px] whitespace-pre-wrap">
        Primary / Accent / Neutral
      </p>
    </div>
  );
}

function Container6() {
  return (
    <div
      className="bg-[#f7f7f0] col-[2] relative rounded-[8px] row-[1] self-stretch shrink-0"
      data-name="Container"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <div className="content-stretch flex flex-col gap-[12px] items-start pb-px pt-[17px] px-[17px] relative size-full">
        <Heading3 />
        <Container7 />
        <Paragraph3 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="Heading 4"
    >
      <p className="absolute font-sans font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">
        Spacing
      </p>
    </div>
  );
}

function Container16() {
  return (
    <div
      className="bg-[#697065] rounded-[4px] shrink-0 size-[4px]"
      data-name="Container"
    />
  );
}

function Container17() {
  return (
    <div
      className="bg-[#697065] h-[4px] rounded-[4px] shrink-0 w-[8px]"
      data-name="Container"
    />
  );
}

function Container18() {
  return (
    <div
      className="bg-[#697065] h-[4px] rounded-[4px] shrink-0 w-[16px]"
      data-name="Container"
    />
  );
}

function Container19() {
  return (
    <div
      className="bg-[#697065] h-[4px] rounded-[4px] shrink-0 w-[24px]"
      data-name="Container"
    />
  );
}

function Container20() {
  return (
    <div
      className="bg-[#697065] h-[4px] rounded-[4px] shrink-0 w-[32px]"
      data-name="Container"
    />
  );
}

function Container15() {
  return (
    <div
      className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container16 />
      <Container17 />
      <Container18 />
      <Container19 />
      <Container20 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div
      className="content-stretch flex h-[16px] items-start relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="flex-[1_0_0] font-sans font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[#0e1829] text-[12px] whitespace-pre-wrap">
        4 / 8 / 16 / 24 / 32
      </p>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Container15 />
      <Paragraph4 />
    </div>
  );
}

function Container14() {
  return (
    <div
      className="bg-[#f7f7f0] col-[3] relative rounded-[8px] row-[1] self-stretch shrink-0"
      data-name="Container"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <div className="content-stretch flex flex-col gap-[12px] items-start pb-px pt-[17px] px-[17px] relative size-full">
        <Heading4 />
        <Frame15 />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div
      className="gap-[16px] grid grid-cols-[repeat(3,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[130px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container4 />
      <Container6 />
      <Container14 />
    </div>
  );
}

function Container2() {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] h-[183px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Heading1 />
      <Container3 />
    </div>
  );
}

function Heading5() {
  return (
    <div
      className="h-[37px] relative shrink-0 w-full"
      data-name="Heading 3"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#abc491] border-b border-solid inset-0 pointer-events-none"
      />
      <p className="absolute font-sans font-medium leading-[28px] left-0 not-italic text-[#0e1829] text-[18px] top-0 tracking-[-0.4395px]">
        Components
      </p>
    </div>
  );
}

function Heading6() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="Heading 4"
    >
      <p className="absolute font-sans font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">
        Buttons
      </p>
    </div>
  );
}

function LoginFill0Wght300Grad0Opsz() {
  return (
    <div
      className="relative shrink-0 size-[24px]"
      data-name="login_FILL0_wght300_GRAD0_opsz24 1"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="login_FILL0_wght300_GRAD0_opsz24 1">
          <path
            d={svgPaths.p1844e000}
            fill="white"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function TimecardButton() {
  return (
    <div
      className="bg-[#2563eb] content-stretch flex gap-[10px] items-center justify-center max-w-[400px] min-w-[180px] p-[16px] relative rounded-[12px] shrink-0 w-[180px]"
      data-name="Timecard-button"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#2563eb] border-solid inset-0 pointer-events-none rounded-[12px]"
      />
      <LoginFill0Wght300Grad0Opsz />
      <p className="font-sans font-medium leading-[28px] relative shrink-0 text-[18px] text-white">
        出勤
      </p>
    </div>
  );
}

function TimecardButton1() {
  return (
    <div
      className="bg-[#2563eb] content-stretch flex gap-[10px] items-center justify-center max-w-[400px] min-w-[180px] p-[16px] relative rounded-[12px] shrink-0 w-[180px]"
      data-name="Timecard-button"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#2563eb] border-solid inset-0 pointer-events-none rounded-[12px]"
      />
      <p className="font-sans font-medium leading-[28px] relative shrink-0 text-[18px] text-white">
        退勤
      </p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0">
      <TimecardButton />
      <TimecardButton1 />
    </div>
  );
}

function ExpensesIcon() {
  return (
    <div
      className="relative shrink-0 size-[40px]"
      data-name="ExpensesIcon 1"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 40 40"
      >
        <g id="ExpensesIcon 1">
          <rect fill="#F3F4F6" height="40" rx="20" width="40" />
          <path
            d={svgPaths.p29111180}
            fill="#1C1C1C"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function FunctionItems() {
  return (
    <div
      className="content-stretch flex flex-col gap-[8px] items-center justify-center p-[8px] relative rounded-[12px] shrink-0 w-[105px]"
      data-name="Function-items"
    >
      <ExpensesIcon />
      <p className="font-sans font-normal leading-[20px] relative shrink-0 text-[#1c1c1c] text-[14px]">
        お知らせ
      </p>
    </div>
  );
}

function ExpensesIcon1() {
  return (
    <div
      className="relative shrink-0 size-[40px]"
      data-name="ExpensesIcon 1"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 40 40"
      >
        <g id="ExpensesIcon 1">
          <rect fill="white" height="40" rx="20" width="40" />
          <path
            d={svgPaths.p29111180}
            fill="#2563EB"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function FunctionItems1() {
  return (
    <div
      className="bg-[rgba(37,99,235,0.1)] content-stretch flex flex-col gap-[8px] items-center justify-center p-[8px] relative rounded-[12px] shrink-0 w-[105px]"
      data-name="Function-items"
    >
      <ExpensesIcon1 />
      <p className="font-sans font-normal leading-[20px] relative shrink-0 text-[#2563eb] text-[14px]">
        お知らせ
      </p>
    </div>
  );
}

function Frame16() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start p-[16px] relative shrink-0">
      <FunctionItems />
      <FunctionItems1 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0">
      <Frame17 />
      <Frame16 />
    </div>
  );
}

function PublishHeading() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-sans font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">Buttons</p>
    </div>
  );
}

function PublishFrame() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPathsPublish.p1512b0b0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

import imgGLishButton from "figma:asset/a235b14634cdd49b61f153c60d3b443f6c20f582.png";
import imgLabelSearchButton from "figma:asset/2aedba75b593beedf4584aa4335e8a1ca2ae00b5.png";

function PublishIconButton() {
  return (
    <div className="relative shrink-0 cursor-pointer hover:opacity-80 transition-opacity" data-name="icon_button">
      <img 
        src={imgLabelSearchButton} 
        alt="レーベルから探す" 
        className="block h-[56px] w-auto object-contain"
      />
    </div>
  );
}

function PublishFooterLabelB() {
  return (
    <div className="relative shrink-0 cursor-pointer hover:opacity-80 transition-opacity" data-name="footer_label_B">
      <img 
        src={imgGLishButton} 
        alt="G-Lish" 
        className="block h-[64px] w-auto object-contain"
      />
    </div>
  );
}

function PublishFrame6() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0">
      <PublishIconButton />
      <PublishFooterLabelB />
    </div>
  );
}

import imgSearchBox from "figma:asset/e13674c6bd9d16b6bd7f9569a5b710e269175129.png";
import imgContactButton from "figma:asset/b357b341b20b77946568be967409696918d21f99.png";

function PublishSearchBox() {
  return (
    <div className="relative shrink-0 cursor-text hover:opacity-80 transition-opacity" data-name="Search_box">
      <img
        src={imgSearchBox}
        alt="検索したい作品名、カテゴリを入力"
        className="block h-[44px] w-auto object-contain"
      />
    </div>
  );
}

function PublishButtonB() {
  return (
    <div className="relative shrink-0 cursor-pointer hover:opacity-80 transition-opacity" data-name="button_B">
      <img
        src={imgContactButton}
        alt="ご感想・お問合せ"
        className="block h-[44px] w-auto object-contain"
      />
    </div>
  );
}

function PublishFrame5() {
  return (
    <div className="content-stretch flex gap-[24px] items-center justify-end relative shrink-0">
      <PublishSearchBox />
      <PublishButtonB />
    </div>
  );
}

function PublishButtonsContainer() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex flex-col gap-[12px] items-start p-[32px] relative rounded-[8px] size-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <PublishHeading />
      <PublishFrame6 />
      <PublishFrame5 />
    </div>
  );
}

function Container23() {
  const { id } = useParams<{ id: string }>();

  if (id === "publish-site-renewal") {
    return <PublishButtonsContainer />;
  }

  if (id === "real-estate-site-renewal") {
    return <RealEstateButtonsContainer />;
  }

  return (
    <div
      className="bg-[#f7f7f0] relative rounded-[8px] shrink-0 w-full"
      data-name="Container"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <div className="content-stretch flex flex-col gap-[12px] items-start p-[32px] relative w-full">
        {/* Content Container */}
        <Heading6 />
        <Frame18 />
      </div>
    </div>
  );
}

function Heading7() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="Heading 4"
    >
      <p className="absolute font-sans font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">
        Toaster
      </p>
    </div>
  );
}

function CheckIcon1() {
  return (
    <div
      className="relative shrink-0 size-[24px]"
      data-name="CheckIcon"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="CheckIcon">
          <path
            d={svgPaths.p75abb00}
            fill="#16A34A"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function CheckIcon() {
  return (
    <div
      className="bg-[rgba(22,163,74,0.1)] content-stretch flex items-center justify-center overflow-clip px-[5px] py-[4px] relative rounded-[55px] shrink-0 size-[24px]"
      data-name="CheckIcon"
    >
      <CheckIcon1 />
    </div>
  );
}

function HeaderTitle() {
  return (
    <div
      className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0"
      data-name="header-title"
    >
      <p className="font-sans font-normal leading-[16px] opacity-80 relative shrink-0 text-[#1c1c1c] text-[12px]">
        削除しました。
      </p>
    </div>
  );
}

function HeaderTitle1() {
  return (
    <div
      className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0"
      data-name="header-title"
    >
      <p className="font-sans font-normal leading-[16px] opacity-80 relative shrink-0 text-[#6b7280] text-[10px]">
        クリックして閉じる
      </p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0">
      <HeaderTitle />
      <HeaderTitle1 />
    </div>
  );
}

function Toaster() {
  return (
    <div
      className="bg-white content-stretch flex gap-[8px] items-center min-w-[200px] overflow-clip px-[8px] py-[12px] relative rounded-[8px] shrink-0"
      data-name="Toaster"
    >
      <CheckIcon />
      <Frame11 />
    </div>
  );
}

function CheckIcon3() {
  return (
    <div
      className="relative shrink-0 size-[24px]"
      data-name="CheckIcon"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="CheckIcon">
          <path
            d={svgPaths.p75abb00}
            fill="#16A34A"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function CheckIcon2() {
  return (
    <div
      className="bg-[rgba(22,163,74,0.1)] content-stretch flex items-center justify-center overflow-clip px-[5px] py-[4px] relative rounded-[55px] shrink-0 size-[24px]"
      data-name="CheckIcon"
    >
      <CheckIcon3 />
    </div>
  );
}

function HeaderTitle2() {
  return (
    <div
      className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0"
      data-name="header-title"
    >
      <p className="font-sans font-normal leading-[16px] opacity-80 relative shrink-0 text-[#1c1c1c] text-[12px]">
        送信しました。
      </p>
    </div>
  );
}

function HeaderTitle3() {
  return (
    <div
      className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0"
      data-name="header-title"
    >
      <p className="font-sans font-normal leading-[16px] opacity-80 relative shrink-0 text-[#6b7280] text-[10px]">
        クリックして閉じる
      </p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0">
      <HeaderTitle2 />
      <HeaderTitle3 />
    </div>
  );
}

function Toaster1() {
  return (
    <div
      className="bg-white content-stretch flex gap-[8px] items-center min-w-[200px] overflow-clip px-[8px] py-[12px] relative rounded-[8px] shrink-0"
      data-name="Toaster"
    >
      <CheckIcon2 />
      <Frame12 />
    </div>
  );
}

function CheckIcon5() {
  return (
    <div
      className="relative shrink-0 size-[24px]"
      data-name="CheckIcon"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="CheckIcon">
          <path
            d={svgPaths.p101ad480}
            fill="#DC2626"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function CheckIcon4() {
  return (
    <div
      className="bg-[rgba(220,38,38,0.1)] content-stretch flex items-center justify-center overflow-clip px-[5px] py-[4px] relative rounded-[55px] shrink-0 size-[24px]"
      data-name="CheckIcon"
    >
      <CheckIcon5 />
    </div>
  );
}

function HeaderTitle4() {
  return (
    <div
      className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0"
      data-name="header-title"
    >
      <p className="font-sans font-normal leading-[16px] opacity-80 relative shrink-0 text-[#1c1c1c] text-[12px]">
        エラーが発生しました。
      </p>
    </div>
  );
}

function HeaderTitle5() {
  return (
    <div
      className="content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0"
      data-name="header-title"
    >
      <p className="font-sans font-normal leading-[16px] opacity-80 relative shrink-0 text-[#6b7280] text-[10px]">
        クリックして閉じる
      </p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0">
      <HeaderTitle4 />
      <HeaderTitle5 />
    </div>
  );
}

function Toaster2() {
  return (
    <div
      className="bg-white content-stretch flex gap-[8px] items-center min-w-[200px] overflow-clip px-[8px] py-[12px] relative rounded-[8px] shrink-0"
      data-name="Toaster"
    >
      <CheckIcon4 />
      <Frame13 />
    </div>
  );
}

function Container25() {
  return (
    <div
      className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
      data-name="Container"
    >
      <Toaster />
      <Toaster1 />
      <Toaster2 />
    </div>
  );
}

function Container24() {
  const { id } = useParams<{ id: string }>();

  if (id === "publish-site-renewal" || id === "real-estate-site-renewal") {
    return null;
  }

  return (
    <div
      className="bg-[#f7f7f0] relative rounded-[8px] shrink-0 w-full"
      data-name="Container"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <div className="content-stretch flex flex-col gap-[12px] items-start p-[32px] relative w-full">
        <Heading7 />
        <Container25 />
      </div>
    </div>
  );
}

function Heading8() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="Heading 4"
    >
      <p className="absolute font-sans font-medium leading-[20px] left-0 not-italic text-[#0e1829] text-[14px] top-0 tracking-[-0.1504px]">
        Cards
      </p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-sans font-normal leading-[20px] left-0 not-italic text-[#4e534b] text-[14px] top-0 tracking-[-0.1504px]">
        カードコンポーネント - 情報のグループ化に使用
      </p>
    </div>
  );
}

function Container27() {
  return (
    <div
      className="bg-white h-[54px] relative rounded-[8px] shrink-0 w-full"
      data-name="Container"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#abc491] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <div className="content-stretch flex flex-col items-start pb-px pt-[17px] px-[17px] relative size-full">
        <Paragraph5 />
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute h-[39.997px] left-[4px] top-[4px] w-[40px]">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 40 39.9975"
      >
        <g id="Group 2">
          <path
            d={svgPaths.pca64340}
            fill="#2563EB"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function Logo() {
  return (
    <div
      className="relative shrink-0 size-[48px]"
      data-name="Logo"
    >
      <Group />
    </div>
  );
}

function LogoLg() {
  return (
    <div
      className="content-stretch flex gap-[4px] items-center justify-center overflow-clip p-[8px] relative shrink-0"
      data-name="Logo-lg"
    >
      <Logo />
      <p className="font-sans font-bold leading-[36px] relative shrink-0 text-[#2563eb] text-[36px]">
        TimeAssist
      </p>
    </div>
  );
}

function InfoFill0Wght300Grad0Opsz() {
  return (
    <div
      className="relative shrink-0 size-[24px]"
      data-name="info_FILL0_wght300_GRAD0_opsz24 1"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="info_FILL0_wght300_GRAD0_opsz24 1">
          <path
            d={svgPaths.p38b6b880}
            fill="#2563EB"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function HomeIcoon() {
  return (
    <div
      className="bg-white content-stretch flex items-center justify-center overflow-clip px-[5px] py-[4px] relative rounded-[55px] shrink-0 size-[32px]"
      data-name="HomeIcoon 1"
    >
      <InfoFill0Wght300Grad0Opsz />
    </div>
  );
}

function HeaderTitle6() {
  return (
    <div
      className="content-stretch flex gap-[8px] items-center relative rounded-[12px] shrink-0"
      data-name="header-title"
    >
      <HomeIcoon />
      <p className="font-sans font-medium leading-[20px] relative shrink-0 text-[#1c1c1c] text-[14px]">
        パスワードの再設定
      </p>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-sans font-normal leading-[20px] min-h-px min-w-px relative text-[#1c1c1c] text-[14px] whitespace-pre-wrap">
        パスワードを再設定します。新規パスワード再設定用のリンクを送信いたしますので、メールアドレスを入力ください。
      </p>
    </div>
  );
}

function ExplanationCard() {
  return (
    <div
      className="bg-[rgba(37,99,235,0.1)] relative rounded-[12px] shrink-0 w-full"
      data-name="explanation-Card"
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
          <HeaderTitle6 />
          <Frame />
        </div>
      </div>
    </div>
  );
}

function Div() {
  return (
    <div
      className="content-stretch flex flex-col items-center relative shrink-0 w-full"
      data-name="div"
    >
      <ExplanationCard />
    </div>
  );
}

function InputLabel() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="input-label"
    >
      <p className="absolute font-sans font-normal inset-[0_68.59%_0_0] leading-[20px] text-[#1c1c1c] text-[14px]">
        メールアドレス
      </p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <p className="font-sans font-normal leading-[24px] opacity-80 relative shrink-0 text-[#6b7280] text-[16px]">
        t-demand@demand-link.jp
      </p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[4px]">
      <div
        aria-hidden="true"
        className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]"
      />
      <div className="content-stretch flex flex-col items-start p-[8px] relative w-full">
        <Frame8 />
      </div>
    </div>
  );
}

function Input() {
  return (
    <div
      className="content-stretch flex items-center relative shrink-0 w-full"
      data-name="input"
    >
      <Frame7 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <InputLabel />
      <Input />
    </div>
  );
}

function BaseButton() {
  return (
    <div
      className="bg-[#475569] content-stretch flex items-center justify-center min-w-[96px] px-[16px] py-[8px] relative rounded-[999px] shrink-0"
      data-name="BaseButton"
    >
      <p className="font-sans font-normal leading-[20px] relative shrink-0 text-[14px] text-white">
        送信
      </p>
    </div>
  );
}

function Div1() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full"
      data-name="div"
    >
      <BaseButton />
    </div>
  );
}

function MallforPasswordCard() {
  return (
    <div
      className="bg-white content-stretch flex flex-col gap-[24px] items-center p-[24px] relative rounded-[12px] shrink-0 w-[360px]"
      data-name="MallforPassword-Card"
    >
      <LogoLg />
      <Div />
      <Frame10 />
      <Div1 />
    </div>
  );
}

function Title1() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="Title"
    >
      <p className="absolute font-sans font-medium inset-[0_71.93%_-20%_0] leading-[24px] opacity-80 text-[#1c1c1c] text-[16px]">
        お知らせ一覧
      </p>
    </div>
  );
}

function Title2() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-[28px]"
      data-name="Title"
    >
      <p className="absolute font-sans font-medium inset-[0_-160.71%_-20%_0] leading-[24px] opacity-80 text-[#1c1c1c] text-[16px]">
        お知らせ1
      </p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative">
      <Title2 />
      <p className="font-sans font-medium leading-[20px] min-w-full opacity-80 relative shrink-0 text-[#1c1c1c] text-[14px] w-[min-content] whitespace-pre-wrap">
        announce1の本文サンプルテキストサンプルテキストサンプルテキスト
      </p>
    </div>
  );
}

function ArrowIcon() {
  return (
    <div
      className="relative shrink-0 size-[24px]"
      data-name="ArrowIcon 1"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="ArrowIcon 1">
          <path
            d={svgPaths.p3ff1a900}
            fill="#1C1C1C"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full">
      <Frame1 />
      <ArrowIcon />
    </div>
  );
}

function Div2() {
  return (
    <div
      className="bg-white relative rounded-tl-[12px] rounded-tr-[12px] shrink-0 w-full"
      data-name="div"
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
          <Frame2 />
        </div>
      </div>
    </div>
  );
}

function Hr() {
  return (
    <div
      className="bg-[#e5e7eb] h-px shrink-0 w-full"
      data-name="hr"
    />
  );
}

function AnnounceItemTop() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
      data-name="Announce-item-top"
    >
      <Div2 />
      <Hr />
    </div>
  );
}

function Title3() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-[28px]"
      data-name="Title"
    >
      <p className="absolute font-sans font-medium inset-[0_-160.71%_-20%_0] leading-[24px] opacity-80 text-[#1c1c1c] text-[16px]">
        お知らせ2
      </p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative">
      <Title3 />
      <p className="font-sans font-medium leading-[20px] min-w-full opacity-80 relative shrink-0 text-[#1c1c1c] text-[14px] w-[min-content] whitespace-pre-wrap">
        announce1の本文サンプルテキストサンプルテキストサンプルテキスト
      </p>
    </div>
  );
}

function ArrowIcon1() {
  return (
    <div
      className="relative shrink-0 size-[24px]"
      data-name="ArrowIcon 1"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="ArrowIcon 1">
          <path
            d={svgPaths.p3ff1a900}
            fill="#1C1C1C"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full">
      <Frame4 />
      <ArrowIcon1 />
    </div>
  );
}

function Div3() {
  return (
    <div
      className="bg-white relative shrink-0 w-full"
      data-name="div"
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-start p-[16px] relative w-full">
          <Frame3 />
        </div>
      </div>
    </div>
  );
}

function Hr1() {
  return (
    <div
      className="bg-[#e5e7eb] h-px shrink-0 w-full"
      data-name="hr"
    />
  );
}

function AnnounceItemMiddle() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
      data-name="Announce-item-middle"
    >
      <Div3 />
      <Hr1 />
    </div>
  );
}

function Title4() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-[28px]"
      data-name="Title"
    >
      <p className="absolute font-sans font-medium inset-[0_-160.71%_-20%_0] leading-[24px] opacity-80 text-[#1c1c1c] text-[16px]">
        お知らせ3
      </p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative">
      <Title4 />
      <p className="font-sans font-medium leading-[20px] min-w-full opacity-80 relative shrink-0 text-[#1c1c1c] text-[14px] w-[min-content] whitespace-pre-wrap">
        announce1の本文サンプルテキストサンプルテキストサンプルテキスト
      </p>
    </div>
  );
}

function ArrowIcon2() {
  return (
    <div
      className="relative shrink-0 size-[24px]"
      data-name="ArrowIcon 1"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="ArrowIcon 1">
          <path
            d={svgPaths.p3ff1a900}
            fill="#1C1C1C"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full">
      <Frame6 />
      <ArrowIcon2 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute bg-[#dc2626] left-[8px] rounded-[999px] size-[6px] top-[8px]">
      <div className="size-full" />
    </div>
  );
}

function AnnounceItemBottom() {
  return (
    <div
      className="bg-white relative rounded-bl-[12px] rounded-br-[12px] shrink-0 w-full"
      data-name="Announce-item-bottom"
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
          <Frame5 />
          <Frame9 />
        </div>
      </div>
    </div>
  );
}

function AnnounceSection() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
      data-name="Announce-section"
    >
      <AnnounceItemTop />
      <AnnounceItemMiddle />
      <AnnounceItemBottom />
    </div>
  );
}

function AllNewsSection() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px relative"
      data-name="all_news_Section"
    >
      <Title1 />
      <AnnounceSection />
    </div>
  );
}

function Frame14() {
  return <OwnerMansionCards />;
}

function Paragraph6() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-sans font-normal leading-[20px] left-0 not-italic text-[#4e534b] text-[14px] top-0 tracking-[-0.1504px]">
        テーブルコンポーネント - 情報のグループ化に使用
      </p>
    </div>
  );
}

function Container28() {
  return null;
}

function Frame19({
  onImageClick,
}: {
  onImageClick?: OnImageClick;
}) {
  return null;
}

function Container26({
  onImageClick,
}: {
  onImageClick?: OnImageClick;
}) {
  const { id } = useParams<{ id: string }>();

  if (id === "publish-site-renewal") {
    return <PublishRenewalCardsContainer />;
  }

  return (
    <div
      className="bg-[#f7f7f0] relative rounded-[8px] shrink-0 w-full"
      data-name="Container"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[32px] relative w-full">
        <Heading8 />
        <Container27 />
        <Frame14 />
        <CompanyNewsCards />
      </div>
    </div>
  );
}

function Container22({
  onImageClick,
}: {
  onImageClick?: OnImageClick;
}) {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container23 />
      <Container24 />
      <Container26 onImageClick={onImageClick} />
    </div>
  );
}

function Container21({
  onImageClick,
}: {
  onImageClick?: OnImageClick;
}) {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Heading5 />
      <Container22 onImageClick={onImageClick} />
    </div>
  );
}

function Container1({
  onImageClick,
}: {
  onImageClick?: OnImageClick;
}) {
  return (
    <div
      className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container2 />
      <Container21 onImageClick={onImageClick} />
    </div>
  );
}

export default function Section({
  onImageClick,
}: {
  onImageClick?: OnImageClick;
}) {
  return (
    <div
      className="bg-white content-stretch flex flex-col gap-[24px] items-start p-[33px] relative rounded-[8px] size-full"
      data-name="Section"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <Title />
      <Container1 onImageClick={onImageClick} />
    </div>
  );
}