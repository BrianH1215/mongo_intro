const fruits = [
  {
    emoji: "🥭",
    name: "愛文芒果66666666",
    season: "5 月 – 8 月",
    place: "台南、屏東",
    desc: "果肉細緻多汁、香氣濃郁，是夏天最具代表性的台灣水果之一。",
  },
  {
    emoji: "🍍",
    name: "金鑽鳳梨",
    season: "3 月 – 8 月",
    place: "南投、嘉義",
    desc: "甜度高、纖維細、幾乎不刺舌，切開即可整顆享用。",
  },
  {
    emoji: "🍉",
    name: "西瓜",
    season: "5 月 – 9 月",
    place: "雲林、彰化",
    desc: "夏日消暑首選，果肉爽脆多汁，甜度穩定。",
  },
  {
    emoji: "🍈",
    name: "玉荷包荔枝",
    season: "5 月 – 6 月",
    place: "高雄大樹",
    desc: "果粒大、皮薄核小，肉質清甜帶有淡淡花香。",
  },
  {
    emoji: "🍏",
    name: "黑金剛蓮霧",
    season: "12 月 – 3 月",
    place: "屏東林邊",
    desc: "外皮深紅近黑、果肉爽脆多汁，甜度極高。",
  },
  {
    emoji: "🍐",
    name: "珍珠芭樂",
    season: "全年皆產",
    place: "高雄燕巢",
    desc: "清脆爽口、籽少肉厚，富含維生素 C。",
  },
  {
    emoji: "🍌",
    name: "香蕉",
    season: "全年皆產",
    place: "旗山、南投",
    desc: "台灣早期重要外銷水果，香甜綿密、營養豐富。",
  },
  {
    emoji: "🍧",
    name: "釋迦",
    season: "8 月 – 12 月",
    place: "台東",
    desc: "果肉綿密香甜似冰淇淋，是台東最具代表性的作物。",
  },
  {
    emoji: "🍊",
    name: "麻豆文旦",
    season: "8 月 – 10 月",
    place: "台南麻豆",
    desc: "中秋節必吃柚子，皮薄多汁、酸甜適中。",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <main className="flex flex-1 flex-col items-center px-6 pb-24 pt-10 sm:px-12">
        <section className="glass mx-auto flex max-w-3xl flex-col items-center gap-5 rounded-3xl px-8 py-14 text-center sm:py-20">
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            寶島四季，甜在心頭
          </h1>
          <p className="max-w-xl text-base text-white/85 sm:text-lg">
            台灣得天獨厚的氣候與土壤，孕育出一年四季豐富多樣的水果。
            從南到北、從平地到高山，一起來認識這片土地上最甜美的滋味。
          </p>
        </section>

        {/* Fruits grid */}
        <section id="fruits" className="mx-auto mt-16 w-full max-w-5xl scroll-mt-24">
          <h2 className="mb-8 text-center text-2xl font-semibold sm:text-3xl">
            台灣代表水果
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {fruits.map((fruit) => (
              <div
                key={fruit.name}
                className="glass flex flex-col gap-3 rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/25"
              >
                <div className="text-5xl">{fruit.emoji}</div>
                <h3 className="text-xl font-semibold">{fruit.name}</h3>
                <div className="flex flex-wrap gap-2 text-xs text-white/80">
                  <span className="rounded-full bg-white/20 px-3 py-1">
                    產季 {fruit.season}
                  </span>
                  <span className="rounded-full bg-white/20 px-3 py-1">
                    主要產地 {fruit.place}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-white/85">{fruit.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
