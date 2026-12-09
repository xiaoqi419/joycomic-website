# JoyComic 2.0 官方网站

- **线上地址**：https://joycomic.ojason.top

面向 **JoyComic 2.0** 的独立官方网站工程（React 19 + TypeScript + Vite + Tailwind CSS v4），与主应用仓库 `e:\joycomic\joycomic` 隔离维护。

## 核心内容亮点

- **多源聚合**：覆盖哔咔漫画、禁漫天堂 (JM)、E-Hentai / ExHentai、Hitomi.la、绅士漫画、nHentai 6 大站源，并支持一键导入自定义扩展源。
- **实机硬件舞台**：支持 `多源首页` / `作品详情` / `沉浸阅读` / `高清追番` 四态切换，包含共享胶囊指示器、3D 指针倾斜高光及竖屏 `9:19` 至横屏 `16:9` 平滑形变。
- **漫影双栖**：智能预载与异常图自动重拉，支持条漫、日漫与双页跨屏模式，兼顾 1080P 高清动漫直放与换线/切清晰度无缝续播。
- **离线与云同步**：支持离线下载防缺页检查、整章导出 PDF、WebDAV 跨设备云端备份、多线路智能择优以及面容/密码隐私锁。

## 本地开发命令

```bash
npm install
npm run dev      # 启动本地开发服务器 (http://localhost:5173)
npm run build    # 构建生产包到 dist/
npm run preview  # 本地预览生产构建结果
```
