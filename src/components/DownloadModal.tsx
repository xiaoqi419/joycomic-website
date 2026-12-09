import { useCallback, useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { RELEASES_URL } from '../data/siteData';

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
            <span className="version-chip">JoyComic 2.0 · iOS</span>
            <h1 id="download-modal-title" style={{ marginTop: 8 }}>
              安装 JoyComic 2.0 for iOS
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

        <ul className="install-steps">
          <li>
            <strong>1. 从发布页获取最新版 IPA</strong>
            前往官方 GitHub Releases 页面下载最新版 <code style={{ fontFamily: 'var(--font-mono)' }}>JoyComic 2.0 IPA</code> 安装包。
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
