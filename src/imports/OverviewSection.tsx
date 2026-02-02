import svgPaths from "./svg-r5zi6xid9u";
type TitleProps = {
  className?: string;
  title?: "Outcome" | "Background&Issues" | "Goals&Requirements" | "VisualDesign" | "Overview" | "UXStrategy" | "InfoArchitecture" | "UseCases" | "Wireframes" | "UIComponentsDesignSystem";
};

function Title({ className, title = "Overview" }: TitleProps) {
  const isBackgroundIssues = title === "Background&Issues";
  const isGoalsRequirements = title === "Goals&Requirements";
  const isInfoArchitecture = title === "InfoArchitecture";
  const isOutcome = title === "Outcome";
  const isOutcomeOrUiComponentsDesignSystemOrWireframesOrUseCasesOrInfo = ["Outcome", "UIComponentsDesignSystem", "Wireframes", "UseCases", "InfoArchitecture", "UXStrategy", "Overview"].includes(title);
  const isOutcomeOrUiComponentsDesignSystemOrWireframesOrUseCasesOrInfo1 = ["Outcome", "UIComponentsDesignSystem", "Wireframes", "UseCases", "InfoArchitecture", "UXStrategy"].includes(title);
  const isOverview = title === "Overview";
  const isUiComponentsDesignSystem = title === "UIComponentsDesignSystem";
  const isUiComponentsDesignSystemOrWireframesOrUseCasesOrInfo = ["UIComponentsDesignSystem", "Wireframes", "UseCases", "InfoArchitecture", "UXStrategy"].includes(title);
  const isUseCases = title === "UseCases";
  const isUxStrategy = title === "UXStrategy";
  const isVisualDesign = title === "VisualDesign";
  const isVisualDesignOrGoalsRequirements = ["VisualDesign", "Goals&Requirements"].includes(title);
  const isVisualDesignOrGoalsRequirementsOrBackgroundIssues = ["VisualDesign", "Goals&Requirements", "Background&Issues"].includes(title);
  const isWireframes = title === "Wireframes";
  return (
    <div className={className || `relative w-[782px] ${isBackgroundIssues ? "border-[#6d8a50] border-b border-solid h-[49px]" : isVisualDesignOrGoalsRequirements ? "border-[#4b6333] border-b border-solid h-[49px]" : "content-stretch flex gap-[12px] h-[57px] items-center pb-px"}`}>
      {isOutcomeOrUiComponentsDesignSystemOrWireframesOrUseCasesOrInfo && (
        <>
          <div aria-hidden="true" className="absolute border-[#4b6333] border-b border-solid inset-0 pointer-events-none" />
          <div className="bg-[#abc491] relative rounded-[8px] shrink-0 size-[40px]" data-name="Container">
            <div aria-hidden={isOverview ? "true" : undefined} className={`border-solid ${isOverview ? "absolute border border-[#abc491] inset-0 pointer-events-none rounded-[8px]" : "bg-clip-padding border-0 border-[transparent] content-stretch flex items-center justify-center relative size-full"}`}>
              {isOutcomeOrUiComponentsDesignSystemOrWireframesOrUseCasesOrInfo1 && (
                <div className="relative shrink-0 size-[20px]" data-name="Icon">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <g clipPath={isOutcome ? "url(#clip0_40_1216)" : undefined} id="Icon">
                      <path d={isUxStrategy ? svgPaths.pdf995c0 : isInfoArchitecture ? svgPaths.p1846cb40 : isUseCases ? svgPaths.p1f5dba00 : isWireframes ? svgPaths.p1cec7ff0 : isUiComponentsDesignSystem ? svgPaths.p320b8400 : svgPaths.p15eed500} id="Vector" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                      <path d={isUxStrategy ? "M7.5 15H12.5" : isInfoArchitecture ? "M12.5 4.80326V17.3033" : isUseCases ? svgPaths.p17f7d000 : isWireframes ? svgPaths.p38772900 : isUiComponentsDesignSystem ? svgPaths.p3632fd00 : svgPaths.p3fe63d80} id="Vector_2" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                      {isUiComponentsDesignSystemOrWireframesOrUseCasesOrInfo && <path d={isUxStrategy ? "M8.33333 18.3333H11.6667" : isInfoArchitecture ? "M7.5 2.69674V15.1967" : isUseCases ? svgPaths.p42d6b00 : isWireframes ? svgPaths.p28a57900 : "M10 18.3333V10"} id="Vector_3" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />}
                    </g>
                    {isOutcome && (
                      <defs>
                        <clipPath id="clip0_40_1216">
                          <rect fill="white" height="20" width="20" />
                        </clipPath>
                      </defs>
                    )}
                  </svg>
                </div>
              )}
            </div>
            {isOverview && (
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
                <div className="relative shrink-0 size-[20px]" data-name="Icon">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <g clipPath="url(#clip0_40_1292)" id="Icon">
                      <path d={svgPaths.p14d24500} id="Vector" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                      <path d={svgPaths.p240d7000} id="Vector_2" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                      <path d={svgPaths.p25499600} id="Vector_3" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                    </g>
                    <defs>
                      <clipPath id="clip0_40_1292">
                        <rect fill="white" height="20" width="20" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
              </div>
            )}
          </div>
          <div className={`h-[32px] relative shrink-0 ${isOverview ? "w-[100.047px]" : isUxStrategy ? "w-[128.625px]" : isInfoArchitecture ? "w-[257.109px]" : isUseCases ? "w-[113.203px]" : isWireframes ? "w-[122.594px]" : isUiComponentsDesignSystem ? "w-[342.234px]" : "w-[98.172px]"}`} data-name="Heading 2">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
              <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[32px] left-0 not-italic text-[#0e1829] text-[24px] top-0 tracking-[0.0703px]">{isUxStrategy ? "UX Strategy" : isInfoArchitecture ? "Info Architecture" : isUseCases ? "Use Cases" : isWireframes ? "Wireframes" : isUiComponentsDesignSystem ? "UI Components / Design System" : isOutcome ? "Outcome" : "Overview"}</p>
            </div>
          </div>
        </>
      )}
      {isVisualDesignOrGoalsRequirementsOrBackgroundIssues && <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[32px] left-0 not-italic text-[#0e1829] text-[24px] top-0 tracking-[0.0703px]">{isBackgroundIssues ? "Background & Issues" : isGoalsRequirements ? "Goals & Requirements" : isVisualDesign ? "Visual Design" : ""}</p>}
    </div>
  );
}

export default function OverviewSection({ className }: { className?: string }) {
  return (
    <div className={className || "bg-white content-stretch flex flex-col gap-[24px] items-start p-[33px] relative rounded-[8px] w-[848px]"} data-name="Overview-Section">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Title className="content-stretch flex gap-[12px] h-[57px] items-center pb-px relative shrink-0 w-[782px]" />
      <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Paragraph">
        <p className="font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[26px] not-italic relative shrink-0 text-[#0e1829] text-[16px] tracking-[-0.3125px] w-[777px] whitespace-pre-wrap">
          社内業務における勤怠管理・経費精算を目的としたWebアプリケーションの開発。
          <br aria-hidden="true" />
          アナログ・Excel運用に起因する入力ミスや確認工数の多さを解消するため、
          <br aria-hidden="true" />
          業務フローを正しく理解した上で、日常的に使いやすいUI/UXを設計・実装した。
        </p>
      </div>
      <div className="gap-[16px] grid grid-cols-[repeat(3,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[118px] relative shrink-0 w-full" data-name="Container">
        <div className="bg-[#f7f7f0] col-[1] css-por8k5 relative rounded-[8px] row-[1] self-stretch shrink-0" data-name="Container">
          <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
          <div className="content-stretch flex flex-col gap-[8px] items-start pb-px pt-[17px] px-[17px] relative size-full">
            <div className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full" data-name="Container">
              <div className="relative shrink-0 size-[16px]" data-name="Icon">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                  <g id="Icon">
                    <path d={svgPaths.p32887f80} id="Vector" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    <path d={svgPaths.p3694d280} id="Vector_2" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    <path d={svgPaths.p188b8380} id="Vector_3" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    <path d={svgPaths.p11a5dbc0} id="Vector_4" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </g>
                </svg>
              </div>
              <div className="h-[16px] relative shrink-0 w-[25.203px]" data-name="Text">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#697065] text-[12px]">Role</p>
                </div>
              </div>
            </div>
            <div className="h-[40px] relative shrink-0 w-full" data-name="Paragraph">
              <p className="absolute font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#4b6333] text-[14px] top-0 tracking-[-0.1504px] w-[203px] whitespace-pre-wrap">UI/UXデザイン / フロントエンド実装 / 要件定義</p>
            </div>
          </div>
        </div>
        <div className="bg-[#f7f7f0] col-[2] css-por8k5 relative rounded-[8px] row-[1] self-stretch shrink-0" data-name="Container">
          <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
          <div className="content-stretch flex flex-col gap-[8px] items-start pb-px pt-[17px] px-[17px] relative size-full">
            <div className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full" data-name="Container">
              <div className="relative shrink-0 size-[16px]" data-name="Icon">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                  <g clipPath="url(#clip0_40_1270)" id="Icon">
                    <path d={svgPaths.p39ee6532} id="Vector" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    <path d="M8 4V8L10.6667 9.33333" id="Vector_2" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </g>
                  <defs>
                    <clipPath id="clip0_40_1270">
                      <rect fill="white" height="16" width="16" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <div className="h-[16px] relative shrink-0 w-[48.859px]" data-name="Text">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#697065] text-[12px]">Timeline</p>
                </div>
              </div>
            </div>
            <div className="h-[40px] relative shrink-0 w-full" data-name="Paragraph">
              <p className="absolute font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#4b6333] text-[14px] top-0 tracking-[-0.1504px] w-[212px] whitespace-pre-wrap">2024年3月 - 2025年4月(継続中 : 14ヶ月)</p>
            </div>
          </div>
        </div>
        <div className="bg-[#f7f7f0] col-[3] css-por8k5 relative rounded-[8px] row-[1] self-stretch shrink-0" data-name="Container">
          <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
          <div className="content-stretch flex flex-col gap-[8px] items-start pb-px pt-[17px] px-[17px] relative size-full">
            <div className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full" data-name="Container">
              <div className="relative shrink-0 size-[16px]" data-name="Icon">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                  <g id="Icon">
                    <path d={svgPaths.p32887f80} id="Vector" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    <path d={svgPaths.p3694d280} id="Vector_2" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    <path d={svgPaths.p188b8380} id="Vector_3" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    <path d={svgPaths.p11a5dbc0} id="Vector_4" stroke="var(--stroke-0, #4B6333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </g>
                </svg>
              </div>
              <div className="h-[16px] relative shrink-0 w-[31px]" data-name="Text">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#697065] text-[12px]">Team</p>
                </div>
              </div>
            </div>
            <div className="h-[60px] relative shrink-0 w-full" data-name="Paragraph">
              <p className="absolute font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#4b6333] text-[14px] top-0 tracking-[-0.1504px] w-[212px] whitespace-pre-wrap">PM 1名 / デザインエンジニア 1名 (自分) / フロントエンド 3名 / バックエンド 3名</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}