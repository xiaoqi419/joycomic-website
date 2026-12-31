import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { APP_VERSION, DOWNLOAD_ASSETS, RELEASES_URL } from '../data/siteData';

export type PlatformTab = 'ios' | 'android';

interface DownloadModalProps {
  open: boolean;
  initialPlatform?: PlatformTab;
  onClose: () => void;
}

function canTransitionDisplay() {
  const el = document.createElement('div');
  el.style.cssText = 'transition-property:display;transition-behavior:allow-discrete';
  return (
    (el.style as CSSStyleDeclaration & { transitionBehavior?: string })
      .transitionBehavior === 'allow-discrete'
  );
}

function supportsTopLayerExit() {
  return canTransitionDisplay() && CSS.supports('transition-property', 'overlay');
}

export function DownloadModal({
  open,
  initialPlatform,
  onClose,
}: DownloadModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [platform, setPlatform] = useState<PlatformTab>(() =>
    initialPlatform ??
    (typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent)
      ? 'android'
      : 'ios'),
  );

  useEffect(() => {
    if (open && initialPlatform) {
      setPlatform(initialPlatform);
    }
  }, [open, initialPlatform]);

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
    window.setTimeout(finish, 320);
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
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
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

  const directUrl =
    platform === 'ios'
      ? DOWNLOAD_ASSETS.ios.url
      : DOWNLOAD_ASSETS.android.url;

  return (
    <dialog
      ref={dialogRef}
      id="download-modal"
      aria-labelledby="download-modal-title"
    >
      <div className="dialog-body">
        <div className="dialog-head">
          <div>
            <p className="section-label" style={{ marginBottom: 4 }}>
              JoyComic v{APP_VERSION}
            </p>
            <h2 id="download-modal-title" className="dialog-title">
              双端安装说明
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="关闭弹窗"
            autoFocus
            onClick={closeTopLayer}
          >
            <X size={16} strokeWidth={1.9} />
          </button>
        </div>

        <div className="dialog-tabs" role="tablist" aria-label="选择系统平台">
          <button
            type="button"
            role="tab"
            aria-selected={platform === 'ios'}
            className="dialog-tab"
            onClick={() => setPlatform('ios')}
          >
            iOS / iPadOS (IPA)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={platform === 'android'}
            className="dialog-tab"
            onClick={() => setPlatform('android')}
          >
            Android (APK)
          </button>
        </div>

        {platform === 'ios' ? (
          <ul className="install-steps">
            <li>
              <strong>1. 下载未签名 IPA 包</strong>
              获取 <code>{DOWNLOAD_ASSETS.ios.filename}</code>（{DOWNLOAD_ASSETS.ios.size}）。
            </li>
            <li>
              <strong>2. 巨魔商店或自签安装</strong>
              推荐通过 TrollStore 免签永久安装；常规设备可使用 AltStore、SideStore 或 Sideloadly 自签安装。
            </li>
            <li>
              <strong>3. 旧版无损覆盖升级</strong>
              已有老版本直接覆盖安装即可，本地书架、阅读记录与 WebDAV 设置都会完整保留。
            </li>
          </ul>
        ) : (
          <ul className="install-steps">
            <li>
              <strong>1. 下载正式签名 APK</strong>
              现代主流机型选择 <code>{DOWNLOAD_ASSETS.android.filename}</code>（{DOWNLOAD_ASSETS.android.size}）；32 位老机型可在页面或发布页下载 <code>armeabi-v7a</code> 版本。
            </li>
            <li>
              <strong>2. 允许安装未知来源应用</strong>
              系统首次安装时按提示授权即可，已原生适配 120Hz 高刷新率与全面屏手势返回。
            </li>
            <li>
              <strong>3. 固定签名方便日后更新</strong>
              包名固定为 <code>top.ojason.joycomic</code>，后续发布新版本可直接覆盖升级不丢数据。
            </li>
          </ul>
        )}

        <div className="dialog-actions">
          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <span>发布页</span>
            <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <a
            href={directUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <span>{platform === 'ios' ? '直接下载 IPA' : '直接下载 APK'}</span>
          </a>
        </div>
      </div>
    </dialog>
  );
}
