import { CORE_CAPABILITIES } from '../data/siteData';

export function CapabilitiesStrip() {
  return (
    <section id="capabilities" className="editorial-section">
      <div className="jc-wrap">
        <div className="reveal-on-scroll">
          <p className="section-label">04 / Offline &amp; Sync</p>
          <h2 className="section-heading">离网能看，换机不丢。</h2>
          <p className="section-desc">
            把琐碎的缓存管理、归档导出和跨设备备份做得悄无声息，随时随地拿起手机就能接着上次那一页看。
          </p>
        </div>

        <div className="cap-grid">
          {CORE_CAPABILITIES.map((item, idx) => (
            <article
              key={item.index}
              className="cap-col reveal-on-scroll"
              style={{ ['--reveal-delay' as string]: `${idx * 90}ms` }}
            >
              <span className="cap-index">{item.index}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
