# JoyComic 2.0 官方网站

面向 **JoyComic 2.0.0 (Build 4)** 的独立官方网站工程（React 19 + TypeScript + Vite + Tailwind CSS v4），与主应用仓库 `e:\joycomic\joycomic` 完全隔离维护。

## 核心展示内容

- **多源阅读枢纽**：6 大内置漫画源（`picacg`、`jm`、`eh`、`hitomi`、`htmanga`、`nhentai`）+ 声明式 JSON 规则引擎（`DeclarativeRuleSourceAdapter`）+ MacCMS v10 / JM 影视管线。
- **实机硬件舞台**：支持 `多源首页` / `作品详情` / `ReaderV2` / `影视硬解` 四态切换，包含共享胶囊指示器、3D 指针俯仰倾斜、高光反射以及 9:19 至 16:9 横屏硬解平滑形变。
- **ReaderV2 & MediaKit 双引擎实验室**：实机对比展示漫画 3 页窗口预载调度、首帧解码熔断与 MediaKit 硬件解码复用遥测状态。
- **离线防呆与同步体系**：O(1) 图像容器头尾校验、HTML/JSON/纯文本假图拦截、SQLite Schema v4 WebDAV 原子备份与 DoH 多节点自愈。
- **GPU 合成级动画与可访问性**：顶部滚动阅读进度条（`animation-timeline: scroll()` + `rAF` 降级）、Hero 遮罩上浮编排、分段交错入场、`prefers-color-scheme` 无闪烁浅深主题切换及 `@starting-style` + `transition-behavior: allow-discrete` 原生 `<dialog>` 出入场动画。

## 本地开发命令

```bash
npm install
npm run dev      # 启动本地开发服务器 (http://localhost:5173)
npm run build    # 构建生产包到 dist/
npm run preview  # 本地预览生产构建结果
```
