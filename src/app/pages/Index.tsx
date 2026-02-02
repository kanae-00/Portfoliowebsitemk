import React from "react";
import {
  Sparkles,
  User,
  FolderKanban,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { ProjectCard } from "@/app/components/ProjectCard";
import { FilterChip } from "@/app/components/FilterChip";
import { projects } from "@/app/data/projects.tsx";
import { aboutSections } from "@/app/data/about-sections";
import svgPaths from "@/imports/svg-y56a1av4mu";
import imgContainer from "figma:asset/684c91b5e593bccab89079b79d83bf9ea75098d0.png";
import Container from "@/imports/Container";

export default function IndexPage() {
  const [selectedTags, setSelectedTags] = React.useState<
    string[]
  >([]);
  const [activeStep, setActiveStep] = React.useState(0);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const anchorsRef = React.useRef<HTMLDivElement[]>([]);
  const fixedAreaRef = React.useRef<HTMLDivElement>(null);
  const projectsRef = React.useRef<HTMLDivElement>(null);
  const descriptionRef = React.useRef<HTMLDivElement>(null);

  // Scroll detection logic
  React.useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    let rafId: number;

    const handleScroll = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }

      rafId = requestAnimationFrame(() => {
        const containerRect =
          scrollContainer.getBoundingClientRect();
        const containerCenter =
          containerRect.top + containerRect.height / 2;

        let closestIndex = 0;
        let minDistance = Infinity;

        anchorsRef.current.forEach((anchor, index) => {
          if (anchor) {
            const anchorRect = anchor.getBoundingClientRect();
            const anchorCenter =
              anchorRect.top + anchorRect.height / 2;
            const distance = Math.abs(
              anchorCenter - containerCenter,
            );

            if (distance < minDistance) {
              minDistance = distance;
              closestIndex = index;
            }
          }
        });

        if (closestIndex !== activeStep) {
          setActiveStep(closestIndex);
        }
      });
    };

    scrollContainer.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    // Initial check
    handleScroll();

    return () => {
      scrollContainer.removeEventListener(
        "scroll",
        handleScroll,
      );
      window.removeEventListener("resize", handleScroll);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [activeStep]);

  // Wheel event handling for fixed area
  React.useEffect(() => {
    const fixedArea = fixedAreaRef.current;
    const sc = scrollContainerRef.current;
    if (!fixedArea || !sc) return;

    let wheelAcc = 0;
    let wheelRaf: number | null = null;

    const SPEED = 0.1; // ← 小さいほど遅い（0.06〜0.18くらいで調整）
    const MAX_PER_FRAME = 20; // ← 1フレームあたりの最大移動px（暴れ防止）

    const EPS = 2; // 端判定の誤差吸収

    const onWheel = (e: WheelEvent) => {
      const atTop = sc.scrollTop <= EPS;
      const atBottom =
        sc.scrollTop + sc.clientHeight >= sc.scrollHeight - EPS;

      // ▼ About内が最上部で上にスクロール → ページへ渡す（＝前セクションへ戻れる）
      if (atTop && e.deltaY < 0) {
        wheelAcc = 0;
        return; // preventDefaultしない
      }

      // ▼ About内が最下部で下にスクロール → ページへ渡す（＝次セクションへ進める）
      if (atBottom && e.deltaY > 0) {
        wheelAcc = 0;

        // (任意) “確実に次へ” をしたいならこれを有効化
        // projectsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

        return; // preventDefaultしない
      }

      // ここから先は About内スクロールとして扱う
      e.preventDefault();

      wheelAcc += e.deltaY * SPEED;
      if (wheelRaf != null) return;

      const tick = () => {
        wheelRaf = null;

        const dy = Math.max(
          -MAX_PER_FRAME,
          Math.min(MAX_PER_FRAME, wheelAcc),
        );

        if (Math.abs(dy) < 0.5) {
          wheelAcc = 0;
          return;
        }

        sc.scrollBy({ top: dy, left: 0, behavior: "auto" });

        wheelAcc -= dy;
        wheelAcc *= 0.85;

        wheelRaf = requestAnimationFrame(tick);
      };

      wheelRaf = requestAnimationFrame(tick);
    };

    fixedArea.addEventListener("wheel", onWheel, {
      passive: false,
    });
    return () =>
      fixedArea.removeEventListener("wheel", onWheel);
  }, []);

  // Extract all unique tags from projects
  const allTags = React.useMemo(() => {
    const tags = new Set<string>();
    projects.forEach((project) => {
      tags.add(project.category);
      tags.add(project.role);
    });
    return Array.from(tags).sort();
  }, []);

  // Filter projects based on selected tags
  const filteredProjects = React.useMemo(() => {
    if (selectedTags.length === 0) {
      return projects;
    }
    return projects.filter(
      (project) =>
        selectedTags.includes(project.category) ||
        selectedTags.includes(project.role),
    );
  }, [selectedTags]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag)
        ? prev.filter((t) => t !== tag)
        : [...prev, tag],
    );
  };

  const clearFilters = () => {
    setSelectedTags([]);
  };

  const scrollToStep = (index: number) => {
    const anchor = anchorsRef.current[index];
    if (anchor) {
      anchor.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const goUp = () => {
    if (activeStep <= 0) return;
    scrollToStep(activeStep - 1);
  };

  const goDown = () => {
    // 最終ステップなら次セクションへ
    if (activeStep >= aboutSections.length - 1) {
      projectsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }
    scrollToStep(activeStep + 1);
  };

  return (
    <div className="min-h-screen bg-[rgb(247,247,240)]">
      {/* Hero Section */}
      <section className="bg-white ">
        <div className="max-w-full mx-auto px-20 py-16">
          <div className="flex items-start gap-6">
            {/* Profile Image Container */}
            <div className="relative shrink-0 w-[168px] h-[168px] rounded-xl overflow-hidden">
              <img
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
                src={imgContainer}
              />
            </div>

            {/* Heading */}
            <div className="flex flex-col gap-2 pt-2">
              <h1 className="font-['Playfair_Display',serif] text-[60px] leading-none text-[var(--primary-500)]">
                Portfolio
              </h1>
              <div className="flex flex-col font-['Noto_Sans_JP',sans-serif] leading-[1.75]">
                <p className="text-[var(--mono-black)] text-[16px] tracking-[0.64px]">
                  叶 真衣　｜　かなえ まい
                </p>
                <p className="text-[var(--primary-500)] text-[14px] tracking-[0.56px]">
                  Design Engineer
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-full px-20 py-16">
        <div className="bg-[#f7f7f0] content-stretch flex flex-col gap-[32px] items-center overflow-clip pb-[80px] pt-[40px] rounded-[8px] relative">
          {/* About Heading */}
          <div className="flex flex-col font-['Playfair_Display',serif] font-normal justify-center leading-[0] text-[#4b6333] text-[60px]">
            <p className="leading-[normal] text-[60px]">
              About
            </p>
          </div>

          {/* Fixed Content Display */}
          <div
            ref={fixedAreaRef}
            className="flex w-full gap-[24px] items-start relative z-10"
          >
            {/* Scroll Number - Fixed */}
            <div className="h-[55px] shrink-0 w-[76px] transition-opacity duration-200">
              <div className="flex flex-col font-['Playfair_Display',serif] font-normal justify-center leading-[0] text-[#4b6333] text-[60px]">
                <p className="text-6xl h-fit">
                  {aboutSections[activeStep].number}
                </p>
              </div>
            </div>

            {/* Description - Fixed */}
            <div className="content-stretch flex flex-col gap-[24px] items-start py-[16px] shrink-0 w-[408.5px] transition-opacity duration-200">
              {/* Title Container */}
              <div className="relative shrink-0 w-full">
                <div
                  aria-hidden="true"
                  className="absolute border-[#4b6333] border-l-4 border-solid inset-0 pointer-events-none"
                />
                <div className="flex flex-col justify-center size-full">
                  <div className="content-stretch flex flex-col items-start justify-center pl-[20px] py-[4px] relative w-full">
                    <p
                      className="font-['Noto_Sans_JP',sans-serif] font-normal leading-[1.75] text-[#0e1829] text-[16px] tracking-[0.64px]"
                      style={{ fontFeatureSettings: "'pwid'" }}
                    >
                      {aboutSections[activeStep].title}
                    </p>
                  </div>
                </div>
              </div>

              {/* Description Text */}
              <div
                ref={descriptionRef}
                className="about-description-scroll font-['Inter','Noto_Sans_JP',sans-serif] font-normal leading-[27.2px] not-italic text-[#4e534b] text-[16px] tracking-[-0.3125px] w-full min-h-[400px] max-h-[400px] overflow-y-auto"
                onScroll={(e) => {
                  const target = e.currentTarget;
                  const isAtBottom =
                    Math.abs(
                      target.scrollHeight -
                        target.scrollTop -
                        target.clientHeight,
                    ) < 5;

                  if (
                    isAtBottom &&
                    activeStep < aboutSections.length - 1
                  ) {
                    // Wait a bit before moving to next section
                    setTimeout(() => {
                      scrollToStep(activeStep + 1);
                    }, 300);
                  }
                }}
              >
                {aboutSections[activeStep].content.map(
                  (line, lineIndex) => (
                    <p key={lineIndex} className="mb-0">
                      {line || "\u00A0"}
                    </p>
                  ),
                )}
              </div>
            </div>

            {/* Image + Indicator (side by side) */}
            <div className="relative flex items-center gap-4 self-stretch flex-1">
              {/* Image - Fixed */}
              <div className="flex items-center justify-center rounded-[8px] min-h-[400px] w-full transition-opacity duration-200">
                {aboutSections[activeStep].img
                  ? React.createElement(
                      aboutSections[activeStep].img!,
                    )
                  : null}
              </div>

              {/* Progress Indicator - Next to image */}
              <div className="flex flex-col items-center gap-3 self-stretch justify-center">
                <div className="flex flex-col items-center gap-3 w-16">
                  {/* Up Arrow (top) */}
                  <button
                    type="button"
                    onClick={goUp}
                    disabled={activeStep === 0}
                    className="h-8 w-8 rounded-full border border-[#bec6b9] bg-[#f7f7f0] flex items-center justify-center disabled:opacity-40"
                    aria-label="上へ"
                  >
                    <ChevronUp className="h-4 w-4 text-[#4b6333]" />
                  </button>

                  {/* Progress Text */}
                  <div className="font-['Playfair_Display',serif] text-sm text-[#4b6333] transition-opacity duration-200">
                    {String(activeStep + 1).padStart(2, "0")} /{" "}
                    {String(aboutSections.length).padStart(
                      2,
                      "0",
                    )}
                  </div>

                  {/* Vertical Progress Track with Dots */}
                  <div className="relative flex flex-col items-center gap-3">
                    <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[2px] h-full bg-[#bec6b9] opacity-30" />
                    <div
                      className="absolute left-1/2 -translate-x-1/2 top-0 w-[2px] bg-[#4b6333] transition-all duration-300 ease-out"
                      style={{
                        height: `${(activeStep / (aboutSections.length - 1)) * 100}%`,
                      }}
                    />

                    {aboutSections.map((_, index) => (
                      <button
                        key={index}
                        className="relative z-10 w-3 h-3 rounded-full transition-all duration-200 cursor-pointer border-2"
                        style={{
                          backgroundColor:
                            index === activeStep
                              ? "#4b6333"
                              : index < activeStep
                                ? "#697065"
                                : "transparent",
                          borderColor:
                            index === activeStep
                              ? "#4b6333"
                              : index < activeStep
                                ? "#697065"
                                : "#bec6b9",
                          opacity:
                            index === activeStep
                              ? 1
                              : index < activeStep
                                ? 0.6
                                : 0.4,
                          transform:
                            index === activeStep
                              ? "scale(1.2)"
                              : "scale(1)",
                        }}
                        onClick={() => scrollToStep(index)}
                        aria-label={`ステップ ${index + 1}`}
                      />
                    ))}
                  </div>

                  {/* Down Arrow (bottom) */}
                  <button
                    type="button"
                    onClick={goDown}
                    className="h-8 w-8 rounded-full border border-[#bec6b9] bg-[#f7f7f0] flex items-center justify-center"
                    aria-label="下へ"
                  >
                    <ChevronDown className="h-4 w-4 text-[#4b6333]" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Invisible Scroll Container with Anchors */}
          <div
            ref={scrollContainerRef}
            className="invisible-scroll absolute inset-0 overflow-y-auto pointer-events-none z-0"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              scrollSnapType: "y proximity",
            }}
          >
            {/* Top spacing to align first anchor with content */}
            <div style={{ height: "200px" }} />

            {/* Scroll Anchors */}
            {aboutSections.map((_, index) => (
              <div
                key={index}
                ref={(el) => {
                  if (el) anchorsRef.current[index] = el;
                }}
                data-step={index}
                className="min-h-[100vh]"
                style={{ scrollSnapAlign: "center" }}
              />
            ))}

            {/* Bottom spacing */}
            <div style={{ height: "200px" }} />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        ref={projectsRef}
        className="max-w-full px-20 py-20 bg-white"
      >
        {/* Projects Heading */}
        <div className="flex flex-col font-['Playfair_Display',serif] font-normal justify-center leading-[0] text-[#4b6333] text-[60px] mb-8">
          <p className="leading-[normal] text-[60px]">
            Projects
          </p>
        </div>

        {/* Filter UI */}
        <div className="bg-white border border-[#bec6b9] rounded-[8px] p-[21px] mb-8">
          {/* Header row */}
          <div className="flex items-center gap-3 pb-[12px] mb-4 border-b border-[#bec6b9]">
            <span className="font-['Inter:Medium',sans-serif] font-medium text-[14px] leading-[20px] tracking-[-0.1504px] text-[#0e1829]">
              Filter
            </span>
            <span className="font-['Inter:Regular',sans-serif] font-normal text-[14px] leading-[20px] tracking-[-0.1504px] text-[#4b6333]">
              {filteredProjects.length}{" "}
              {filteredProjects.length === 1
                ? "project"
                : "projects"}
            </span>
          </div>

          {/* Chip group */}
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <FilterChip
                key={tag}
                label={tag}
                isSelected={selectedTags.includes(tag)}
                onClick={() => toggleTag(tag)}
              />
            ))}
          </div>
        </div>

        {/* Project cards - 3 column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="bg-[var(--gray-50)] border border-[var(--gray-200)] rounded-lg p-12 text-center">
            <p className="text-[var(--gray-600)]">
              選択した条件に一致するプロジェクトがあありません
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 text-sm text-[var(--primary-500)] hover:underline"
            >
              フィルターをクリア
            </button>
          </div>
        )}
      </section>
    </div>
  );
}