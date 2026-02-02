import svgPaths from "@/imports/svg-r5zi6xid9u";

interface OverviewSectionProps {
  summary: string;
  role: string;
  timeline: string;
  team: string;
}

export function OverviewSection({
  summary,
  role,
  timeline,
  team,
}: OverviewSectionProps) {
  return (
    <div
      className="bg-white content-stretch flex flex-col gap-[24px] items-start p-[33px] relative rounded-[8px] w-full max-w-[848px]"
      data-name="Overview-Section"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />

      {/* Title */}
      <div className="content-stretch flex gap-[12px] h-[57px] items-center pb-px relative shrink-0 w-full">
        <div
          aria-hidden="true"
          className="absolute border-[#4b6333] border-b border-solid inset-0 pointer-events-none"
        />
        <div
          className="bg-[#abc491] relative rounded-[8px] shrink-0 size-[40px]"
          data-name="Container"
        >
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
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
                <g clipPath="url(#clip0_40_1292)" id="Icon">
                  <path
                    d={svgPaths.p14d24500}
                    id="Vector"
                    stroke="var(--stroke-0, #4B6333)"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.66667"
                  />
                  <path
                    d={svgPaths.p240d7000}
                    id="Vector_2"
                    stroke="var(--stroke-0, #4B6333)"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.66667"
                  />
                  <path
                    d={svgPaths.p25499600}
                    id="Vector_3"
                    stroke="var(--stroke-0, #4B6333)"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.66667"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_40_1292">
                    <rect fill="white" height="20" width="20" />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
        </div>
        <div
          className="h-[32px] relative shrink-0 w-[100.047px]"
          data-name="Heading 2"
        >
          <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
            <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[32px] left-0 not-italic text-[#0e1829] text-[24px] top-0 tracking-[0.0703px]">
              Overview
            </p>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div
        className="content-stretch flex items-center justify-center relative shrink-0 w-full"
        data-name="Paragraph"
      >
        <p className="font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[26px] not-italic relative shrink-0 text-[#0e1829] text-[16px] tracking-[-0.3125px] w-full whitespace-pre-wrap">
          {summary}
        </p>
      </div>

      {/* Cards Container */}
      <div
        className="gap-[16px] grid grid-cols-1 md:grid-cols-3 relative shrink-0 w-full"
        data-name="Container"
      >
        {/* Role Card */}
        <div
          className="bg-[#f7f7f0] relative rounded-[8px] shrink-0"
          data-name="Container"
        >
          <div
            aria-hidden="true"
            className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]"
          />
          <div className="content-stretch flex flex-col gap-[8px] items-start pb-px pt-[17px] px-[17px] relative size-full">
            <div
              className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full"
              data-name="Container"
            >
              <div
                className="relative shrink-0 size-[16px]"
                data-name="Icon"
              >
                <svg
                  className="block size-full"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 16 16"
                >
                  <g id="Icon">
                    <path
                      d={svgPaths.p32887f80}
                      id="Vector"
                      stroke="var(--stroke-0, #4B6333)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.33333"
                    />
                    <path
                      d={svgPaths.p3694d280}
                      id="Vector_2"
                      stroke="var(--stroke-0, #4B6333)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.33333"
                    />
                    <path
                      d={svgPaths.p188b8380}
                      id="Vector_3"
                      stroke="var(--stroke-0, #4B6333)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.33333"
                    />
                    <path
                      d={svgPaths.p11a5dbc0}
                      id="Vector_4"
                      stroke="var(--stroke-0, #4B6333)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.33333"
                    />
                  </g>
                </svg>
              </div>
              <div
                className="h-[16px] relative shrink-0"
                data-name="Text"
              >
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#697065] text-[12px]">
                    Role
                  </p>
                </div>
              </div>
            </div>
            <div
              className="relative shrink-0 w-full min-h-[40px]"
              data-name="Paragraph"
            >
              <p className="font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[20px] not-italic text-[#4b6333] text-[14px] tracking-[-0.1504px] whitespace-pre-wrap">
                {role}
              </p>
            </div>
          </div>
        </div>

        {/* Timeline Card */}
        <div
          className="bg-[#f7f7f0] relative rounded-[8px] shrink-0"
          data-name="Container"
        >
          <div
            aria-hidden="true"
            className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]"
          />
          <div className="content-stretch flex flex-col gap-[8px] items-start pb-px pt-[17px] px-[17px] relative size-full">
            <div
              className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full"
              data-name="Container"
            >
              <div
                className="relative shrink-0 size-[16px]"
                data-name="Icon"
              >
                <svg
                  className="block size-full"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 16 16"
                >
                  <g clipPath="url(#clip0_40_1270)" id="Icon">
                    <path
                      d={svgPaths.p39ee6532}
                      id="Vector"
                      stroke="var(--stroke-0, #4B6333)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.33333"
                    />
                    <path
                      d="M8 4V8L10.6667 9.33333"
                      id="Vector_2"
                      stroke="var(--stroke-0, #4B6333)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.33333"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_40_1270">
                      <rect
                        fill="white"
                        height="16"
                        width="16"
                      />
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <div
                className="h-[16px] relative shrink-0"
                data-name="Text"
              >
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#697065] text-[12px]">
                    Timeline
                  </p>
                </div>
              </div>
            </div>
            <div
              className="relative shrink-0 w-full min-h-[40px]"
              data-name="Paragraph"
            >
              <p className="font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[20px] not-italic text-[#4b6333] text-[14px] tracking-[-0.1504px] whitespace-pre-wrap">
                {timeline}
              </p>
            </div>
          </div>
        </div>

        {/* Team Card */}
        <div
          className="bg-[#f7f7f0] relative rounded-[8px] shrink-0"
          data-name="Container"
        >
          <div
            aria-hidden="true"
            className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]"
          />
          <div className="content-stretch flex flex-col gap-[8px] items-start p-4 relative size-full">
            <div
              className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full"
              data-name="Container"
            >
              <div
                className="relative shrink-0 size-[16px]"
                data-name="Icon"
              >
                <svg
                  className="block size-full"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 16 16"
                >
                  <g id="Icon">
                    <path
                      d={svgPaths.p32887f80}
                      id="Vector"
                      stroke="var(--stroke-0, #4B6333)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.33333"
                    />
                    <path
                      d={svgPaths.p3694d280}
                      id="Vector_2"
                      stroke="var(--stroke-0, #4B6333)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.33333"
                    />
                    <path
                      d={svgPaths.p188b8380}
                      id="Vector_3"
                      stroke="var(--stroke-0, #4B6333)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.33333"
                    />
                    <path
                      d={svgPaths.p11a5dbc0}
                      id="Vector_4"
                      stroke="var(--stroke-0, #4B6333)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.33333"
                    />
                  </g>
                </svg>
              </div>
              <div
                className="h-[16px] relative shrink-0"
                data-name="Text"
              >
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#697065] text-[12px]">
                    Team
                  </p>
                </div>
              </div>
            </div>
            <div
              className="relative shrink-0 w-full min-h-[40px]"
              data-name="Paragraph"
            >
              <p className="font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[20px] not-italic text-[#4b6333] text-[14px] tracking-[-0.1504px] whitespace-pre-wrap">
                {team}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}