import svgPaths from "./svg-5ojnxzhm3k";
import exampleImage from 'figma:asset/e479e6ea8f083995c374bd5a035bc36e4e49cd8c.png';

function Group() {
  return (
    <div className="absolute h-[39.997px] left-[4px] top-[4px] w-[40px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 39.9975">
        <g id="Group 2">
          <path d={svgPaths.pca64340} fill="var(--fill-0, #2563EB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Logo() {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Logo">
      <Group />
    </div>
  );
}

function LogoLg() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center overflow-clip p-[8px] relative shrink-0" data-name="Logo-lg">
      <Logo />
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[36px] relative shrink-0 text-[#2563eb] text-[36px]">TimeAssist</p>
    </div>
  );
}

function Div() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="div">
      <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#6b7280] text-[16px]">t-demand@demand-link.jp</p>
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start justify-center p-[8px] relative rounded-[6px] shrink-0 w-[312px]" data-name="input">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <Div />
    </div>
  );
}

function Input() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[12px] relative rounded-[4px] shrink-0" data-name="input">
      <Input1 />
    </div>
  );
}

function InputText() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Input-text">
      <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#1c1c1c] text-[16px]">メールアドレス</p>
      <Input />
    </div>
  );
}

function VisibilityOff24DpFill0Wght300Grad0Opsz() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="visibility_off_24dp_FILL0_wght300_GRAD0_opsz24 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="visibility_off_24dp_FILL0_wght300_GRAD0_opsz24 1">
          <path d={svgPaths.p201ec500} fill="var(--fill-0, #6B7280)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Div1() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0" data-name="div">
      <VisibilityOff24DpFill0Wght300Grad0Opsz />
      <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#6b7280] text-[16px]">●●●●●●●●●●</p>
    </div>
  );
}

function Input3() {
  return (
    <div className="bg-white content-stretch flex items-center p-[8px] relative rounded-[6px] shrink-0 w-[312px]" data-name="input">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <Div1 />
    </div>
  );
}

function Input2() {
  return (
    <div className="content-stretch flex items-start pt-[12px] relative rounded-[4px] shrink-0" data-name="input">
      <Input3 />
    </div>
  );
}

function InputTextPassword() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Input-text-password">
      <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#1c1c1c] text-[16px]">パスワード</p>
      <Input2 />
    </div>
  );
}

function LoginFill0Wght300Grad0Opsz() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="login_FILL0_wght300_GRAD0_opsz24 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="login_FILL0_wght300_GRAD0_opsz24 1">
          <path d={svgPaths.p1844e000} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function BaseButton() {
  return (
    <div className="bg-[#475569] content-stretch flex gap-[4px] items-center justify-center p-[8px] relative rounded-[8px] shrink-0" data-name="BaseButton">
      <LoginFill0Wght300Grad0Opsz />
      <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-white">ログイン</p>
    </div>
  );
}

function Div2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="div">
      <BaseButton />
    </div>
  );
}

function Section1() {
  return (
    <img
      src={exampleImage}
      alt="Login Screen"
      className="bg-white object-cover object-top relative rounded-[12px] shrink-0 w-[360px] h-[400px]"
      data-name="section"
    />
  );
}

function Section() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0" data-name="section">
      <Section1 />
      <p className="[text-decoration-skip-ink:none] decoration-solid font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1c1c1c] text-[14px] underline">パスワードを忘れてしまった場合</p>
    </div>
  );
}

export default function Component0001Pc() {
  return (
    <div className="bg-[#f3f4f6] content-stretch flex flex-col items-center justify-center relative size-full" data-name="00-01_ ログイン画面_PC">
      <Section />
    </div>
  );
}
