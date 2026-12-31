import { useState } from 'react';
import { SOURCE_ITEMS, type SourceKey } from '../data/siteData';

export function SourceIndexSection() {
  const [selected, setSelected] = useState<SourceKey>('picacg');
  const active = SOURCE_ITEMS.find((s) => s.key === selected) ?? SOURCE_ITEMS[0];

  return (
    <section id="sources" className="editorial-section">
      <div className="jc-wrap">
        <div className="reveal-on-scroll">
          <p className="section-label">01 / Multi-Source</p>
          <h2 className="section-heading">6 大内置源，再加自由扩展。</h2>
          <p className="section-desc">
            不必在十几个网站与客户端之间来回切换。统一搜索、统一书架、统一阅读习惯，把想看的内容收在一起。
          </p>
        </div>

        <div className="source-grid reveal-on-scroll" style={{ ['--reveal-delay' as string]: '90ms' }}>
          <div className="source-rail" role="tablist" aria-label="支持的漫画与动漫源">
            {SOURCE_ITEMS.map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={item.key === selected}
                className="source-rail-btn"
                onClick={() => setSelected(item.key)}
              >
                <span className="source-rail-left">
                  <span className="source-rail-idx">{item.index}</span>
                  <span className="source-rail-name">{item.name}</span>
                </span>
                <span className="source-rail-kind">{item.kind}</span>
              </button>
            ))}
          </div>

          <div className="source-detail" role="tabpanel" aria-live="polite">
            <div key={active.key} className="source-detail-body">
              <h3 className="source-detail-title">{active.title}</h3>
              <p className="source-detail-summary">{active.summary}</p>

              <ul className="source-caps-row">
                {active.highlights.map((cap) => (
                  <li key={cap}>
                    <span className="source-cap-dot" aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <dl className="source-spec-list">
                {active.rows.map((row) => (
                  <div key={row.label} className="source-spec-row">
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
