import {
  APP_VERSION,
  assetUrl,
  GITHUB_URL,
  LINUXDO_URL,
  RELEASES_URL,
} from '../data/siteData';

interface FooterProps {
  onOpenDownload: () => void;
}

export function Footer({ onOpenDownload }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="jc-wrap footer-inner">
        <div className="brand-anchor">
          <img
            src={assetUrl('app-icon.jpg')}
            alt=""
            width={22}
            height={22}
            className="brand-icon"
            style={{ width: 22, height: 22, borderRadius: 6 }}
          />
          <span className="brand-wordmark" style={{ fontSize: 14 }}>
            JoyComic
          </span>
          <span className="brand-version">v{APP_VERSION} · iOS &amp; Android</span>
        </div>

        <div className="footer-links">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer">
            Releases
          </a>
          <button type="button" onClick={onOpenDownload}>
            安装说明
          </button>
          <a href={LINUXDO_URL} target="_blank" rel="noopener noreferrer">
            LINUX DO
          </a>
        </div>
      </div>
    </footer>
  );
}
