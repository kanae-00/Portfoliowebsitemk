import imgImage41 from "figma:asset/ba2918095f8340def3f682813bf2ce725163837d.png";
import imgImage40 from "figma:asset/4b5688f94fe828f8e523029b83e3ec5f0d3c12a6.png";
import imgImage39 from "figma:asset/02549295281059027c9483ecec0344d544a6e09a.png";
import imgImage63 from "figma:asset/61b07e1e41007511635276463fe8cb3390254e04.png";
import imgImage64 from "figma:asset/bfe4e24b637e1ef8fac1272f893c4b1ab37305b3.png";
import imgImage65 from "figma:asset/ed4de744e3357f96bb8e65898d68859a0a42a0a6.png";
import imgImage66 from "figma:asset/67ce9c903717f76be2dfc902b776dd3dc089c4df.png";
import imgImage36 from "figma:asset/62e8cddddb9dd71dbf25023561d0d316f24d94f0.png";

function Heading() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[28px] left-0 not-italic text-[#0e1829] text-[18px] top-0 tracking-[-0.4395px]">画面構造</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Paragraph">
      <div className="font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[26px] not-italic relative shrink-0 text-[#0e1829] text-[16px] tracking-[-0.3125px] w-[718px] whitespace-pre-wrap">
        <p className="mb-0">書籍を探したいユーザーが迷わず目的の作品に到達できるよう、「検索を起点とした画面構造」と「探索の選択肢を段階的に提示する情報設計」を行った。</p>
        <p>画面上部には常に検索窓を配置し、タイトル・著者名・レーベル・カテゴリといった複数の切り口から、ユーザーが思い立った瞬間に検索行動へ移れる構造とした。</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-white relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start px-[16px] py-[24px] relative w-full">
        <div className="aspect-[1616/876] relative shrink-0 w-full" data-name="image 41">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage41} />
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[24px] relative shrink-0 w-[557px]">
      <div className="aspect-[1710/892] relative shrink-0 w-full" data-name="image 40">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage40} />
      </div>
      <Frame2 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
      <div className="flex-[1_0_0] h-[498px] min-h-px min-w-px relative" data-name="image 39">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage39} />
      </div>
      <Frame1 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[28px] left-0 not-italic text-[#0e1829] text-[18px] top-0 tracking-[-0.4395px]">情報構造の整理（WordPress運用設計）</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
      <div className="h-[970px] relative shrink-0 w-[200px]" data-name="image 63">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage63} />
      </div>
      <div className="h-[357px] relative shrink-0 w-[200px]" data-name="image 64">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage64} />
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
      <div className="aspect-[2700/1408] flex-[1_0_0] min-h-px min-w-px relative" data-name="image 65">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage65} />
      </div>
      <div className="aspect-[2700/1408] flex-[1_0_0] min-h-px min-w-px relative" data-name="image 66">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage66} />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-[#f7f7f0] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start p-[24px] relative w-full">
        <Heading />
        <Paragraph />
        <div className="aspect-[2144/248] relative shrink-0 w-full" data-name="image 36">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage36} />
        </div>
        <div className="font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[26px] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.3125px] w-full whitespace-pre-wrap">
          <p className="mb-0">「レーベル一覧」「ジャンル別ナビゲーション」「新刊情報」といった探索導線をトップページ上に整理して配置し、「明確に探したいユーザー」と「なんとなく見つけたいユーザー」の双方が</p>
          <p>自身の目的に応じて自然に次の行動を選べる情報階層を構築している。</p>
        </div>
        <Frame />
        <Heading1 />
        <div className="font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[26px] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.3125px] w-full whitespace-pre-wrap">
          <p className="mb-0">WordPress上では、書籍情報としてタイトル／著者／イラストレーター／レーベルのみが個別に登録されており、「情報が検索項目ベースで整理されていない」「検索情報が足りていない」といった問題を抱えており、そのままでは検索性・再利用性が低い状態となっていた。</p>
          <p>
            本プロジェクトでは、これらの登録項目を「検索軸」「分類軸」「表示用情報」に整理し直し、
            <br aria-hidden="true" />
            書籍データを一貫した構造で管理できるよう再設計を行った。
          </p>
        </div>
        <Frame3 />
        <div className="font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[26px] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.3125px] w-full whitespace-pre-wrap">
          <p className="mb-0">現場スタッフが迷わず情報を入力できるよう、フロント画面での検索・回遊体験と管理側のデータ登録・更新が乖離しない情報設計を行った。</p>
          <p className="mb-0">あわせて、運用フェーズで「タグ」「レーベル」などの検索項目を柔軟に追加できる構造とし、</p>
          <p>新たなカテゴリやレーベルが発生した場合でも、都度開発を伴わずに管理画面上で対応できる設計とした。これにより、ユーザー体験を損なうことなく、運用コストを抑えながら情報拡張が可能な、持続性のある構造を実現している。</p>
        </div>
        <Frame4 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Heading 3">
      <p className="font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] font-medium leading-[28px] not-italic relative shrink-0 text-[#0e1829] text-[18px] tracking-[-0.4395px]">ユーザーフロー</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Paragraph">
      <div className="font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[26px] not-italic relative shrink-0 text-[#0e1829] text-[16px] tracking-[-0.3125px] w-[777px] whitespace-pre-wrap">
        <p className="mb-0">書籍を探したいユーザーが、迷うことなく目的の作品に到達できるよう、検索を起点とした直線的かつ分岐可能なユーザーフロー」を設計した。</p>
        <p className="mb-0">ユーザーはトップページにアクセス後、画面上部に常設された検索窓から、タイトル・著者名・レーベル・カテゴリといった任意のキーワードを入力し、即座に検索行動へ移ることができる。一方で、明確な検索意図がないユーザーに対しては、「レーベル一覧」「ジャンル別ナビゲーション」「新刊情報」といった導線をトップページ上に配置し、興味関心に応じて段階的に書籍を絞り込めるフローを用意した。</p>
        <p className="mb-0">書籍詳細ページでは、関連作品や同レーベル・同ジャンルの書籍へと自然に回遊できる流れを設計している。</p>
        <p>これにより、「すぐに探したいユーザー」と「眺めながら探したいユーザー」の双方が、自身の思考プロセスに沿って無理なく次の行動を選択できるユーザーフローを実現した。</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading2 />
      <Paragraph1 />
    </div>
  );
}

export default function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative size-full" data-name="Container">
      <Container1 />
      <Container2 />
    </div>
  );
}