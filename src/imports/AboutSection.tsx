function AboutScrollNum() {
  return (
    <div className="h-[55px] relative shrink-0 w-[76px]" data-name="AboutScrollNum">
      <div className="absolute flex flex-col font-['Playfair_Display:Regular',sans-serif] font-normal inset-0 justify-center leading-[0] text-[#4b6333] text-[60px]">
        <p className="css-4hzbpn leading-[normal]">01</p>
      </div>
    </div>
  );
}

function ContainerTitle() {
  return (
    <div className="relative shrink-0 w-full" data-name="ContainerTitle">
      <div aria-hidden="true" className="absolute border-[#4b6333] border-l-4 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[20px] py-[4px] relative w-full">
          <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[1.75] relative shrink-0 text-[#0e1829] text-[16px] tracking-[0.64px]" style={{ fontFeatureSettings: "'pwid'" }}>
            はじめまして
          </p>
        </div>
      </div>
    </div>
  );
}

function AboutDesc() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start py-[16px] relative shrink-0 w-[408.5px]" data-name="AboutDesc">
      <ContainerTitle />
      <div className="font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[27.2px] not-italic relative shrink-0 text-[#4e534b] text-[16px] tracking-[-0.3125px] w-full">
        <p className="css-4hzbpn mb-0">サイトを閲覧いただきありがとうございます。</p>
        <p className="css-4hzbpn mb-0">&nbsp;</p>
        <p className="css-4hzbpn mb-0">私のキャリアは、建築からIT、マネジメントから実装まで、少し遠回りをしているように見えるかもしれません。</p>
        <p className="css-4hzbpn mb-0">&nbsp;</p>
        <p className="css-4hzbpn mb-0">ただ、振り返ってみると、</p>
        <p className="css-4hzbpn mb-0">それぞれの経験は偶然ではなく、</p>
        <p className="css-4hzbpn mb-0">今の仕事につながる「点」だったと感じています。</p>
        <p className="css-4hzbpn mb-0">この About セクションでは、</p>
        <p className="css-4hzbpn mb-0">その点がどのようにつながってきたのかを、</p>
        <p className="css-4hzbpn">時系列でお話しします。</p>
      </div>
    </div>
  );
}

function SampleImg() {
  return (
    <div className="bg-[#697065] content-stretch flex flex-col items-center justify-center relative rounded-[8px] self-stretch shrink-0 w-[408.5px]" data-name="SampleImg">
      <p className="css-ew64yg font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#fefffc] text-[20px]">IMAGE</p>
    </div>
  );
}

function AboutWrap() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0" data-name="AboutWrap">
      <AboutScrollNum />
      <AboutDesc />
      <SampleImg />
    </div>
  );
}

export default function AboutSection() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex flex-col gap-[32px] items-center overflow-clip pb-[80px] pt-[40px] px-[80px] relative rounded-[8px] size-full" data-name="AboutSection">
      <div className="css-g0mm18 flex flex-col font-['Playfair_Display:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#4b6333] text-[60px]">
        <p className="css-ew64yg leading-[normal]">About</p>
      </div>
      <AboutWrap />
    </div>
  );
}