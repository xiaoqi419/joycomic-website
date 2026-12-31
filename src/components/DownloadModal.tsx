import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { RELEASES_URL } from '../data/siteData';

type PlatformTab = 'android' | 'ios';

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
}

function canTransitionDisplay() {
  const el = document.createElement('div');
  el.style.cssText = 'transition-property:display;transition-behavior:allow-discrete';
  return (el.style as CSSStyleDeclaration & { transitionBehavior?: string }).transitionBehavior === 'allow-discrete';
}

function supportsTopLayerExit() {
  return canTransitionDisplay() && CSS.supports('transition-property', 'overlay');
}

export function DownloadModal({ open, onClose }: DownloadModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [platform, setPlatform] = useState<PlatformTab>(() =>
    typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent) ? 'android' : 'ios',
  );

  const closeTopLayer = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (supportsTopLayerExit() || reduced) {
      dialog.close();
      return;
    }
    if (dialog.hasAttribute('data-closing')) return;
    dialog.setAttribute('data-closing', '');
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      dialog.removeAttribute('data-closing');
      if (dialog.open) dialog.close();
    };
    dialog.addEventListener('transitionend', finish, { once: true });
    window.setTimeout(finish, 360);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.setAttribute('closedby', 'any');
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      closeTopLayer();
    }
  }, [open, closeTopLayer]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.removeAttribute('data-closing');
      onClose();
    };

    const handleCancel = (e: Event) => {
      if (!supportsTopLayerExit()) {
        e.preventDefault();
        closeTopLayer();
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('cancel', handleCancel);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) closeTopLayer();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('cancel', handleCancel);
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('cancel', handleCancel);
    };
  }, [closeTopLayer, onClose]);

  return (
    <dialog
      ref={dialogRef}
      id="download-modal"
      aria-labelledby="download-modal-title"
    >
      <div className="dialog-body">
        <div className="dialog-head">
          <div>
            <span className="version-chip">JoyComic 2.1.0 · iOS &amp; Android</span>
            <h1 id="download-modal-title" style={{ marginTop: 8 }}>
              安装 JoyComic 2.1
            </h1>
          </div>
          <button
            type="button"
            className="close-btn"
            aria-label="关闭弹窗"
            autoFocus
            onClick={closeTopLayer}
          >
            <X size={16} strokeWidth={1.9} />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="选择系统平台"
          style={{
            display: 'inline-flex',
            gap: 6,
            padding: 4,
            borderRadius: 999,
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border-hairline)',
            marginBottom: 16,
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={platform === 'ios'}
            onClick={() => setPlatform('ios')}
            style={{
              padding: '7px 16px',
              borderRadius: 999,
              border: 'none',
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: 600,
              background: platform === 'ios' ? 'var(--accent)' : 'transparent',
              color: platform === 'ios' ? '#ffffff' : 'var(--text-secondary)',
              transition: 'background 160ms ease, color 160ms ease',
            }}
          >
            iOS / iPadOS (IPA)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={platform === 'android'}
            onClick={() => setPlatform('android')}
            style={{
              padding: '7px 16px',
              borderRadius: 999,
              border: 'none',
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: 600,
              background: platform === 'android' ? 'var(--accent)' : 'transparent',
              color: platform === 'android' ? '#ffffff' : 'var(--text-secondary)',
              transition: 'background 160ms ease, color 160ms ease',
            }}
          >
            Android (APK)
          </button>
        </div>

        {platform === 'android' ? (
          <ul className="install-steps">
            <li>
              <strong>1. 下载正式签名 APK</strong>
              现代主流安卓手机推荐下载 <code style={{ fontFamily: 'var(--font-mono)' }}>joycomic-v2.1.0-arm64-v8a-signed.apk</code>（老旧 32 位机型提供 <code style={{ fontFamily: 'var(--font-mono)' }}>armeabi-v7a</code> 备用包）。
            </li>
            <li>
              <strong>2. 直接安装，原生适配高刷全面屏</strong>
              支持 120Hz 高刷新率、Edge-to-Edge 全面屏手势、自适应圆角图标与安卓返回键逻辑。
            </li>
            <li>
              <strong>3. 固定签名，后续无损覆盖升级</strong>
              采用固定包名 <code style={{ fontFamily: 'var(--font-mono)' }}>top.ojason.joycomic</code> 与正式发布签名，后续版本可直接覆盖更新，不丢本地收藏与历史。
            </li>
          </ul>
        ) : (
          <ul className="install-steps">
            <li>
              <strong>1. 从发布页获取最新版 IPA</strong>
              前往官方 GitHub Releases 页面下载最新版 <code style={{ fontFamily: 'var(--font-mono)' }}>joycomic-unsigned.ipa</code>（约 25 MB）。
            </li>
            <li>
              <strong>2. 安装到 iPhone 或 iPad</strong>
              支持 TrollStore（巨魔商店）免签永久安装，也可通过 AltStore、SideStore 或 Sideloadly 进行常规自签安装。
            </li>
            <li>
              <strong>3. 老用户无缝升级</strong>
              已有旧版用户可直接覆盖安装，原有书架收藏、阅读记录与 WebDAV 云端备份均可直接继承使用。
            </li>
          </ul>
        )}

        <div className="dialog-actions">
          <button
            type="button"
            className="btn-island btn-island--ghost"
            style={{ minHeight: 44, fontSize: 14 }}
            onClick={closeTopLayer}
          >
            关闭
          </button>
          <a
            className="btn-island btn-island--hero"
            style={{ minHeight: 44, fontSize: 14 }}
            href={RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>前往下载页</span>
            <span className="btn-island-circle" aria-hidden="true">
              <ArrowUpRight size={14} strokeWidth={1.9} />
            </span>
          </a>
        </div>
      </div>
    </dialog>
  );
}
