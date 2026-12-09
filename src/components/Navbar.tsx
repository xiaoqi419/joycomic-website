import { useState } from 'react';
import { ArrowUpRight, BookOpen, Moon, Sun } from 'lucide-react';

interface NavbarProps {
  onToggleTheme: () => void;
  onOpenDownload: () => void;
}

const NAV_ITEMS = [
  { href: '#sources', label: '多源聚合', mobileLabel: '多源聚合站点' },
  { href: '#media', label: '阅读与追番', mobileLabel: '漫影双栖体验' },
  { href: '#resilience', label: '离线与同步', mobileLabel: '离线下载与云同步' },
  { href: '#release', label: '2.0 亮点', mobileLabel: '2.0 全新亮点' },
];

export function Navbar({ onToggleTheme, onOpenDownload }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <div className="island-header-wrap">
        <nav className="island-nav" aria-label="主导航">
          <a className="brand-link" href="#top">
            <span className="brand-mark" aria-hidden="true">
              <BookOpen size={15} strokeWidth={1.85} />
            </span>
            <span className="brand-name">JoyComic</span>
            <span className="version-chip">2.0.0</span>
          </a>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              id="theme-toggle-btn"
              aria-label="切换浅色与深色主题"
              onClick={onToggleTheme}
            >
              <span className="theme-icon-light" aria-hidden="true">
                <Moon size={16} strokeWidth={1.7} />
              </span>
              <span className="theme-icon-dark" aria-hidden="true">
                <Sun size={16} strokeWidth={1.7} />
              </span>
            </button>

            <button type="button" className="btn-island" onClick={onOpenDownload}>
              <span>获取 2.0</span>
              <span className="btn-island-circle" aria-hidden="true">
                <ArrowUpRight size={14} strokeWidth={1.9} />
              </span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              id="mobile-menu-btn"
              aria-label="展开导航菜单"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </button>
          </div>
        </nav>
      </div>

      <div
        className={`mobile-drawer${drawerOpen ? ' open' : ''}`}
        id="mobile-drawer"
        aria-hidden={!drawerOpen}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setDrawerOpen(false)}
          >
            {item.mobileLabel}
          </a>
        ))}
        <button
          type="button"
          id="mobile-open-download"
          onClick={() => {
            setDrawerOpen(false);
            onOpenDownload();
          }}
        >
          下载 JoyComic 2.0
        </button>
      </div>
    </>
  );
}
