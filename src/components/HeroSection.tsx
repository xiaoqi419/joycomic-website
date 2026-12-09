import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HERO_STAGES, type HeroStage, type StageKey } from '../data/siteData';

interface HeroSectionProps {
  onOpenDownload: () => void;
}

export function HeroSection({ onOpenDownload }: HeroSectionProps) {
  const [activeKey, setActiveKey] = useState<StageKey>('home');
  const [displayedStage, setDisplayedStage] = useState<HeroStage>(HERO_STAGES[0]);
  const [isSwapping, setIsSwapping] = useState(false);

  const frameRef = useRef<HTMLDivElement>(null);
  const pedestalRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const swapTimerRef = useRef<number | null>(null);
  const tiltRafRef = useRef<number | null>(null);
  const tiltStateRef = useRef({ targetX: 0, targetY: 0, curX: 0, curY: 0, glareX: 50, glareY: 28 });

  const currentStage = HERO_STAGES.find((s) => s.key === activeKey) ?? HERO_STAGES[0];

  const positionPill = (key: StageKey) => {
    const pill = pillRef.current;
    const targetTab = tabRefs.current[key];
    if (!pill || !targetTab) return;
    pill.style.setProperty('--pill-x', `${targetTab.offsetLeft}px`);
    pill.style.setProperty('--pill-w', `${targetTab.offsetWidth}px`);
    pill.classList.add('is-ready');
  };

  useEffect(() => {
    positionPill(activeKey);
    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) positionPill(activeKey);
      });
    }
    const onResize = () => positionPill(activeKey);
    window.addEventListener('resize', onResize);
    return () => {
      cancelled = true;
      window.removeEventListener('resize', onResize);
    };
  }, [activeKey]);

  useEffect(() => {
    return () => {
      if (swapTimerRef.current !== null) window.clearTimeout(swapTimerRef.current);
      if (tiltRafRef.current !== null) cancelAnimationFrame(tiltRafRef.current);
    };
  }, []);

  const handleStageSelect = (stage: HeroStage) => {
    if (stage.key === activeKey) {
      positionPill(stage.key);
      return;
    }
    setActiveKey(stage.key);
    tabRefs.current[stage.key]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'nearest',
      block: 'nearest',
    });

    if (swapTimerRef.current !== null) window.clearTimeout(swapTimerRef.current);
    setIsSwapping(true);
    swapTimerRef.current = window.setTimeout(() => {
      setDisplayedStage(stage);
      requestAnimationFrame(() => setIsSwapping(false));
    }, 150);
  };

  const startTiltLoop = () => {
    if (tiltRafRef.current !== null) return;
    const tick = () => {
      const frame = frameRef.current;
      if (!frame) {
        tiltRafRef.current = null;
        return;
      }
      const st = tiltStateRef.current;
      st.curX += (st.targetX - st.curX) * 0.14;
      st.curY += (st.targetY - st.curY) * 0.14;
      frame.style.setProperty('--tilt-x', `${st.curX.toFixed(2)}deg`);
      frame.style.setProperty('--tilt-y', `${st.curY.toFixed(2)}deg`);
      frame.style.setProperty('--glare-x', `${st.glareX.toFixed(1)}%`);
      frame.style.setProperty('--glare-y', `${st.glareY.toFixed(1)}%`);

      if (Math.abs(st.targetX - st.curX) > 0.02 || Math.abs(st.targetY - st.curY) > 0.02) {
        tiltRafRef.current = requestAnimationFrame(tick);
      } else {
        tiltRafRef.current = null;
      }
    };
    tiltRafRef.current = requestAnimationFrame(tick);
  };

  const handlePedestalMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      !window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    ) {
      return;
    }
    const rect = pedestalRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    tiltStateRef.current.targetX = -ny * 7.5;
    tiltStateRef.current.targetY = nx * 9.5;
    tiltStateRef.current.glareX = ((e.clientX - rect.left) / rect.width) * 100;
    tiltStateRef.current.glareY = ((e.clientY - rect.top) / rect.height) * 100;
    startTiltLoop();
  };

  const handlePedestalLeave = () => {
    tiltStateRef.current.targetX = 0;
    tiltStateRef.current.targetY = 0;
    startTiltLoop();
  };

  const handleCtaPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      !window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    ) {
      return;
    }
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    btn.style.setProperty('--mag-x', `${Math.max(-10, Math.min(10, dx)).toFixed(1)}px`);
    btn.style.setProperty('--mag-y', `${Math.max(-6, Math.min(6, dy)).toFixed(1)}px`);
  };

  const handleCtaPointerLeave = (e: ReactPointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.setProperty('--mag-x', '0px');
    e.currentTarget.style.setProperty('--mag-y', '0px');
  };

  return (
    <section className="hero-section">
      <div className="site-container">
        <div className="hero-grid">
          <div>
            <span className="eyebrow hero-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              JOYCOMIC 2.0 · BUILD 4 · iOS
            </span>
            <h1 className="hero-title">
              <span className="hero-line-clip">
                <span>多源聚流，</span>
              </span>
              <span className="hero-line-clip">
                <span>
                  <em>一境尽览。</em>
                </span>
              </span>
            </h1>
            <p className="hero-subtitle">
              全新重构的 iOS 原生多源漫画与高清动漫客户端。内置 6 大核心漫画适配源、可热插拔声明式
              JSON 规则引擎、ReaderV2 调度内核与 MediaKit 原生直放播放器。
            </p>
            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-island btn-island--hero"
                onClick={onOpenDownload}
                onPointerMove={handleCtaPointerMove}
                onPointerLeave={handleCtaPointerLeave}
              >
                <span>下载 JoyComic 2.0 IPA</span>
                <span className="btn-island-circle" aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={1.9} />
                </span>
              </button>
              <a className="btn-island btn-island--ghost" href="#sources">
                探索多源能力
              </a>
            </div>
            <div className="hero-meta-strip">
              <div className="hero-meta-item">
                <span className="hero-meta-num">6+ 规则扩展</span>
                <span className="hero-meta-label">内置多源漫画与自定义规则</span>
              </div>
              <div className="hero-meta-item">
                <span className="hero-meta-num">MacCMS + JM</span>
                <span className="hero-meta-label">多线路 HLS 原生硬解影视</span>
              </div>
              <div className="hero-meta-item">
                <span className="hero-meta-num">Schema v4</span>
                <span className="hero-meta-label">WebDAV 原子备份与 DoH 容灾</span>
              </div>
            </div>
          </div>

          <div className="hero-stage-shell">
            <div
              className="hardware-pedestal"
              id="hero-pedestal"
              ref={pedestalRef}
              onPointerMove={handlePedestalMove}
              onPointerLeave={handlePedestalLeave}
            >
              <div className="device-viewport">
                <div
                  className="device-frame"
                  id="hero-device-frame"
                  ref={frameRef}
                  data-orientation={currentStage.orientation}
                >
                  <div className="device-glare" aria-hidden="true" />
                  <img
                    id="hero-device-img"
                    className={isSwapping ? 'is-swapping' : undefined}
                    src={displayedStage.src}
                    alt={displayedStage.alt}
                    fetchPriority="high"
                  />
                </div>
              </div>
              <div className="device-caption">
                <div>
                  <div className="device-caption-title" id="hero-cap-title">
                    {displayedStage.title}
                  </div>
                  <div className="device-caption-sub" id="hero-cap-sub">
                    {displayedStage.sub}
                  </div>
                </div>
                <span className="version-chip" id="hero-cap-tag">
                  {displayedStage.tag}
                </span>
              </div>
            </div>

            <div className="stage-switcher" role="tablist" aria-label="实机界面切换">
              <span className="stage-pill-indicator" id="stage-pill" ref={pillRef} aria-hidden="true" />
              {HERO_STAGES.map((stage) => (
                <button
                  key={stage.key}
                  ref={(el) => {
                    tabRefs.current[stage.key] = el;
                  }}
                  type="button"
                  className="stage-tab"
                  role="tab"
                  aria-selected={activeKey === stage.key}
                  data-stage={stage.key}
                  onClick={() => handleStageSelect(stage)}
                >
                  {stage.tabLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
