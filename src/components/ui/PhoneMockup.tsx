/**
 * App 预览手机框 —— 用纯 CSS 模拟 iPhone + 漫画阅读界面
 * 不依赖截图，避免外部资源缺失时留白（截图待主人补充）
 */
type Variant = 'reading' | 'search'

export default function PhoneMockup({ variant = 'reading' }: { variant?: Variant }) {
  return (
    <div className="mockup" role="img" aria-label="JOYComic 阅读界面预览">
      <div className="mockup__notch" />
      <div className="mockup__screen">
        {variant === 'reading' ? <ReadingView /> : <SearchView />}
      </div>
      <MockupStyles />
    </div>
  )
}

/* 阅读视图：模拟漫画竖滑页 */
function ReadingView() {
  return (
    <div className="rv">
      <div className="rv__bar">
        <span className="rv__back">‹</span>
        <span className="rv__title">第 12 话 · 夜之章</span>
        <span className="rv__menu">⋯</span>
      </div>
      <div className="rv__pages">
        {[0, 1, 2].map((i) => (
          <div className="rv__page" key={i} style={{ '--i': i } as React.CSSProperties}>
            <div className="rv__panel rv__panel--1" />
            <div className="rv__panel rv__panel--2" />
            <div className="rv__panel rv__panel--3" />
          </div>
        ))}
      </div>
      <div className="rv__progress">
        <span className="rv__progress-fill" />
      </div>
      <div className="rv__bottom">
        <span className="rv__tab active">书</span>
        <span className="rv__tab">搜</span>
        <span className="rv__tab">藏</span>
        <span className="rv__tab">下</span>
      </div>
    </div>
  )
}

/* 搜索视图：模拟双源并行搜索 */
function SearchView() {
  return (
    <div className="sv">
      <div className="sv__search">
        <span className="sv__icon">🔍</span>
        <span className="sv__input">少女 漫画 +月刊</span>
      </div>
      <div className="sv__filters">
        <span className="sv__chip active">全部</span>
        <span className="sv__chip">JMComic</span>
        <span className="sv__chip">Pica</span>
      </div>
      {[0, 1, 2, 3].map((i) => (
        <div className="sv__item" key={i}>
          <div className="sv__cover" />
          <div className="sv__info">
            <div className="sv__name" />
            <div className="sv__meta" />
            <div className="sv__tag" />
          </div>
        </div>
      ))}
    </div>
  )
}

function MockupStyles() {
  return (
    <style>{`
      .mockup {
        position: relative; width: 300px; height: 600px;
        background: linear-gradient(160deg, #3a2a3a, #2a1f2d);
        border-radius: 44px; padding: 12px;
        box-shadow: var(--shadow-lg, 0 16px 48px rgba(232,93,131,0.16)), 0 0 0 2px rgba(255,255,255,0.06) inset;
        border: 1px solid rgba(255,255,255,0.08);
      }
      .mockup__notch {
        position: absolute; top: 18px; left: 50%; transform: translateX(-50%);
        width: 110px; height: 28px; background: #1a0f1a; border-radius: 0 0 18px 18px; z-index: 5;
      }
      .mockup__screen {
        width: 100%; height: 100%; border-radius: 32px; overflow: hidden;
        background: rgb(var(--color-secondary)); position: relative;
      }

      /* 阅读视图 */
      .rv { height: 100%; display: flex; flex-direction: column; background: #fff; }
      .rv__bar {
        display: flex; align-items: center; justify-content: space-between;
        padding: 14px 16px 10px; padding-top: 38px;
        background: rgb(var(--color-card)); border-bottom: 1px solid rgb(var(--color-border));
        font-size: 0.85rem; font-weight: 600;
      }
      .rv__back { color: rgb(var(--color-primary)); font-size: 1.2rem; }
      .rv__title { color: rgb(var(--color-foreground)); }
      .rv__menu { color: rgb(var(--color-muted-foreground)); }
      .rv__pages { flex: 1; overflow: hidden; padding: 10px; display: flex; flex-direction: column; gap: 8px; }
      .rv__page {
        flex: 1; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1.2fr 1fr; gap: 6px;
        animation: rvScroll 8s ease-in-out infinite; animation-delay: calc(var(--i) * 0.5s);
      }
      .rv__panel {
        background: linear-gradient(135deg, rgb(var(--color-primary-tint)), rgb(var(--color-peach)));
        border-radius: 8px;
      }
      .rv__panel--1 { grid-row: 1; grid-column: 1 / -1; background: linear-gradient(135deg, rgb(var(--color-lavender)), rgb(var(--color-primary-soft))); }
      .rv__panel--2 { background: linear-gradient(135deg, rgb(var(--color-peach)), rgb(var(--color-primary-tint))); }
      .rv__panel--3 { background: linear-gradient(135deg, rgb(var(--color-primary-soft)), rgb(var(--color-lavender))); }
      @keyframes rvScroll {
        0%, 100% { opacity: 0.9; transform: translateY(0); }
        50% { opacity: 1; transform: translateY(-4px); }
      }
      .rv__progress { height: 3px; background: rgb(var(--color-border)); margin: 0 16px; border-radius: 2px; overflow: hidden; }
      .rv__progress-fill { display: block; width: 68%; height: 100%; background: linear-gradient(90deg, rgb(var(--color-primary)), rgb(var(--color-lavender))); border-radius: 2px; }
      .rv__bottom { display: flex; justify-content: space-around; padding: 10px 0 14px; background: rgb(var(--color-card)); border-top: 1px solid rgb(var(--color-border)); }
      .rv__tab { font-size: 1.1rem; opacity: 0.5; transition: opacity 0.2s; }
      .rv__tab.active { opacity: 1; }

      /* 搜索视图 */
      .sv { height: 100%; background: #fff; padding: 48px 12px 0; display: flex; flex-direction: column; gap: 10px; }
      .sv__search { display: flex; align-items: center; gap: 8px; padding: 10px 14px; background: rgb(var(--color-secondary)); border-radius: 999px; }
      .sv__icon { font-size: 0.9rem; }
      .sv__input { font-size: 0.85rem; color: rgb(var(--color-foreground)); font-weight: 500; }
      .sv__filters { display: flex; gap: 6px; }
      .sv__chip { padding: 4px 12px; border-radius: 999px; background: rgb(var(--color-secondary)); font-size: 0.72rem; color: rgb(var(--color-muted-foreground)); border: 1px solid rgb(var(--color-border)); }
      .sv__chip.active { background: linear-gradient(135deg, rgb(var(--color-primary)), rgb(var(--color-primary-deep))); color: #fff; border-color: transparent; }
      .sv__item { display: flex; gap: 10px; padding: 8px; background: rgb(var(--color-card)); border-radius: 0.75rem; border: 1px solid rgb(var(--color-border)); animation: svIn 0.6s ease backwards; }
      .sv__item:nth-child(1) { animation-delay: 0.1s; } .sv__item:nth-child(2) { animation-delay: 0.2s; } .sv__item:nth-child(3) { animation-delay: 0.3s; } .sv__item:nth-child(4) { animation-delay: 0.4s; }
      @keyframes svIn { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: none; } }
      .sv__cover { width: 48px; height: 56px; border-radius: 6px; flex-shrink: 0; background: linear-gradient(135deg, rgb(var(--color-primary-soft)), rgb(var(--color-lavender))); }
      .sv__item:nth-child(even) .sv__cover { background: linear-gradient(135deg, rgb(var(--color-peach)), rgb(var(--color-primary-tint))); }
      .sv__info { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 4px; }
      .sv__name { height: 8px; width: 80%; background: rgb(var(--color-foreground)); opacity: 0.8; border-radius: 3px; }
      .sv__meta { height: 6px; width: 50%; background: rgb(var(--color-text-mute)); border-radius: 3px; }
      .sv__tag { height: 6px; width: 30%; background: rgb(var(--color-primary-soft)); border-radius: 3px; }

      @media (max-width: 820px) { .mockup { width: 240px; height: 480px; } }
    `}</style>
  )
}
