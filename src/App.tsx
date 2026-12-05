const apps = [
  {
    eyebrow: "WATCH EXPERIENCE",
    title: "OFFLY Watch",
    description:
      "손목 위에서 잠든 바미와 함께 저녁의 흐름을 조절하는 인터랙티브 워치 프로토타입",
    href: "/apps/watch-bami/",
    accent: "violet",
    meta: "8 CUTS · CROWN · HAPTIC",
  },
  {
    eyebrow: "SLEEP COMPANION",
    title: "OFFLY · 바미",
    description:
      "시간이 화면과 바미를 바꾸는 모바일 수면 메이트. 온보딩부터 아침 리포트까지 이어집니다.",
    href: "/apps/bami-sleep-mate/",
    accent: "coral",
    meta: "MOBILE · SOUND · RHYTHM",
  },
];

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#171620] text-[#f5f2ff]">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-8 sm:px-10 sm:py-12">
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <span className="brand-mark" aria-hidden="true">
              <i />
            </span>
            <span className="text-lg font-bold tracking-[-0.03em]">OFFLY</span>
          </div>
          <span className="text-xs font-medium tracking-[0.2em] text-[#aaa4c5]">
            BAMI LAB
          </span>
        </header>

        <section className="flex flex-1 flex-col justify-center py-16">
          <p className="mb-5 text-xs font-semibold tracking-[0.24em] text-[#b7a8ff]">
            TWO WAYS TO END THE DAY
          </p>
          <h1 className="max-w-3xl text-4xl leading-[1.12] font-bold tracking-[-0.05em] sm:text-6xl">
            하루의 끝을 돌보는
            <br />
            두 가지 바미
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-[#aaa4c5] sm:text-base">
            워치와 모바일에서 이어지는 OFFLY의 수면 인터랙션 프로토타입을
            선택해 직접 체험해 보세요.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {apps.map((app, index) => (
              <a
                className={`app-card app-card-${app.accent} group`}
                href={app.href}
                key={app.title}
              >
                <div className="flex items-start justify-between gap-5">
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-white/55">
                    {app.eyebrow}
                  </span>
                  <span className="card-number">0{index + 1}</span>
                </div>
                <div className="mt-16">
                  <h2 className="text-2xl font-bold tracking-[-0.04em]">
                    {app.title}
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-6 text-white/60">
                    {app.description}
                  </p>
                </div>
                <div className="mt-9 flex items-center justify-between gap-4">
                  <span className="text-[10px] font-semibold tracking-[0.16em] text-white/40">
                    {app.meta}
                  </span>
                  <span className="launch">
                    실행하기 <b aria-hidden="true">↗</b>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <footer className="flex items-center justify-between border-t border-white/10 pt-6 text-[11px] text-white/35">
          <span>OFFLY BAMI INTERACTION PROTOTYPES</span>
          <span>2025</span>
        </footer>
      </div>
    </main>
  );
}
