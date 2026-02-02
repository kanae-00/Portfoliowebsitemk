import React from "react";
import { useParams, Link } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Users,
  Target,
  Lightbulb,
  Map,
  Workflow,
  Image as ImageIcon,
  Box,
  CheckCircle,
  X,
} from "lucide-react";
import { SectionNav } from "@/app/components/SectionNav";
import { Badge } from "@/app/components/Badge";
import { OverviewSection } from "@/app/components/OverviewSection";
import { projectDetails } from "@/app/data/projects.tsx";
import svgPaths from "@/imports/svg-lauihx0sru";
import useCaseSvgPaths from "@/imports/svg-0j461l7sc9";
import wireframeSvgPaths from "@/imports/svg-i80biixta3";
import designSystemSvgPaths from "@/imports/svg-wtbigqz8vw";
import buttonsSvgPaths from "@/imports/svg-wb0x7212gy";
import quickItemsSvgPaths from "@/imports/svg-c56g5waw9o";
import imgImage9 from "figma:asset/5345240804ad3db0737b34682f406180faa8a119.png";
import imgResidentButton from "figma:asset/d7deb68db1f42d879e945d1a24e17ceb49325fb9.png";
import imgDetailButton from "figma:asset/bc966ca55497705475dcccaf6c755d66a221317c.png";
import imgNavigationButtons from "figma:asset/3ecfedc9fde39a3e0c5e43892ed7be3b457fef16.png";
import imgImage10 from "figma:asset/c37941d9769591a74bbd860b59dab3c0a90e8cde.png";
import imgImage11 from "figma:asset/814c53306adb006ecba214f5d93abe643b237e01.png";
import CardsContainer from "@/imports/Container-42-1430";
import imgImage47 from "figma:asset/b4c925b464fe5ee73e602ab768a317e944cf9930.png";
import imgImage41 from "figma:asset/9c706feb565d209798abe271c9604a4395a4a1e4.png";
import imgImage12 from "figma:asset/4d7eae4a498cad4d707b115a725b648af21ea02e.png";
import imgFrame6 from "figma:asset/85da31da9f9d8d074e7367e10fca7fd7ba56f18f.png";
import imgImage13 from "figma:asset/f9d4d7a73109d2f902aadbc047bd848449e32fb4.png";
import imgImage14 from "figma:asset/bd4406fee1f059397e913c5db1432e50cf06bdd2.png";
import imgImage15 from "figma:asset/394df6630369b98f99a50463e50210a903c41f38.png";
import imgImage16 from "figma:asset/5b516bb68aefe84bc548eeb9efcfcf4e3be62ffb.png";
import imgSection1 from "figma:asset/82961496dd1640f398488c9a0603844eed070c22.png";
import OutcomeSection from "@/imports/Section-44-1814";
import ScreenStructureDiagram from "@/imports/Frame625538";
import imgUseCase from "figma:asset/7fa2730a3ad7344c918f13bdedf9c6ec25607aba.png";
import imgBusinessFlow from "figma:asset/4278c9f889f42deaec46280467eee5a3ed333adb.png";
import imgImage20 from "figma:asset/a320f0bae09661f6e6f51704e15a318a6269c60b.png";
import imgImage24 from "figma:asset/b8c883e5fb63d527bbc3ae1d5e5570284c36e60c.png";
import imgImage25 from "figma:asset/bdfa55f1b3760d4df0c52dd942e5c380ea967920.png";
import imgImage26 from "figma:asset/400e84aa653a592c0cb857598ef1633976390527.png";
import imgImage27 from "figma:asset/d1708392c80eab19e83da834f620aa6f6427693f.png";
import imgImage28 from "figma:asset/5907bcf47a40c99327bc469e1a4ae6da0ca154bf.png";
import imgImage29 from "figma:asset/456995ec6e831c3c58aa0949c08c397926e1680b.png";
import imgImage31 from "figma:asset/87ef72730eabe772c5a57dfd5f5d059f3566ba93.png";
import imgImage32 from "figma:asset/0f937c80db944399686fda492c1f392d1a6df27c.png";
import imgImage33 from "figma:asset/f5c30fddb6ed7d004be55f11794aad795dde1cd8.png";
import UiComponentsSection from "@/imports/Section-89-1603";
import PublishingScreenStructure from "@/imports/Container-92-1395";
import imgPublishingUseCase from "figma:asset/a1766d8d0291acee0345de0b9084d9576fe50917.png";
import imgPublishWireframe1 from "figma:asset/9150e1cf7176462731272441895258724691a3c4.png";
import imgPublishWireframe2 from "figma:asset/68dcf2f05b4a26c6843d18d1dbb5107c2944d2cc.png";
import imgPublishWireframe3 from "figma:asset/d4d319f59f5e467f6e6d71632cae52437e5efacc.png";
import imgPublishWireframe4 from "figma:asset/6248a56c0d0099f0c7534bc2eb1b8c6ebabb46ac.png";
import imgPublishDesktop from "figma:asset/04d08392c06a5e2a7ee4b4c08f961fb363772561.png";
import imgPublishMobile from "figma:asset/a48b2318a7e42124c5f18589859cdb3adc62293a.png";
import imgPublishUi1 from "figma:asset/97c8c89854f6c12230bd2ff6edac91d0d3fc5e54.png";
import imgPublishUi2 from "figma:asset/49d80b85f3a7ca76483665e4fd46fcf7b251290e.png";
import imgPublishUi3 from "figma:asset/8a1be4014a67ce076d5119db8170123570181961.png";

// Force rebuild for 403 error (v2)
export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const project = id ? projectDetails[id] : null;
  const [selectedImage, setSelectedImage] = React.useState<{
    src: string;
    title: string;
    description: string[];
  } | null>(null);

  // Wireframe annotations
  const wireframeImages = [
    {
      src: imgImage9,
      alt: "TOPページ ワイヤーフレーム 1",
      title: "ヘッダー・ヒーローセクション",
      description: [
        "視覚的な階層を明確にし、ユーザーが最初に目にする情報を整理",
        "ナビゲーション配置とCTAの位置を最適化",
      ],
    },
    {
      src: imgImage10,
      alt: "TOPページ ワイヤーフレーム 2",
      title: "コンテンツセクション",
      description: [
        "情報のグルーピングとカード型レイアウトで視認性を向上",
        "スクロールに応じた情報の段階的な開示",
      ],
    },
    {
      src: imgImage11,
      alt: "TOPページ ワイヤーフレーム 3",
      title: "詳細情報・機能説明",
      description: [
        "機能の説明とビジュアルを組み合わせたレイアウト",
        "ユーザーの理解を深めるための情報設計",
      ],
    },
    {
      src: imgImage12,
      alt: "TOPページ ワイヤーフレーム 4",
      title: "フッター・補足情報",
      description: [
        "補足情報とナビゲーションリンクの整理",
        "ユーザーの次のアクションを促すCTA配置",
      ],
    },
  ];

  // Visual Design images
  // Images for visual design section
  const visualDesignImages = [
    {
      src: imgImage13,
      alt: "TOPページ メイン画像",
      title: "完成したTOPページデザイン",
      description: [
        "サイトのイラストテイストに合わせた動画メインビジュアルと",
        "投資用ワンルームマンション・フルリノベーションマンションホバー時に訴求したい情報に切り替わる機能を実装",
      ],
    },
    {
      src: imgSection1,
      alt: "セクション画像 1",
      title: "コンテンツセクション",
      description: [
        "情報の視覚的な階層構造",
        "カード型レイアウトでコンテンツを整理",
      ],
    },
    {
      src: imgImage15,
      alt: "セクション画像 2",
      title: "物件情報セクション",
      description: [
        "物件詳細の見やすい表示",
        "画像とテキスト情報のバランス配置",
      ],
    },
    {
      src: imgImage16,
      alt: "セクション画像 3",
      title: "オーナー事例セクション",
      description: [
        "実績を示す信頼性の高いデザイン",
        "ユーザーの共感を得るビジュアル表現",
      ],
    },
  ];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-[var(--gray-600)] mb-4">
            プロジェクトが見つかりません
          </p>
          <Link
            to="/"
            className="text-[var(--primary-500)] hover:underline"
          >
            ホームに戻る
          </Link>
        </div>
      </div>
    );
  }

  const sections = [
    { id: "overview", title: "Overview" },
    { id: "background", title: "Background & Issues" },
    { id: "goals", title: "Goals & Requirements" },
    { id: "ux-strategy", title: "UX Strategy" },
    {
      id: "information-architecture",
      title: "Information Architecture",
    },
    { id: "use-cases", title: "Use Cases" },
    { id: "wireframes", title: "Wireframes" },
    { id: "visual-design", title: "Visual Design" },
    { id: "components", title: "UI Components" },
    { id: "outcome", title: "Outcome" },
  ];

  return (
    <div className="min-h-screen bg-[#f7f7f0]">
      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative w-full max-w-6xl">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors z-10"
            >
              <X className="w-8 h-8" />
            </button>
            <div
              className="bg-white rounded-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <div className="bg-[#f7f7f0] p-6 flex items-center justify-center">
                <img
                  src={selectedImage.src}
                  alt="拡大表示"
                  className="max-h-[60vh] object-contain rounded-lg"
                />
              </div>

              {/* Annotation */}
              <div className="bg-white p-6 border-t border-[#bec6b9]">
                <h3 className="text-[20px] font-medium text-[#0e1829] leading-[28px] tracking-[-0.4395px] mb-3">
                  {selectedImage.title}
                </h3>
                <div className="space-y-2">
                  {selectedImage.description.map(
                    (desc, index) => (
                      <p
                        key={index}
                        className="text-[16px] font-normal text-[#4b6333] leading-[26px] tracking-[-0.3125px]"
                      >
                        {desc}
                      </p>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-[var(--mono-white)] border-b border-[var(--gray-200)] sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-[var(--gray-600)] hover:text-[var(--primary-500)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">
              Back to Home
            </span>
          </Link>
          <h1 className="text-lg font-medium text-[var(--mono-black)]">
            {project.title}
          </h1>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Main Content */}
          <main className="flex-1 space-y-8">
            {/* Overview Section */}
            <section id="overview" className="scroll-mt-20">
              <OverviewSection
                summary={project.overview.summary}
                role={project.overview.role}
                timeline={project.overview.timeline}
                team={project.overview.team}
              />
            </section>

            {/* Background Section */}
            <section id="background" className="scroll-mt-20">
              <div className="bg-[var(--mono-white)] border border-[var(--gray-200)] rounded-lg p-8">
                <h2 className="text-2xl font-medium text-[var(--mono-black)] mb-6 pb-4 border-b border-[var(--primary-200)]">
                  Background & Issues
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium text-[var(--mono-black)] mb-3">
                      ビジネス背景
                    </h3>
                    <p className="text-[var(--gray-600)] leading-relaxed">
                      {project.background.context}
                    </p>
                  </div>

                  <div className="bg-[#f7f7f0] rounded-br-[8px] rounded-tr-[8px] p-6 border-l-4 border-[#a1aa9c]">
                    <h3 className="text-lg font-medium text-[#0e1829] mb-3">
                      ユーザー（総務・経理 / 社員 ）の課題
                    </h3>
                    <ul className="space-y-[8px]">
                      {project.background.userProblems.map(
                        (problem, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-[20px] text-[#0e1829] leading-[24px]"
                          >
                            <span className="w-[8px] h-[8px] bg-[#94b177] rounded-full mt-[8px] flex-shrink-0"></span>
                            <span>{problem}</span>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-[18px] font-medium text-[#0e1829] mb-[12px] leading-[28px] tracking-[-0.4395px]">
                      勤怠・経費管理の対策
                    </h3>
                    <div className="grid md:grid-cols-2 gap-[12px]">
                      {project.background.existingIssues.map(
                        (issue, index) => (
                          <div
                            key={index}
                            className="bg-[#f7f7f0] border border-[#bec6b9] rounded-[8px] p-4"
                          >
                            <p className="text-[14px] text-[#4b6333] leading-[20px] tracking-[-0.1504px] h-fit">
                              {issue}
                            </p>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Goals Section */}
            <section id="goals" className="scroll-mt-20">
              <div className="bg-[var(--mono-white)] border border-[var(--gray-200)] rounded-lg p-8">
                <h2 className="text-2xl font-medium text-[var(--mono-black)] mb-6 pb-4 border-b border-[var(--primary-200)]">
                  Goals & Requirements
                </h2>

                <div className="space-y-6">
                  <div className="flex flex-col gap-[12px]">
                    <h3 className="text-[18px] font-medium text-[#0e1829] leading-[28px] tracking-[-0.4395px]">
                      プロジェクトゴール
                    </h3>
                    <ul className="flex flex-col gap-[8px]">
                      {project.goals.projectGoals.map(
                        (goal, index) => (
                          <li
                            key={index}
                            className="flex items-start h-[24px]"
                          >
                            <div className="relative size-[20px] top-[2px] flex-shrink-0">
                              <svg
                                className="block size-full"
                                fill="none"
                                preserveAspectRatio="none"
                                viewBox="0 0 20 20"
                              >
                                <g clipPath="url(#clip0_40_1266)">
                                  <path
                                    d={svgPaths.p15eed500}
                                    stroke="#94B177"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.66667"
                                  />
                                  <path
                                    d={svgPaths.p3fe63d80}
                                    stroke="#94B177"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.66667"
                                  />
                                </g>
                                <defs>
                                  <clipPath id="clip0_40_1266">
                                    <rect
                                      fill="white"
                                      height="20"
                                      width="20"
                                    />
                                  </clipPath>
                                </defs>
                              </svg>
                            </div>
                            <span className="ml-[12px] text-[16px] font-normal text-[#0e1829] leading-[24px] tracking-[-0.3125px]">
                              {goal}
                            </span>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>

                  <div className="grid md:grid-cols-2 gap-[16px]">
                    <div className="bg-[#f7f7f0] flex flex-col gap-[8px] items-start p-[20px] rounded-[8px] border border-[#bec6b9]">
                      <div className="bg-[#f7f7f0] flex items-center px-[9px] py-[3px] rounded-[6px] border border-[#c3d8ae]">
                        <p className="text-[12px] font-medium leading-[16px] text-[#4b6333]">
                          User Requirements
                        </p>
                      </div>
                      <ul className="flex flex-col gap-[8px] w-full">
                        {project.goals.userRequirements.map(
                          (req, index) => (
                            <li
                              key={index}
                              className="flex items-start gap-[8px]"
                            >
                              <span className="text-[14px] text-[#6d8a50] leading-[20px] tracking-[-0.1504px]">
                                •
                              </span>
                              <span className="text-[14px] text-[#0e1829] leading-[20px] tracking-[-0.1504px] flex-1">
                                {req}
                              </span>
                            </li>
                          ),
                        )}
                      </ul>
                    </div>

                    <div className="bg-[#f7f7f0] flex flex-col gap-[8px] items-start px-[20px] py-[24px] rounded-[8px] border border-[#bec6b9]">
                      <div className="bg-[#c3d8ae] flex items-center px-[9px] py-[3px] rounded-[6px] border border-[#6d8a50]">
                        <p className="text-[12px] font-medium leading-[16px] text-[#4b6333]">
                          Business Requirements
                        </p>
                      </div>
                      <ul className="flex flex-col gap-[8px] w-full">
                        {project.goals.businessRequirements.map(
                          (req, index) => (
                            <li
                              key={index}
                              className="flex items-start gap-[8px]"
                            >
                              <span className="text-[14px] text-[#0e1829] leading-[20px] tracking-[-0.1504px]">
                                •
                              </span>
                              <span className="text-[14px] text-[#0e1829] leading-[20px] tracking-[-0.1504px] flex-1">
                                {req}
                              </span>
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  </div>

                  <div className="bg-[#f7f7f0] flex flex-col gap-[12px] items-start p-[21px] rounded-[8px] border border-[#bec6b9]">
                    <h4 className="text-[14px] font-medium text-[#0e1829] leading-[20px] tracking-[-0.1504px]">
                      制約条件
                    </h4>
                    <div className="flex flex-wrap gap-[8px]">
                      {project.goals.constraints.map(
                        (constraint, index) => (
                          <div
                            key={index}
                            className="bg-white flex items-center px-[9px] py-[3px] rounded-[6px] border border-[#a1aa9c]"
                          >
                            <p className="text-[12px] font-medium leading-[16px] text-[#4b6333]">
                              {constraint}
                            </p>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* UX Strategy Section */}
            <section id="ux-strategy" className="scroll-mt-20">
              <div className="bg-[var(--mono-white)] border border-[var(--gray-200)] rounded-lg p-8">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--primary-200)]">
                  <div className="w-10 h-10 bg-[var(--primary-100)] rounded-lg flex items-center justify-center border border-[var(--primary-200)]">
                    <Lightbulb className="w-5 h-5 text-[var(--primary-600)]" />
                  </div>
                  <h2 className="text-2xl font-medium text-[var(--mono-black)]">
                    UX Strategy
                  </h2>
                </div>

                <div className="space-y-6">
                  <div className="flex flex-col gap-[24px]">
                    {/* UX Principles */}
                    <div className="flex flex-col gap-[12px]">
                      <h3 className="text-[18px] font-medium text-[#0e1829] leading-[28px] tracking-[-0.4395px]">
                        UX Principles
                      </h3>
                      <div className="flex flex-col gap-[12px]">
                        {project.uxStrategy.principles.map(
                          (principle, index) => (
                            <div
                              key={index}
                              className="bg-[#f7f7f0] flex gap-[12px] items-start p-4 rounded-[8px] border border-[#bec6b9]"
                            >
                              <div className="bg-[#4b6333] size-[24px] rounded-full flex items-center justify-center flex-shrink-0">
                                <p className="text-[14px] font-medium leading-[20px] text-white tracking-[-0.1504px]">
                                  {index + 1}
                                </p>
                              </div>
                              <p className="text-[16px] font-normal text-[#4b6333] leading-[27.2px] tracking-[-0.3125px]">
                                {principle}
                              </p>
                            </div>
                          ),
                        )}
                      </div>
                    </div>

                    {/* 業務フロー・ユースケースに沿った体験設計 */}
                    <div className="bg-[#f7f7f0] flex flex-col gap-4 items-start p-6 rounded-br-[8px] rounded-tr-[8px] border-l-4 border-[#a1aa9c]">
                      <h3 className="text-[18px] font-medium text-[#0e1829] leading-[28px] tracking-[-0.4395px]">
                        業務フロー・ユースケースに沿った体験設計
                      </h3>
                      <p className="text-[16px] font-normal text-[#0e1829] leading-[26px] tracking-[-0.3125px]">
                        {project.uxStrategy.prioritization}
                      </p>
                    </div>

                    {/* Design Rationale */}
                    <div className="bg-[#f7f7f0] flex flex-col gap-4 items-start p-6 rounded-[8px] border border-[#bec6b9]">
                      <h3 className="text-[18px] font-medium text-[#0e1829] leading-[28px] tracking-[-0.4395px]">
                        Design Rationale
                      </h3>
                      <p className="text-[16px] font-normal text-[#0e1829] leading-[26px] tracking-[-0.3125px]">
                        {project.uxStrategy.designRationale}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Information Architecture Section */}
            <section
              id="information-architecture"
              className="scroll-mt-20"
            >
              <div className="bg-[var(--mono-white)] border border-[var(--gray-200)] rounded-lg p-8">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--primary-200)]">
                  <div className="w-10 h-10 bg-[var(--primary-100)] rounded-lg flex items-center justify-center border border-[var(--primary-200)]">
                    <Map className="w-5 h-5 text-[var(--primary-600)]" />
                  </div>
                  <h2 className="text-2xl font-medium text-[var(--mono-black)]">
                    Information Architecture
                  </h2>
                </div>

                <div className="space-y-6">
                  <div className="flex flex-col gap-[24px]">
                    {/* 画面構造 */}
                    <div className="bg-[#f7f7f0] rounded-[8px] border border-[#bec6b9]">
                      {project.id === "publish-site-renewal" ? (
                        <PublishingScreenStructure />
                      ) : project.id === "real-estate-site-renewal" ? (
                        <div className="flex flex-col gap-4 items-start p-6">
                          <h3 className="text-[18px] font-medium text-[#0e1829] leading-[28px] tracking-[-0.4395px]">
                            画面構造
                          </h3>
                          <p className="text-[16px] font-normal text-[#0e1829] leading-[26px] tracking-[-0.3125px]">
                            トップページを起点に、利用目的別の導線を明確化。サービス情報・会社情報・採用情報の境界を整理し、各情報カテゴリが混在しない構造とした。
                          </p>
                          <div className="bg-white rounded-[8px] p-6 w-full flex items-center gap-4">
                            <div className="px-4 py-2 bg-[#f7f7f0] border border-[#bec6b9] rounded text-sm text-[#0e1829]">
                              Level 1
                            </div>
                            <ArrowRight className="text-[#9ca3af] w-4 h-4" />
                            <div className="px-4 py-2 bg-[#c3d8ae] border border-[#94b177] rounded text-sm text-[#0e1829]">
                              Level 2
                            </div>
                            <ArrowRight className="text-[#9ca3af] w-4 h-4" />
                            <div className="px-4 py-2 bg-[#f7f7f0] border border-[#bec6b9] rounded text-sm text-[#0e1829]">
                              Level 3
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-4 items-start p-6">
                          <h3 className="text-[18px] font-medium text-[#0e1829] leading-[28px] tracking-[-0.4395px]">
                            画面構造
                          </h3>
                          <ScreenStructureDiagram />
                        </div>
                      )}
                    </div>

                    {/* ユーザーフロー */}
                    <div className="flex flex-col gap-[12px]">
                      <h3 className="text-[18px] font-medium text-[#0e1829] leading-[28px] tracking-[-0.4395px]">
                        ユーザーフロー
                      </h3>
                      <p className="text-[16px] font-normal text-[#0e1829] leading-[26px] tracking-[-0.3125px]">
                        {
                          project.informationArchitecture
                            .flowDescription
                        }
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Use Cases Section */}
            <section id="use-cases" className="scroll-mt-20">
              <div className="bg-white border border-[#bec6b9] rounded-[8px] p-[33px]">
                {/* Title */}
                <div className="flex items-center gap-[12px] h-[57px] pb-px mb-[24px] border-b border-[#4b6333]">
                  <div className="bg-[#abc491] rounded-[8px] size-[40px] flex items-center justify-center flex-shrink-0">
                    <div className="relative size-[20px]">
                      <svg
                        className="block size-full"
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 20 20"
                      >
                        <path
                          d={useCaseSvgPaths.p1f5dba00}
                          stroke="#4B6333"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.66667"
                        />
                        <path
                          d={useCaseSvgPaths.p17f7d000}
                          stroke="#4B6333"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.66667"
                        />
                        <path
                          d={useCaseSvgPaths.p42d6b00}
                          stroke="#4B6333"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.66667"
                        />
                      </svg>
                    </div>
                  </div>
                  <h2 className="text-[24px] font-medium leading-[32px] text-[#0e1829] tracking-[0.0703px]">
                    Use Cases
                  </h2>
                </div>

                {/* Scenarios */}
                <div className="flex flex-col gap-[24px]">
                  {project.useCases.scenarios.map(
                    (scenario, index) => (
                      <div
                        key={index}
                        className="bg-[#f7f7f0] border border-[#bec6b9] rounded-[8px] p-4"
                      >
                        <div className="flex flex-col gap-4">
                          <h3 className="text-[18px] font-medium leading-[28px] text-[#0e1829] tracking-[-0.4395px]">
                            {scenario.title}
                          </h3>
                          <div className="flex flex-col gap-[12px]">
                            {scenario.steps.map(
                              (step, stepIndex) => (
                                <div
                                  key={stepIndex}
                                  className="flex gap-[16px] items-start"
                                >
                                  <div className="bg-[#4b6333] rounded-full size-[32px] flex items-center justify-center flex-shrink-0">
                                    <p className="text-[14px] font-medium leading-[20px] text-white tracking-[-0.1504px]">
                                      {stepIndex + 1}
                                    </p>
                                  </div>
                                  <p className="text-[16px] font-normal leading-[27.2px] text-[#0e1829] tracking-[-0.3125px] pt-[4px]">
                                    {step}
                                  </p>
                                </div>
                              ),
                            )}
                          </div>
                        </div>
                      </div>
                    ),
                  )}
                </div>

                {/* Diagrams */}
                <div className="flex flex-col md:flex-row gap-[24px] mt-[24px] overflow-x-auto pb-4">
                  {/* Use Case Diagram */}
                  {project.id !==
                    "real-estate-site-renewal" && (
                    <div
                      className="relative shrink-0 cursor-pointer group"
                      onClick={() =>
                        setSelectedImage({
                          src:
                            project.id ===
                            "publish-site-renewal"
                              ? imgPublishingUseCase
                              : imgUseCase,
                          title: "ユースケース図",
                          description: [
                            project.id ===
                            "publish-site-renewal"
                              ? "登録サイトと管理サイトにおける閲覧者・編集者・管理者の機能と権限を定義"
                              : "ユーザー（社員・総務・経理）ごとの機能とシステムの振る舞いを定義",
                          ],
                        })
                      }
                    >
                      <div className="bg-white h-[150px] w-full md:w-[318px] relative rounded-[8px] border border-[#bec6b9] overflow-hidden">
                        <img
                          src={
                            project.id ===
                            "publish-site-renewal"
                              ? imgPublishingUseCase
                              : imgUseCase
                          }
                          alt="ユースケース図"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                          <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                            拡大表示
                          </p>
                        </div>
                      </div>
                      <p className="mt-2 text-sm text-[#0e1829] font-medium">
                        ユースケース図
                      </p>
                    </div>
                  )}

                  {/* Business Flow Diagram */}
                  {project.id ===
                    "attendance-expense-system" && (
                    <div
                      className="relative shrink-0 cursor-pointer group"
                      onClick={() =>
                        setSelectedImage({
                          src: imgBusinessFlow,
                          title: "業務フロー図",
                          description: [
                            "勤怠・経費精算における申請から承認、精算までの業務プロセスを可視化",
                          ],
                        })
                      }
                    >
                      <div className="bg-white h-[150px] w-full md:w-[318px] relative rounded-[8px] border border-[#bec6b9] overflow-hidden">
                        <img
                          src={imgBusinessFlow}
                          alt="業務フロー図"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                          <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                            拡大表示
                          </p>
                        </div>
                      </div>
                      <p className="mt-2 text-sm text-[#0e1829] font-medium">
                        業務フロー図
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Wireframes Section */}
            <section id="wireframes" className="scroll-mt-20">
              <div className="bg-white border border-[#bec6b9] rounded-[8px] p-[33px]">
                {/* Title */}
                <div className="flex items-center gap-[12px] h-[57px] pb-px mb-[24px] border-b border-[#4b6333]">
                  <div className="bg-[#abc491] rounded-[8px] size-[40px] flex items-center justify-center flex-shrink-0">
                    <div className="relative size-[20px]">
                      <svg
                        className="block size-full"
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 20 20"
                      >
                        <path
                          d={wireframeSvgPaths.p1cec7ff0}
                          stroke="#4B6333"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.66667"
                        />
                        <path
                          d={wireframeSvgPaths.p38772900}
                          stroke="#4B6333"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.66667"
                        />
                        <path
                          d={wireframeSvgPaths.p28a57900}
                          stroke="#4B6333"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.66667"
                        />
                      </svg>
                    </div>
                  </div>
                  <h2 className="text-[24px] font-medium leading-[32px] text-[#0e1829] tracking-[0.0703px]">
                    Wireframes
                  </h2>
                </div>

                {/* Heading */}
                <h3 className="text-[18px] font-medium leading-[28px] text-[#0e1829] tracking-[-0.4395px] mb-[24px]">
                  {project.id === "real-estate-site-renewal"
                    ? "トップページ"
                    : "主要ページ"}
                </h3>

                {/* Container with images */}
                <div className="bg-[#f7f7f0] border border-[#bec6b9] rounded-[8px] p-[32px]">
                  <div className="flex flex-wrap gap-[24px]">
                    {project.id === "publish-site-renewal" ? (
                      <>
                        <button
                          onClick={() =>
                            setSelectedImage({
                              src: imgPublishWireframe1,
                              title: "トップページ案 A",
                              description: [
                                "検索重視のレイアウト案",
                                "ファーストビューで検索窓を強調",
                              ],
                            })
                          }
                          className="bg-white h-[150px] relative rounded-[8px] w-full md:w-[318px] shrink-0 cursor-pointer overflow-hidden border border-[#bec6b9] group"
                        >
                          <div className="overflow-clip relative rounded-[inherit] size-full">
                            <div className="absolute h-[738px] left-0 top-0 w-[318px]">
                              <img
                                alt="トップページ案 A"
                                className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                                src={imgPublishWireframe1}
                              />
                            </div>
                          </div>
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                              拡大表示
                            </p>
                          </div>
                        </button>
                        <button
                          onClick={() =>
                            setSelectedImage({
                              src: imgPublishWireframe2,
                              title: "トップページ案 B",
                              description: [
                                "特集・企画重視のレイアウト案",
                                "季節の特集など���上部に配置",
                              ],
                            })
                          }
                          className="bg-white h-[150px] relative rounded-[8px] w-full md:w-[318px] shrink-0 cursor-pointer overflow-hidden border border-[#bec6b9] group"
                        >
                          <div className="overflow-clip relative rounded-[inherit] size-full">
                            <div className="absolute h-[652px] left-0 top-0 w-[318px]">
                              <img
                                alt="トップページ案 B"
                                className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                                src={imgPublishWireframe2}
                              />
                            </div>
                          </div>
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                              拡大表示
                            </p>
                          </div>
                        </button>
                        <button
                          onClick={() =>
                            setSelectedImage({
                              src: imgPublishWireframe3,
                              title: "トップページ案 C",
                              description: [
                                "新刊・ランキング重視のレイアウト案",
                                "トレンド情報を優先的に表示",
                              ],
                            })
                          }
                          className="bg-white h-[150px] relative rounded-[8px] w-full md:w-[318px] shrink-0 cursor-pointer overflow-hidden border border-[#bec6b9] group"
                        >
                          <div className="overflow-clip relative rounded-[inherit] size-full">
                            <div className="absolute h-[429px] left-0 top-0 w-[318px]">
                              <img
                                alt="トップページ案 C"
                                className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                                src={imgPublishWireframe3}
                              />
                            </div>
                          </div>
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                              拡大表示
                            </p>
                          </div>
                        </button>
                        <button
                          onClick={() =>
                            setSelectedImage({
                              src: imgPublishWireframe4,
                              title: "検索結果・一覧",
                              description: [
                                "詳細な絞り込み機能",
                                "書影を大きく見せるリスト表示",
                              ],
                            })
                          }
                          className="bg-white h-[150px] relative rounded-[8px] w-full md:w-[318px] shrink-0 cursor-pointer overflow-hidden border border-[#bec6b9] group"
                        >
                          <div className="overflow-clip relative rounded-[inherit] size-full">
                            <div className="absolute h-[408px] left-0 top-0 w-[318px]">
                              <img
                                alt="検索結果・一覧"
                                className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                                src={imgPublishWireframe4}
                              />
                            </div>
                          </div>
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                              拡大表示
                            </p>
                          </div>
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() =>
                            setSelectedImage({
                              src: imgImage9,
                              title: "トップページ",
                              description: [
                                "ユーザーの目的別に導線を整理",
                                "検索とメインビジュアルのバランス",
                              ],
                            })
                          }
                          className="bg-white h-[150px] relative rounded-[8px] w-full md:w-[318px] shrink-0 cursor-pointer overflow-hidden border border-[#bec6b9] group"
                        >
                          <div className="overflow-clip relative rounded-[inherit] size-full">
                            <img
                              alt="トップページ"
                              className="absolute inset-0 max-w-none object-cover object-top pointer-events-none size-full"
                              src={imgImage9}
                            />
                          </div>
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                              拡大表示
                            </p>
                          </div>
                        </button>

                        <button
                          onClick={() =>
                            setSelectedImage({
                              src: imgImage10,
                              title: "お知らせ・ニュース",
                              description: [
                                "サムネイル付きで視認性を向上",
                                "カテゴリ別の表示切り替え",
                              ],
                            })
                          }
                          className="bg-white h-[150px] relative rounded-[8px] w-full md:w-[318px] shrink-0 cursor-pointer overflow-hidden border border-[#bec6b9] group"
                        >
                          <div className="overflow-clip relative rounded-[inherit] size-full">
                            <img
                              alt="お知らせ・ニュース"
                              className="absolute inset-0 max-w-none object-cover object-top pointer-events-none size-full"
                              src={imgImage10}
                            />
                          </div>
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                              拡大表示
                            </p>
                          </div>
                        </button>

                        <button
                          onClick={() =>
                            setSelectedImage({
                              src: imgImage11,
                              title: "物件・投資情報",
                              description: [
                                "ターゲット別の情報訴求",
                                "メリット・リスクの明確化",
                              ],
                            })
                          }
                          className="bg-white h-[150px] relative rounded-[8px] w-full md:w-[318px] shrink-0 cursor-pointer overflow-hidden border border-[#bec6b9] group"
                        >
                          <div className="overflow-clip relative rounded-[inherit] size-full">
                            <img
                              alt="物件・投資情報"
                              className="absolute inset-0 max-w-none object-cover object-top pointer-events-none size-full"
                              src={imgImage11}
                            />
                          </div>
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                              拡大表示
                            </p>
                          </div>
                        </button>

                        <button
                          onClick={() =>
                            setSelectedImage({
                              src: imgImage12,
                              title: "サイトマップ・メニュー",
                              description: [
                                "階層構造の可視化",
                                "目的のページへ素早くアクセス",
                              ],
                            })
                          }
                          className="bg-white h-[150px] relative rounded-[8px] w-full md:w-[318px] shrink-0 cursor-pointer overflow-hidden border border-[#bec6b9] group"
                        >
                          <div className="overflow-clip relative rounded-[inherit] size-full">
                            <img
                              alt="サイトマップ・メニュー"
                              className="absolute inset-0 max-w-none object-cover object-top pointer-events-none size-full"
                              src={imgImage12}
                            />
                          </div>
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                              拡大表示
                            </p>
                          </div>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Visual Design Section */}
            <section
              id="visual-design"
              className="scroll-mt-20"
            >
              <div className="bg-white border border-[#bec6b9] rounded-[8px] p-[33px]">
                {/* Title */}
                <div className="h-[49px] relative mb-[24px] border-b border-[#4b6333]">
                  <h2 className="text-[24px] font-medium leading-[32px] text-[#0e1829] tracking-[0.0703px]">
                    Visual Design
                  </h2>
                </div>

                {/* TOP Page Section */}
                <div className="mb-[40px]">
                  <h3 className="text-[18px] font-medium leading-[28px] text-[#0e1829] tracking-[-0.4395px] mb-[16px]">
                    TOP画面
                  </h3>
                  {project.id === "publish-site-renewal" ? (
                    <div className="bg-[#f7f7f0] content-stretch flex flex-col items-center p-[32px] relative rounded-[8px] size-full">
                      <div
                        aria-hidden="true"
                        className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]"
                      />
                      <div className="bg-white h-[400px] relative rounded-[8px] shrink-0 w-full overflow-hidden">
                        <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
                          <div className="content-stretch flex gap-[10px] items-start justify-center px-[16px] py-[24px] relative size-full">
                            <div
                              className="h-[1305.202px] relative shrink-0 w-[492px] cursor-pointer group"
                              onClick={() =>
                                setSelectedImage({
                                  src: imgPublishDesktop,
                                  title: "トップページ PC版",
                                  description: [
                                    "検索重視のレイアウトと季節の特集配置",
                                  ],
                                })
                              }
                            >
                              <img
                                alt="トップページ PC版"
                                className="absolute inset-0 max-w-none object-cover size-full"
                                src={imgPublishDesktop}
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                                  拡大表示
                                </p>
                              </div>
                            </div>
                            <div
                              className="h-[2048px] relative shrink-0 w-[178px] cursor-pointer group"
                              onClick={() =>
                                setSelectedImage({
                                  src: imgPublishMobile,
                                  title: "トップページ SP版",
                                  description: [
                                    "スマートフォンに最適化された操作性",
                                  ],
                                })
                              }
                            >
                              <img
                                alt="トップページ SP版"
                                className="absolute inset-0 max-w-none object-cover size-full"
                                src={imgPublishMobile}
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                                  拡大表示
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          aria-hidden="true"
                          className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#f7f7f0] border border-[#bec6b9] rounded-[8px] p-[32px]">
                      <div className="flex flex-col gap-[16px]">
                        {/* Top Image */}
                        <button
                          onClick={() =>
                            setSelectedImage({
                              src: imgImage13,
                              title: "トップページ",
                              description: [
                                "ブランドイメージを重視したメインビジュアル",
                                "主要コンテンツへのスムーズな導線",
                              ],
                            })
                          }
                          className="relative w-full h-[342px] rounded-[8px] overflow-hidden border border-[#bec6b9] group bg-white"
                        >
                          <img
                            alt="トップページ"
                            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                            src={imgImage13}
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                              拡大表示
                            </p>
                          </div>
                        </button>

                        {/* Bottom Row */}
                        <div className="flex gap-[16px]">
                          <button
                            onClick={() =>
                              setSelectedImage({
                                src: imgSection1,
                                title: "投資用ワンルームマンション",
                                description: [
                                  "メリット・デメリットの解説",
                                  "シミュレーション機能への誘導",
                                ],
                              })
                            }
                            className="flex-1 relative h-[150px] rounded-[8px] overflow-hidden border border-[#bec6b9] group bg-white"
                          >
                            <img
                              alt="投資用ワンルームマンション"
                              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                              src={imgSection1}
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                              <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                                拡大表示
                              </p>
                            </div>
                          </button>

                          <button
                            onClick={() =>
                              setSelectedImage({
                                src: imgImage15,
                                title: "フルリノベーションマンション",
                                description: [
                                  "施工事例のビジュアル訴求",
                                  "Before/Afterの比較表示",
                                ],
                              })
                            }
                            className="flex-1 relative h-[150px] rounded-[8px] overflow-hidden border border-[#bec6b9] group bg-white"
                          >
                            <img
                              alt="フルリノベーションマンション"
                              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                              src={imgImage15}
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                              <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                                拡大表示
                              </p>
                            </div>
                          </button>

                          <button
                            onClick={() =>
                              setSelectedImage({
                                src: imgImage16,
                                title: "会社情報",
                                description: [
                                  "信頼性を高める企業情報の掲載",
                                  "アクセス情報と問い合わせへの導線",
                                ],
                              })
                            }
                            className="flex-1 relative h-[150px] rounded-[8px] overflow-hidden border border-[#bec6b9] group bg-white"
                          >
                            <img
                              alt="会社情報"
                              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                              src={imgImage16}
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                              <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                                拡大表示
                              </p>
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input Screens Section */}
                <div className="mb-[40px]">
                  {project.id !== "real-estate-site-renewal" && (
                    <h3 className="text-[18px] font-medium leading-[28px] text-[#0e1829] tracking-[-0.4395px] mb-[16px]">
                      主要ページ
                    </h3>
                  )}
                  {project.id !== "real-estate-site-renewal" && (
                    <div className="bg-[#f7f7f0] border border-[#bec6b9] rounded-[8px] p-[24px]">
                      {project.id === "publish-site-renewal" ? (
                        <div className="flex flex-col md:flex-row gap-[16px] overflow-x-auto pb-4 md:pb-0 justify-between items-start">
                          {/* Image 1 */}
                          <div
                            onClick={() =>
                              setSelectedImage({
                                src: imgPublishUi1,
                                title: "作品詳細・検索画面",
                                description: [
                                  "直感的な検索機能と豊富な作品情報の表示",
                                ],
                              })
                            }
                            className="bg-white relative rounded-[8px] overflow-hidden border border-[#bec6b9] cursor-pointer hover:opacity-80 transition-opacity h-[150px] w-full md:w-[32%] shrink-0 group"
                          >
                            <img
                              alt="作品詳細・検索画面"
                              className="absolute inset-0 size-full object-cover object-top"
                              src={imgPublishUi1}
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                              <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                                拡大表示
                              </p>
                            </div>
                          </div>

                          {/* Image 2 */}
                          <div
                            onClick={() =>
                              setSelectedImage({
                                src: imgPublishUi2,
                                title: "特集・キャンペーン",
                                description: [
                                  "季節ごとの特集やキャンペーン情報の訴求",
                                ],
                              })
                            }
                            className="bg-white relative rounded-[8px] overflow-hidden border border-[#bec6b9] cursor-pointer hover:opacity-80 transition-opacity h-[150px] w-full md:flex-1 shrink-0 group"
                          >
                            <img
                              alt="特集・キャンペーン"
                              className="absolute inset-0 size-full object-cover object-top"
                              src={imgPublishUi2}
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                              <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                                拡大表示
                              </p>
                            </div>
                          </div>

                          {/* Image 3 */}
                          <div
                            onClick={() =>
                              setSelectedImage({
                                src: imgPublishUi3,
                                title: "関連サイトリンク",
                                description: [
                                  "関連サービスへのスムーズな導線設計",
                                ],
                              })
                            }
                            className="bg-white relative rounded-[8px] overflow-hidden border border-[#bec6b9] cursor-pointer hover:opacity-80 transition-opacity h-[150px] w-full md:w-[32%] shrink-0 group"
                          >
                            <img
                              alt="関連サイトリンク"
                              className="absolute inset-0 size-full object-cover object-top"
                              src={imgPublishUi3}
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                              <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                                拡大表示
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col md:flex-row gap-[16px] overflow-x-auto pb-4 md:pb-0 justify-between">
                          {/* Image 1 */}
                          <button
                            onClick={() =>
                              setSelectedImage({
                                src: imgImage31,
                                title: "勤怠入力画面",
                                description: [
                                  "直感的な操作で日々の勤怠を入力",
                                ],
                              })
                            }
                            className="bg-white relative rounded-[8px] overflow-hidden border border-[#bec6b9] cursor-pointer hover:opacity-80 transition-opacity h-[150px] w-full md:w-[32%] shrink-0 group"
                          >
                            <img
                              alt="勤怠入力画面"
                              className="absolute inset-0 size-full object-cover"
                              src={imgImage31}
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                              <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                                拡大表示
                              </p>
                            </div>
                          </button>

                          {/* Image 2 */}
                          <button
                            onClick={() =>
                              setSelectedImage({
                                src: imgImage32,
                                title: "経費精算画面",
                                description: [
                                  "領収書の添付や明細の入力",
                                ],
                              })
                            }
                            className="bg-white relative rounded-[8px] overflow-hidden border border-[#bec6b9] cursor-pointer hover:opacity-80 transition-opacity h-[150px] w-full md:w-[32%] shrink-0 group"
                          >
                            <img
                              alt="経費精算画面"
                              className="absolute inset-0 size-full object-cover"
                              src={imgImage32}
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                              <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                                拡大表示
                              </p>
                            </div>
                          </button>

                          {/* Image 3 */}
                          <button
                            onClick={() =>
                              setSelectedImage({
                                src: imgImage33,
                                title: "申請確認画面",
                                description: [
                                  "申請内容の確認と承認フロー",
                                ],
                              })
                            }
                            className="bg-white relative rounded-[8px] overflow-hidden border border-[#bec6b9] cursor-pointer hover:opacity-80 transition-opacity h-[150px] w-full md:w-[32%] shrink-0 group"
                          >
                            <img
                              alt="申請確認画面"
                              className="absolute inset-0 size-full object-cover"
                              src={imgImage33}
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                              <p className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-3 py-1 rounded text-sm">
                                拡大表示
                              </p>
                            </div>
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Color palette */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
                  {/* Primary Color */}
                  <div className="bg-[#f7f7f0] border border-[#bec6b9] rounded-[8px] p-4 relative">
                    <div
                      className="rounded-[4px] size-[32px] mb-[8px]"
                      style={{
                        backgroundColor:
                          project.colorPalette?.primaryColor || "#2563eb",
                      }}
                    />
                    <h4 className="text-[14px] font-medium leading-[20px] text-[#0e1829] tracking-[-0.1504px] mb-[4px]">
                      Primary Color
                    </h4>
                    <p className="text-[12px] font-normal leading-[16px] text-[#0e1829]">
                      主要なアクション・強調色
                    </p>
                  </div>

                  {/* Accent Color */}
                  <div className="bg-[#f7f7f0] border border-[#bec6b9] rounded-[8px] p-4 relative">
                    <div
                      className="rounded-[4px] size-[32px] mb-[8px]"
                      style={{
                        backgroundColor:
                          project.colorPalette?.accentColor || "#475569",
                      }}
                    />
                    <h4 className="text-[14px] font-medium leading-[20px] text-[#0e1829] tracking-[-0.1504px] mb-[4px]">
                      Accent Color
                    </h4>
                    <p className="text-[12px] font-normal leading-[16px] text-[#0e1829]">
                      補助的な要素
                    </p>
                  </div>

                  {/* Other */}
                  <div className="bg-[#f7f7f0] border border-[#bec6b9] rounded-[8px] p-4 relative">
                    <div className="flex gap-[9px] mb-[8px]">
                      {project.colorPalette?.other.map((color, index) => (
                        <div
                          key={index}
                          className="rounded-[4px] size-[32px]"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    <h4 className="text-[14px] font-medium leading-[20px] text-[#0e1829] tracking-[-0.1504px] mb-[4px]">
                      Other
                    </h4>
                    <p className="text-[12px] font-normal leading-[16px] text-[#0e1829]">
                      背景・ボーダー要素・システム表示
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* UI Components / Design System Section */}
            <section id="components" className="scroll-mt-20">
              <UiComponentsSection
                onImageClick={setSelectedImage}
              />
            </section>

            {/* Outcome Section */}
            <section id="outcome" className="scroll-mt-20">
              <OutcomeSection />
            </section>
          </main>

          {/* Side Navigation */}
          <aside className="w-56 flex-shrink-0 hidden lg:block">
            <SectionNav sections={sections} />
          </aside>
        </div>
      </div>
    </div>
  );
}