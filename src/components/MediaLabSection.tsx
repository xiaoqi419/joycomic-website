import { useEffect, useRef, useState } from 'react';
import { BookOpen, Play, Sparkles } from 'lucide-react';
import { MEDIA_FEATURES } from '../data/siteData';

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
          <div className="reveal-on-scroll">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              READERV2 &amp; MEDIAKIT VIDEO
            </span>
            <h2 className="section-title">读漫看番，同等流畅精准。</h2>
            <p className="section-lead" style={{ marginBottom: 32 }}>
              从 2.0 开始彻底重写图片加载队列与视频播放器内核，消灭切集串进度、坏图反复重试不清理与长图误切章等顽疾。
            </p>

            <ul className="feature-list">
              {MEDIA_FEATURES.map((item) => (
                <li
                  key={item.id}
                  className="feature-row reveal-on-scroll"
                  style={
                    {
                      '--reveal-delay': `${item.revealDelayMs}ms`,
                      '--entry-start': item.entryStart,
                      '--entry-end': item.entryEnd,
                    } as React.CSSProperties
                  }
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

          <div className="double-bezel reveal-on-scroll">
            <div className="double-bezel-core media-lab-frame">
              <div className="media-lab-controls">
                <div className="seg-group" aria-label="双引擎体验模式切换">
                  <button
                    type="button"
                    className="seg-btn"
                    id="lab-mode-reader"
                    aria-pressed={mode === 'reader'}
                    onClick={() => switchMode('reader')}
                  >
                    ReaderV2 内核
                  </button>
                  <button
                    type="button"
                    className="seg-btn"
                    id="lab-mode-video"
                    aria-pressed={mode === 'video'}
                    onClick={() => switchMode('video')}
                  >
                    MediaKit 影视
                  </button>
                </div>
                <span className="version-chip" id="lab-chip">
                  {isReader ? '条漫 · 首帧已校验' : '1080P HLS · 线路 B 直放'}
                </span>
              </div>

              <div className="media-lab-stage">
                <div className="media-lab-img-wrap">
                  <img
                    id="lab-preview-img"
                    className={isSwapping ? 'is-swapping' : undefined}
                    src={isReader ? '/mockups/reader-dark.jpg' : '/mockups/video-landscape.jpg'}
                    alt={isReader ? 'JoyComic ReaderV2 悬浮控栏展示' : 'JoyComic MediaKit 高清播放器展示'}
                  />
                </div>
                <div className="telemetry-bar" id="lab-telemetry">
                  <span className="telemetry-status-item">
                    <span className="telemetry-live-dot" aria-hidden="true" />
                    <span>
                      {isReader ? '调度状态: ' : '播放器内核: '}
                      <strong>{isReader ? '3 页窗口预载命中' : 'MediaKit 硬件解码复用'}</strong>
                    </span>
                  </span>
                  <span>
                    {isReader ? '缓存策略: ' : '续播精度: '}
                    <strong>{isReader ? '内存有界 / 坏图自逐' : '线路换序 / 切清晰度零丢失'}</strong>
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
