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
            <span className="version-chip">v2.0.0 · Build 4</span>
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
            <strong>1. 从 GitHub Releases 获取最新版 IPA</strong>
            前往官方仓库 <code style={{ fontFamily: 'var(--font-mono)' }}>xiaoqi419/JoyComic/releases</code> 下载{' '}
            <code style={{ fontFamily: 'var(--font-mono)' }}>JoyComic-v2.0.0+4-ios.ipa</code>。
          </li>
          <li>
            <strong>2. 签名安装工具</strong>
            推荐使用 TrollStore（巨魔永久签）直接安装；非巨魔设备可通过 AltStore、SideStore 或 Sideloadly 进行自签安装。
          </li>
          <li>
            <strong>3. 旧版本数据迁移</strong>
            Build 4 支持直接覆盖安装并无损将本地阅读与播放数据库从{' '}
            <code style={{ fontFamily: 'var(--font-mono)' }}>v3</code> 自动升级至{' '}
            <code style={{ fontFamily: 'var(--font-mono)' }}>v4</code>，WebDAV 旧备份亦可直接导入恢复。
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
            <span>前往 Releases</span>
            <span className="btn-island-circle" aria-hidden="true">
              <ArrowUpRight size={14} strokeWidth={1.9} />
            </span>
          </a>
        </div>
      </div>
    </dialog>
  );
}
