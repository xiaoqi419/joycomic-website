import { ArrowUpRight, Download } from 'lucide-react';
import { APP_VERSION, DOWNLOAD_ASSETS, RELEASES_URL } from '../data/siteData';

interface DownloadSectionProps {
  onOpenModal: (platform: 'ios' | 'android') => void;
}

export function DownloadSection({ onOpenModal }: DownloadSectionProps) {
  const { ios, android } = DOWNLOAD_ASSETS;

  return (
    <section id="download" className="editorial-section">
      <div className="jc-wrap">
        <div className="download-head reveal-on-scroll">
          <div>
            <p className="section-label">05 / Release v{APP_VERSION}</p>
            <h2 className="section-heading">现在就开始阅读。</h2>
            <p className="section-desc">
              v{APP_VERSION} 正式上线 Android 签名安装包，并与 iOS 共用 WebDAV 同步与全套阅读体验。
            </p>
          </div>

          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <span>查看完整更新日志</span>
            <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>

        <div className="download-grid">
          {/* iOS Column */}
          <div className="download-col reveal-on-scroll">
            <div>
              <div className="download-platform-row">
                <h3 className="download-platform-name">{ios.platform}</h3>
                <span className="download-size">{ios.badge} · {ios.size}</span>
              </div>
              <p className="download-req">{ios.requirement}</p>
              <ul className="download-notes">
                {ios.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>

            <div className="download-actions">
              <a
                href={ios.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Download size={15} strokeWidth={2} aria-hidden="true" />
                <span>下载 IPA</span>
              </a>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => onOpenModal('ios')}
              >
                安装指引
              </button>
            </div>
          </div>

          {/* Android Column */}
          <div
            className="download-col reveal-on-scroll"
            style={{ ['--reveal-delay' as string]: '100ms' }}
          >
            <div>
              <div className="download-platform-row">
                <h3 className="download-platform-name">{android.platform}</h3>
                <span className="download-size">{android.badge} · {android.size}</span>
              </div>
              <p className="download-req">{android.requirement}</p>
              <ul className="download-notes">
                {android.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>

            <div className="download-actions">
              <a
                href={android.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Download size={15} strokeWidth={2} aria-hidden="true" />
                <span>下载 arm64 APK</span>
              </a>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => onOpenModal('android')}
              >
                安装指引
              </button>
              <a
                href={android.fallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="download-sub-link"
              >
                {android.fallbackLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
