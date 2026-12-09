import { useRef, useState } from 'react';
import { SOURCE_SPECS, type SourceKey } from '../data/siteData';

export function MultiSourceStudio() {
  const [selectedKey, setSelectedKey] = useState<SourceKey>('picacg');
  const [swapRevision, setSwapRevision] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  const activeSpec = SOURCE_SPECS.find((item) => item.key === selectedKey) ?? SOURCE_SPECS[0];

  const handleSelect = (key: SourceKey) => {
    setSelectedKey(key);
    setSwapRevision((n) => n + 1);
    const panel = panelRef.current;
    if (panel) {
      panel.classList.remove('is-swapping');
      void panel.offsetWidth;
      panel.classList.add('is-swapping');
    }
  };

  return (
    <section className="site-section" id="sources">
      <div className="site-container">
        <div className="section-header reveal-on-scroll">
          <span
            className="eyebrow reveal-stagger-child"
            style={{ '--idx': 0 } as React.CSSProperties}
          >
            <span className="eyebrow-dot" />
            多源聚合
          </span>
          <h2
            className="section-title reveal-stagger-child"
            style={{ '--idx': 1 } as React.CSSProperties}
          >
            不只是双源，更是随心拓展的阅读枢纽。
          </h2>
          <p
            className="section-lead reveal-stagger-child"
            style={{ '--idx': 2 } as React.CSSProperties}
          >
            内置六大热门漫画与影视站点，并支持自由扩展更多站源。无论你习惯看哪一家，都能在同一套搜索、收藏与离线书架里顺畅使用。
          </p>
        </div>

        <div
          className="double-bezel reveal-on-scroll"
          style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
        >
          <div className="double-bezel-core source-studio-core">
            <div className="source-rail" role="tablist" aria-label="支持站点与扩展">
              <div className="source-rail-label">支持站点与扩展</div>
              {SOURCE_SPECS.map((spec) => (
                <button
                  key={spec.key}
                  type="button"
                  className="source-btn"
                  role="tab"
                  aria-selected={selectedKey === spec.key}
                  data-source={spec.key}
                  onClick={() => handleSelect(spec.key)}
                >
                  <span>
                    <span className="source-btn-name">{spec.railName}</span>
                    <span className="source-btn-key">{spec.railKey}</span>
                  </span>
                  <span className="source-badge">{spec.badge}</span>
                </button>
              ))}
            </div>

            <div className="source-inspector" id="source-inspector-panel" ref={panelRef}>
              <div>
                <div className="source-inspector-head">
                  <div>
                    <h3 className="source-inspector-title" id="src-title">
                      {activeSpec.title}
                    </h3>
                    <p className="source-inspector-desc" id="src-desc">
                      {activeSpec.desc}
                    </p>
                  </div>
                  <span className="version-chip" id="src-proto">
                    {activeSpec.proto}
                  </span>
                </div>
                <div style={{ height: 20 }} />
                <div className="capability-row" id="src-caps">
                  {activeSpec.caps.map((cap, idx) => (
                    <span
                      key={`${activeSpec.key}-${swapRevision}-${cap}`}
                      className="cap-pill is-popping"
                      style={{ '--pill-idx': idx } as React.CSSProperties}
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              <div className="source-highlights" aria-label="站点特性亮点">
                {activeSpec.highlights.map((item, idx) => (
                  <div
                    key={item.label}
                    className="source-highlight-card reveal-stagger-child"
                    style={{ '--idx': idx } as React.CSSProperties}
                  >
                    <span className="source-highlight-label">{item.label}</span>
                    <span className="source-highlight-value">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
