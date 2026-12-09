import { Fragment, useRef, useState } from 'react';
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
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            MULTI-SOURCE PLATFORM
          </span>
          <h2 className="section-title">不只是双源，而是完整的扩展阅读枢纽。</h2>
          <p className="section-lead">
            通过统一的源适配器协议与声明式 JSON 规则引擎，内置六大主流漫画源与双引擎高清影视管线在同一套搜索、收藏与离线体系中无缝协作。
          </p>
        </div>

        <div className="double-bezel reveal-on-scroll">
          <div className="double-bezel-core source-studio-core">
            <div className="source-rail" role="tablist" aria-label="内置与扩展源选择">
              <div className="source-rail-label">核心内置适配器</div>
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

              <pre className="code-console" id="src-code">
                {activeSpec.codeLines.map((line, i) => (
                  <Fragment key={i}>
                    {i > 0 && '\n'}
                    {line.kind === 'comment' && <span className="tok-c">{line.comment}</span>}
                    {line.kind === 'kv' && (
                      <>
                        <span className="tok-k">{line.key}</span>
                        {': '}
                        <span className="tok-s">{line.value}</span>
                      </>
                    )}
                    {line.kind === 'raw' && line.raw}
                  </Fragment>
                ))}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
