# JOYComic 官网 ✨

> 聚合 JMComic + Pica 双源的 iOS 漫画阅读器 · 官网

为 [JOYComic iOS App](https://github.com/xiaoqi419/joycomic-ios) 打造的产品展示官网，**猫娘工程师风**调性：白 + 粉柔色、圆润字体、可爱元素、猫咪点缀。

## 技术栈

- **React 19** + **Vite 5** (SPA)
- **React Router 6** (单页 + /contact 独立路由)
- **Framer Motion** (滚动入场/交互动画)
- 纯 CSS 变量主题系统，无 UI 框架依赖（轻量，KISS）

## 目录结构

```
src/
├── main.jsx                # 入口
├── App.jsx                 # 路由布局
├── styles/
│   ├── theme.css           # 主题 token（猫娘工程师风配色）
│   └── global.css          # 全局样式 + reset
├── data/features.js        # 功能/技术栈/导航数据集中管理 (DRY)
├── hooks/useInView.js      # 滚动入场动画 hook
├── components/
│   ├── Navbar.jsx          # 滚动渐变 + 移动端汉堡菜单
│   ├── Footer.jsx          # 版权/链接/免责声明
│   └── ui/
│       ├── Section.jsx
│       ├── SectionHeader.jsx
│       └── PhoneMockup.jsx # 纯 CSS iPhone 阅读界面模拟
└── sections/
    ├── Hero.jsx            # 首屏 + 双 CTA + 手机预览
    ├── Features.jsx        # 功能分组卡片 + 技术栈徽章
    ├── Screenshots.jsx     # 视图切换轮播
    ├── Download.jsx        # 三步安装说明
    └── Contact.jsx         # 联系表单(前端校验+反馈态)
```

## 开发

```bash
npm install      # 安装依赖
npm run dev      # 开发预览 (http://localhost:5173)
npm run build    # 生产构建 (输出到 dist/)
npm run preview  # 预览构建产物
```

## 待主人补充

- **真实截图**：README 标注"截图待添加"，当前用 `PhoneMockup` 占位。补图后放到 `public/` 并在 `Screenshots.jsx` 替换。
- **下载链接**：`src/data/features.js` 的 `siteMeta.downloadUrl` 目前指向 GitHub Releases，按需替换。
- **表单对接**：`Contact.jsx` 当前为前端模拟提交。如需真实接收，对接 Formspree/Web3Forms 或自建后端。
- **域名**：`index.html` 与 `sitemap.xml` 中 `https://joycomic.app/` 为占位，部署时替换为真实域名。

## 设计原则

遵循 KISS / YAGNI / DRY / SOLID — 数据集中管理、组件单一职责、样式通过 CSS 变量统一、过度的未来特性不做预留。
