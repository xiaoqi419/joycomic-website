import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  APP_VERSION,
  GITHUB_URL,
  HERO_SHOWCASE,
  type HeroViewKey,
} from '../data/siteData';

interface HeroSectionProps {
  onOpenDownload: () => void;
}

export function HeroSection({ onOpenDownload }: HeroSectionProps) {
  const [activeKey, setActiveKey] = useState<HeroViewKey>('home');
  const activeItem =
    HERO_SHOWCASE.find((item) => item.key === activeKey) ?? HERO_SHOWCASE[0];

  return (
    <section className="hero-band" aria-label="JoyComic 2.1 产品概览">
      <div className="jc-wrap hero-layout">
        <div>
          <div className="hero-kicker">
            <span className="hero-kicker-dot" aria-hidden="true" />
            <span>JoyComic {APP_VERSION} · iOS &amp; Android</span>
          </div>

          <h1 className="hero-heading">
            <span className="hero-heading-line">
              <span>多源聚流，</span>
            </span>
            <span className="hero-heading-line">
              <span className="hero-heading-accent">双端尽览。</span>
            </span>
          </h1>

          <p className="hero-copy">
            内置 6 大主流漫画源与自定义扩展站点，把沉浸追漫与 1080P 高清看番装进同一款轻快客户端。
          </p>

          <div className="hero-actions">
            <a href="#download" className="btn-primary">
              <span>下载 v{APP_VERSION}</span>
              <ArrowDown size={15} strokeWidth={2} aria-hidden="true" />
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <span>GitHub</span>
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          <p className="hero-footnote">
            免费开源 · 支持 iOS (IPA) 与 Android (正式签名 APK) ·{' '}
            <button
              type="button"
              className="hero-inline-link"
              onClick={onOpenDownload}
            >
              查看安装说明
            </button>
          </p>
        </div>

        <div className="hero-visual-col">
          <div className="hero-studio-stage">
            {HERO_SHOWCASE.map((item) => {
              const isPrimary = item.key === activeKey;
              return (
                <div
                  key={item.key}
                  data-role={isPrimary ? 'primary' : 'secondary'}
                  className="hero-phone-slot"
                  onClick={!isPrimary ? () => setActiveKey(item.key) : undefined}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={768}
                    height={1376}
                    fetchPriority={isPrimary ? 'high' : 'auto'}
                    loading="eager"
                    className="hero-phone-img"
                  />
                </div>
              );
            })}
          </div>

          <div className="hero-stage-controls">
            <div
              className="hero-stage-tabs"
              role="tablist"
              aria-label="预览客户端界面"
            >
              {HERO_SHOWCASE.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={item.key === activeKey}
                  className="hero-stage-tab"
                  onClick={() => setActiveKey(item.key)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="hero-stage-caption">{activeItem.caption}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
