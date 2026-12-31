import { Moon, Sun } from 'lucide-react';
import { APP_VERSION, assetUrl } from '../data/siteData';

interface NavbarProps {
  onToggleTheme: () => void;
  onOpenDownload: () => void;
}

export function Navbar({ onToggleTheme, onOpenDownload }: NavbarProps) {
  return (
    <header className="site-header">
      <div className="jc-wrap site-header-inner">
        <a href="#top" className="brand-anchor" aria-label="JoyComic 首页">
          <img
            src={assetUrl('app-icon.jpg')}
            alt=""
            width={28}
            height={28}
            className="brand-icon"
          />
          <span className="brand-wordmark">JoyComic</span>
          <span className="brand-version">v{APP_VERSION}</span>
        </a>

        <nav className="header-nav" aria-label="页面导航">
          <a href="#sources">多源聚合</a>
          <a href="#cinema">漫影体验</a>
          <a href="#capabilities">离线同步</a>
          <a href="#download">双端下载</a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label="切换浅色或深色主题"
            onClick={onToggleTheme}
          >
            <span className="theme-icon-light" aria-hidden="true">
              <Moon size={16} strokeWidth={1.8} />
            </span>
            <span className="theme-icon-dark" aria-hidden="true">
              <Sun size={16} strokeWidth={1.8} />
            </span>
          </button>

          <button
            type="button"
            className="btn-primary btn-primary--sm"
            onClick={onOpenDownload}
          >
            获取 2.1
          </button>
        </div>
      </div>
    </header>
  );
}
