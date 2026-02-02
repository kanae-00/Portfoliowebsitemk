import React from "react";
import { Link } from "react-router";
import svgPaths from "@/imports/svg-rdiy47pm14";
import imgRenovationMansion from "figma:asset/535b8e1ce3e20c1d2795495adc9fbfe8358bf3f2.png";

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  role: string;
  category: string;
  period: {
    start: string;
    end: string;
  };
  thumbnail?: string | React.ReactNode;
}

export function ProjectCard({
  id,
  title,
  description,
  role,
  category,
  period,
  thumbnail,
}: ProjectCardProps) {
  return (
    <Link to={`/project/${id}`} className="block">
      <div className="relative rounded-[16px] h-full">
        <div className="content-stretch flex flex-col items-start min-h-[inherit] overflow-clip relative rounded-[inherit] h-full">
          {/* Thumbnail */}
          <div className="bg-[#697065] content-stretch flex flex-col items-center justify-center min-h-[240px] aspect-video relative rounded-tl-[8px] rounded-tr-[8px] w-full overflow-hidden">
            {thumbnail ? (
              typeof thumbnail === "string" ? (
                <img
                  src={thumbnail}
                  alt={title}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full relative isolate">
                  {/* Container for React Component thumbnail */}
                  {thumbnail}
                </div>
              )
            ) : (
              <p className="font-sans font-normal leading-[normal] relative shrink-0 text-[#fefffc] text-[20px]">
                IMAGE
              </p>
            )}
          </div>

          {/* Content */}
          <div className="relative shrink-0 w-full">
            <div className="content-stretch flex items-start pb-[24px] pt-[16px] px-[16px] relative w-full">
              <div className="flex-[1_0_0] min-h-px min-w-px relative">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative w-full">
                  {/* Title */}
                  <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                    <p
                      className="flex-[1_0_0] font-sans font-medium leading-[1.75] min-h-px min-w-px relative text-[#0e1829] text-[20px] tracking-[0.8px]"
                      style={{ fontFeatureSettings: "'pwid'" }}
                    >
                      {title}
                    </p>
                  </div>

                  {/* Description */}
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full">
                    <p
                      className="font-sans truncate font-normal leading-[1.75] relative text-[#4e534b] text-[14px] tracking-[0.56px]"
                      style={{ fontFeatureSettings: "'pwid'" }}
                    >
                      {description}
                    </p>
                  </div>

                  {/* Period */}
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]">
                      <div className="relative shrink-0 size-[16px]">
                        <svg
                          className="block size-full"
                          fill="none"
                          preserveAspectRatio="none"
                          viewBox="0 0 16 16"
                        >
                          <g>
                            <path
                              d="M5.33333 1.33333V4"
                              stroke="#697065"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M10.6667 1.33333V4"
                              stroke="#697065"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d={svgPaths.p3ee34580}
                              stroke="#697065"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M2 6.66666H14"
                              stroke="#697065"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d={svgPaths.p125f6e00}
                              stroke="#697065"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                    <p className="font-sans font-normal leading-[normal] relative shrink-0 text-[#4e534b] text-[14px]">
                      {period.start}
                    </p>
                    <p className="font-sans font-normal leading-[normal] relative shrink-0 text-[#4e534b] text-[14px]">
                      -
                    </p>
                    <p className="font-sans font-normal leading-[normal] relative shrink-0 text-[#4e534b] text-[14px]">
                      {period.end}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full">
                    <div className="bg-[#f7f7f0] content-stretch flex items-center px-[9px] py-[5px] relative rounded-[6px] shrink-0">
                      <div
                        aria-hidden="true"
                        className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]"
                      />
                      <p className="font-sans font-medium leading-[normal] relative shrink-0 text-[#0e1829] text-[12px]">
                        {category}
                      </p>
                    </div>
                    <div className="bg-white content-stretch flex items-center px-[9px] py-[5px] relative rounded-[6px] shrink-0">
                      <div
                        aria-hidden="true"
                        className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[6px]"
                      />
                      <p className="font-sans font-normal leading-[normal] relative shrink-0 text-[#4b6333] text-[12px]">
                        {role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[16px]"
        />
      </div>
    </Link>
  );
}
