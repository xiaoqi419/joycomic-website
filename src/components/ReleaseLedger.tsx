import type { PointerEvent as ReactPointerEvent } from 'react';
import { Download } from 'lucide-react';
import { RELEASE_LEDGER, RELEASES_URL } from '../data/siteData';

interface ReleaseLedgerProps {
  onOpenDownload: () => void;
}

export function ReleaseLedger({ onOpenDownload }: ReleaseLedgerProps) {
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
    <>
      <section className="site-section" id="release">
        <div className="site-container">
          <div className="section-header reveal-on-scroll">
            <span
              className="eyebrow reveal-stagger-child"
              style={{ '--idx': 0 } as React.CSSProperties}
            >
              <span className="eyebrow-dot" />
              2.1 双端升级
            </span>
            <h2
              className="section-title reveal-stagger-child"
              style={{ '--idx': 1 } as React.CSSProperties}
            >
              重构不止于外观，每一处体验都重新打磨。
            </h2>
          </div>

          <div className="ledger-list">
            {RELEASE_LEDGER.map((row) => (
              <div
                key={row.tag}
                className="ledger-row reveal-on-scroll"
                style={{ '--reveal-delay': `${row.revealDelayMs}ms` } as React.CSSProperties}
              >
                <span className="ledger-tag">{row.tag}</span>
                <div>
                  <h3>{row.title}</h3>
                  <p>{row.desc}</p>
                </div>
                <span className="ledger-metric">{row.metric}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section" id="download">
        <div className="site-container">
          <div
            className="double-bezel reveal-on-scroll"
            style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
          >
            <div className="double-bezel-core cta-core">
              <div>
                <h2 className="cta-title">升级至 JoyComic 2.1</h2>
                <p className="section-lead">iOS &amp; Android 双端正式版 · 准备就绪</p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button
                  type="button"
                  className="btn-island btn-island--hero"
                  onClick={onOpenDownload}
                  onPointerMove={handleCtaPointerMove}
                  onPointerLeave={handleCtaPointerLeave}
                >
                  <span>查看安装指南与安装包</span>
                  <span className="btn-island-circle" aria-hidden="true">
                    <Download size={16} strokeWidth={1.9} />
                  </span>
                </button>
                <a
                  className="btn-island btn-island--ghost"
                  href={RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub Releases
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
