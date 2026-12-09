export function ResilienceBento() {
  return (
    <section className="site-section" id="resilience">
      <div className="site-container">
        <div className="section-header reveal-on-scroll">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            ENGINEERING RESILIENCE
          </span>
          <h2 className="section-title">断网也能安心续读，换机也能原封还原。</h2>
          <p className="section-lead">
            把边界防御写入下载、PDF 导出、DNS 解析和备份同步的每一层，让复杂网络环境下依然稳如磐石。
          </p>
        </div>

        <div className="bento-grid">
          <div
            className="double-bezel bento-span-7 reveal-on-scroll"
            style={
              {
                '--reveal-delay': '0ms',
                '--entry-start': '0%',
                '--entry-end': '28%',
              } as React.CSSProperties
            }
          >
            <div className="double-bezel-core bento-inner">
              <div>
                <span className="version-chip">O(1) 文件头尾完整性校验</span>
                <h3 className="bento-title">坏页零容忍，定向补下与单章 PDF 导出</h3>
                <p className="bento-desc">
                  下载与补下前即时探测临时文件，自动识破 HTTP 200 返回的 HTML/XML、含 BOM 多字节 JSON 与纯文本错误响应，并校验 JPEG / PNG / GIF / WebP 容器结构。已落盘缺页章节自动标红提示补下，导出 PDF 遇到任意损坏页即中止报错，杜绝静默少页。
                </p>
              </div>
              <div className="check-matrix" aria-label="离线文件防呆拦截规则示例">
                <div className="check-cell">
                  <span>正常 WebP / PNG / JPEG</span>
                  <span className="status-tag">PASS · 可读</span>
                </div>
                <div className="check-cell">
                  <span>截断 JPEG / 缺尾 GIF</span>
                  <span className="status-tag status-tag--warn">拦截 · 补下</span>
                </div>
                <div className="check-cell">
                  <span>HTTP 200 HTML / JSON</span>
                  <span className="status-tag status-tag--warn">切换备用源</span>
                </div>
                <div className="check-cell">
                  <span>历史续读状态解析</span>
                  <span className="status-tag">优先本地完好</span>
                </div>
              </div>
            </div>
          </div>

          <div
            className="double-bezel bento-span-5 reveal-on-scroll"
            style={
              {
                '--reveal-delay': '110ms',
                '--entry-start': '6%',
                '--entry-end': '36%',
              } as React.CSSProperties
            }
          >
            <div className="double-bezel-core bento-inner">
              <div>
                <span className="version-chip">SQLite Schema v4 · WebDAV ZIP</span>
                <h3 className="bento-title">带分集真实身份的跨设备原子同步</h3>
                <p className="bento-desc">
                  阅读记录、漫画收藏、单图收藏与携带真实线路/集 URL 的影视进度打包同步，导入采用事务回滚机制。即使上游站源互换线路或调整分集顺序，恢复后依旧精准续播原视频。
                </p>
              </div>
              <pre className="code-console">
                <span className="tok-k">video_history</span> (schema v4){'\n'}
                {'  '}line_name: <span className="tok-s">&quot;LineB_Explicit&quot;</span>
                {'\n'}
                {'  '}episode_url: <span className="tok-s">&quot;https://cdn.../2.m3u8&quot;</span>
                {'\n'}
                {'  '}episode_name_explicit: <span className="tok-k">1</span>
              </pre>
            </div>
          </div>

          <div
            className="double-bezel bento-span-6 reveal-on-scroll"
            style={
              {
                '--reveal-delay': '180ms',
                '--entry-start': '4%',
                '--entry-end': '34%',
              } as React.CSSProperties
            }
          >
            <div className="double-bezel-core bento-inner">
              <div>
                <span className="version-chip">DoH + Differential Probe</span>
                <h3 className="bento-title">加密 DNS 与多节点自愈</h3>
                <p className="bento-desc">
                  多 DoH 服务并行解析与污染 IP 剔除，配合差分封锁探测与端点健康度评分，主域名抖动或阻断时自动切向最优备用节点，无需频繁手工换源。
                </p>
              </div>
            </div>
          </div>

          <div
            className="double-bezel bento-span-6 reveal-on-scroll"
            style={
              {
                '--reveal-delay': '260ms',
                '--entry-start': '10%',
                '--entry-end': '40%',
              } as React.CSSProperties
            }
          >
            <div className="double-bezel-core bento-inner">
              <div>
                <span className="version-chip">Privacy &amp; App Disguise</span>
                <h3 className="bento-title">生物识别锁与无痕体验</h3>
                <p className="bento-desc">
                  支持应用级伪装图标与生物识别/密码保护；下载与缓存全部纳入统一容量配额与一键清理体系，日志导出自动脱敏密钥与令牌。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
