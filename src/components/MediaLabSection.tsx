import { useEffect, useRef, useState } from 'react';
import { BookOpen, Play, Sparkles } from 'lucide-react';
import { assetUrl, MEDIA_FEATURES } from '../data/siteData';

type LabMode = 'reader' | 'video';

export function MediaLabSection() {
  const [mode, setMode] = useState<LabMode>('reader');
  const [displayedMode, setDisplayedMode] = useState<LabMode>('reader');
  const [isSwapping, setIsSwapping] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const switchMode = (nextMode: LabMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setIsSwapping(true);
    timerRef.current = window.setTimeout(() => {
      setDisplayedMode(nextMode);
      requestAnimationFrame(() => setIsSwapping(false));
    }, 140);
  };

  const renderIcon = (icon: (typeof MEDIA_FEATURES)[number]['icon']) => {
    if (icon === 'reader') return <BookOpen size={20} strokeWidth={1.6} />;
    if (icon === 'spark') return <Sparkles size={20} strokeWidth={1.6} />;
    return <Play size={20} strokeWidth={1.6} />;
  };

  const isReader = displayedMode === 'reader';

  return (
    <section className="site-section" id="media">
      <div className="site-container">
        <div className="split-grid">
          <div>
            <div className="reveal-on-scroll">
              <span
                className="eyebrow reveal-stagger-child"
                style={{ '--idx': 0 } as React.CSSProperties}
              >
                <span className="eyebrow-dot" />
                漫影双栖
              </span>
              <h2
                className="section-title reveal-stagger-child"
                style={{ '--idx': 1 } as React.CSSProperties}
              >
                读漫看番，同等流畅精准。
              </h2>
              <p
                className="section-lead reveal-stagger-child"
                style={{ '--idx': 2, marginBottom: 32 } as React.CSSProperties}
              >
                2.0 全面焕新了漫画翻页调度与高清视频播放器，把每一次滑动、双击缩放、切集和换线都打磨得顺手自然。
              </p>
            </div>

            <ul className="feature-list">
              {MEDIA_FEATURES.map((item) => (
                <li
                  key={item.id}
                  className="feature-row reveal-on-scroll"
                  style={{ '--reveal-delay': `${item.revealDelayMs}ms` } as React.CSSProperties}
                >
                  <span className="feature-icon" aria-hidden="true">
                    {renderIcon(item.icon)}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="double-bezel reveal-on-scroll"
            data-reveal="right"
            style={{ '--reveal-delay': '140ms' } as React.CSSProperties}
          >
            <div className="double-bezel-core media-lab-frame">
              <div className="media-lab-controls">
                <div className="seg-group" aria-label="双模式预览切换">
                  <button
                    type="button"
                    className="seg-btn"
                    id="lab-mode-reader"
                    aria-pressed={mode === 'reader'}
                    onClick={() => switchMode('reader')}
                  >
                    沉浸阅读
                  </button>
                  <button
                    type="button"
                    className="seg-btn"
                    id="lab-mode-video"
                    aria-pressed={mode === 'video'}
                    onClick={() => switchMode('video')}
                  >
                    高清追番
                  </button>
                </div>
                <span className="version-chip" id="lab-chip">
                  {isReader ? '条漫模式 · 流畅预载' : '1080P 高清 · 流畅直放'}
                </span>
              </div>

              <div className="media-lab-stage">
                <div className="media-lab-img-wrap">
                  <img
                    id="lab-preview-img"
                    className={isSwapping ? 'is-swapping' : undefined}
                    src={
                      isReader
                        ? assetUrl('mockups/reader-dark.jpg')
                        : assetUrl('mockups/video-landscape.jpg')
                    }
                    alt={isReader ? 'JoyComic 沉浸阅读悬浮控制栏展示' : 'JoyComic 横屏高清动漫播放器展示'}
                  />
                </div>
                <div className="telemetry-bar" id="lab-telemetry">
                  <span className="telemetry-status-item">
                    <span className="telemetry-live-dot" aria-hidden="true" />
                    <span>
                      {isReader ? '预载状态: ' : '播放状态: '}
                      <strong>{isReader ? '后续页面已就绪' : '1080P 高清硬解直放'}</strong>
                    </span>
                  </span>
                  <span>
                    {isReader ? '阅读保障: ' : '续播保障: '}
                    <strong>{isReader ? '异常图自动重拉' : '换线 / 切清晰度不丢进度'}</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
