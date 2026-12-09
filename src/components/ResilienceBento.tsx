export function ResilienceBento() {
  return (
    <section className="site-section" id="resilience">
      <div className="site-container">
        <div className="section-header reveal-on-scroll">
          <span
            className="eyebrow reveal-stagger-child"
            style={{ '--idx': 0 } as React.CSSProperties}
          >
            <span className="eyebrow-dot" />
            离线与云同步
          </span>
          <h2
            className="section-title reveal-stagger-child"
            style={{ '--idx': 1 } as React.CSSProperties}
          >
            断网也能安心续读，换机也能原封还原。
          </h2>
          <p
            className="section-lead reveal-stagger-child"
            style={{ '--idx': 2 } as React.CSSProperties}
          >
            把下载保存、PDF 分享、线路切换与跨设备云备份做得可靠省心，随时随地想看就看。
          </p>
        </div>

        <div className="bento-grid">
          <div
            className="double-bezel bento-span-7 reveal-on-scroll"
            style={{ '--reveal-delay': '0ms' } as React.CSSProperties}
          >
            <div className="double-bezel-core bento-inner">
              <div>
                <span className="version-chip">离线下载与导出</span>
                <h3 className="bento-title">下载防缺页，支持整章导出 PDF</h3>
                <p className="bento-desc">
                  保存章节时会自动检查每张图片的完整度，遇到加载残缺或裂图立即拦截并提示一键补全；喜欢的章节还可以完整打包导出 PDF，方便收藏或传输给好友。
                </p>
              </div>
              <div className="check-matrix" aria-label="离线保护体验示例">
                <div
                  className="check-cell reveal-stagger-child"
                  style={{ '--idx': 0 } as React.CSSProperties}
                >
                  <span>常规高清漫画页</span>
                  <span className="status-tag">清晰可读</span>
                </div>
                <div
                  className="check-cell reveal-stagger-child"
                  style={{ '--idx': 1 } as React.CSSProperties}
                >
                  <span>偶发裂图或加载不全</span>
                  <span className="status-tag status-tag--warn">自动重下</span>
                </div>
                <div
                  className="check-cell reveal-stagger-child"
                  style={{ '--idx': 2 } as React.CSSProperties}
                >
                  <span>已下载章节缺页</span>
                  <span className="status-tag status-tag--warn">一键补全</span>
                </div>
                <div
                  className="check-cell reveal-stagger-child"
                  style={{ '--idx': 3 } as React.CSSProperties}
                >
                  <span>无网络环境续读</span>
                  <span className="status-tag">直读本地</span>
                </div>
              </div>
            </div>
          </div>

          <div
            className="double-bezel bento-span-5 reveal-on-scroll"
            style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
          >
            <div className="double-bezel-core bento-inner">
              <div>
                <span className="version-chip">WebDAV 云端备份</span>
                <h3 className="bento-title">书架、收藏与追番进度跨设备同步</h3>
                <p className="bento-desc">
                  阅读历史、漫画收藏夹、单图精选与追番播放点全部支持打包备份至你的 WebDAV 网盘，重装或换新设备一键恢复，原进度精准接上。
                </p>
              </div>
              <div className="sync-preview-list" aria-label="云同步内容示例">
                <div
                  className="sync-preview-row reveal-stagger-child"
                  style={{ '--idx': 0 } as React.CSSProperties}
                >
                  <span>漫画书架与阅读进度</span>
                  <span className="status-tag">已同步</span>
                </div>
                <div
                  className="sync-preview-row reveal-stagger-child"
                  style={{ '--idx': 1 } as React.CSSProperties}
                >
                  <span>单图收藏与分类标签</span>
                  <span className="status-tag">已同步</span>
                </div>
                <div
                  className="sync-preview-row reveal-stagger-child"
                  style={{ '--idx': 2 } as React.CSSProperties}
                >
                  <span>追番历史与精准续播点</span>
                  <span className="status-tag">已同步</span>
                </div>
              </div>
            </div>
          </div>

          <div
            className="double-bezel bento-span-6 reveal-on-scroll"
            style={{ '--reveal-delay': '200ms' } as React.CSSProperties}
          >
            <div className="double-bezel-core bento-inner">
              <div>
                <span className="version-chip">智能选线</span>
                <h3 className="bento-title">加密解析与多线路自动切源</h3>
                <p className="bento-desc">
                  自动测速并挑选稳定可用的线路与访问节点；遇到主线路拥堵或波动时无感切换至备用节点，免去频繁手动换地址的烦恼。
                </p>
              </div>
            </div>
          </div>

          <div
            className="double-bezel bento-span-6 reveal-on-scroll"
            style={{ '--reveal-delay': '320ms' } as React.CSSProperties}
          >
            <div className="double-bezel-core bento-inner">
              <div>
                <span className="version-chip">隐私保护</span>
                <h3 className="bento-title">面容 / 密码锁与桌面伪装图标</h3>
                <p className="bento-desc">
                  支持 Face ID / Touch ID 应用锁以及多种桌面伪装图标；缓存空间一目了然，随时一键释放存储空间。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
