// ============================================================
// JOYComic 功能特性数据 —— 集中管理，避免在各组件重复写写 (DRY)
// 数据源：项目 README 调研所得
// 禁 emoji 改 lucide icon：图标用 iconName 字段，组件渲染时映射为 lucide 组件
// ============================================================

/** 强调色，对应 Features 卡片的边框/标题色 */
export type Accent = 'pink' | 'lavender' | 'peach'

/** 功能条目 */
export interface FeatureItem {
  name: string
  desc: string
  /** 高亮条目：强调边框 */
  highlight?: boolean
}

/** 功能分组 —— Features 区卡片 */
export interface FeatureGroup {
  eyebrow: string
  eyebrowIcon: string
  title: string
  desc: string
  items: FeatureItem[]
  accent: Accent
}

/** 技术栈条目 —— "工程底座"展示 */
export interface TechStackItem {
  name: string
  tag: string
  /** lucide 图标名（运行时映射为图标组件） */
  icon: string
}

/** 安装步骤 —— Download 区卡片 */
export interface InstallStep {
  title: string
  desc: string
  icon: string
}

/** 导航项 */
export interface NavLink {
  label: string
  href: string
}

/** 项目基础信息 */
export interface SiteMeta {
  name: string
  tagline: string
  author: string
  github: string
  downloadUrl: string
}

// 功能模块卡片 —— 用于 Features 区与可能的详情锚点
export const featureGroups: FeatureGroup[] = [
  {
    eyebrow: '双源聚合',
    eyebrowIcon: 'Library',
    title: '一个 App 逛两个世界',
    desc: '聚合 JMComic（禁漫天堂）与 Pica（哔咔漫画）双源，统一浏览/搜索/收藏，无需在多个 App 间切换。',
    items: [
      { name: 'JMComic 源', desc: '分类浏览、搜索、周榜、热门标签、小说（部分支持）' },
      { name: 'Pica 源', desc: '分类浏览、搜索、创作者筛选、收藏、喜欢、评论' },
      { name: '双源并行搜索', desc: '一次输入，两个源的结果同时展示', highlight: true },
    ],
    accent: 'pink',
  },
  {
    eyebrow: '阅读体验',
    eyebrowIcon: 'BookOpen',
    title: '为长篇追更而生的阅读器',
    desc: '从竖滑连滚到仿真翻页，从图片去混淆到预加载，每个细节都在守护沉浸感。',
    items: [
      { name: '竖滑模式', desc: '连续滚动，自适应图片高度' },
      { name: '分页模式', desc: '左右翻页，仿真书感' },
      { name: '布局切换', desc: '图片自适应宽度/高度/全屏' },
      { name: '阅读进度', desc: '自动记录，继续阅读一跳即达', highlight: true },
      { name: '图片去混淆', desc: '自动解密 JMComic 加密图片' },
      { name: '预加载', desc: '提前加载相邻章节，告别等待' },
    ],
    accent: 'lavender',
  },
  {
    eyebrow: '搜索系统',
    eyebrowIcon: 'Search',
    title: '想怎么搜就怎么搜',
    desc: '双源并行 + 布尔逻辑 + 以图搜图，把"找不到"变成"一下就找到"。',
    items: [
      { name: '双源并行搜索', desc: 'JM + Pica 同时搜索' },
      { name: '分类筛选', desc: '按源/类型过滤结果' },
      { name: '布尔搜索', desc: '+ 包含 / - 排除 / " 精确匹配' },
      { name: '排序', desc: '最多点击 / 最新发布 / 最多喜欢' },
      { name: '搜索历史', desc: '本地持久化，复盘检索路径' },
      { name: '以图搜图', desc: 'SauceNAO API + soutubot WebView', highlight: true },
    ],
    accent: 'peach',
  },
  {
    eyebrow: '下载 · 收藏 · 评论',
    eyebrowIcon: 'Archive',
    title: '离线追更的全套装备',
    desc: '单话或全本下载、收藏夹管理、双源同步、社区评论，追更体验闭环。',
    items: [
      { name: '单话/全本下载', desc: '下载当前章节或一键整本漫画', highlight: true },
      { name: '下载位置可选', desc: '图库 / 应用文件夹自选' },
      { name: '收藏夹管理', desc: '创建/重命名/删除文件夹，移动漫画' },
      { name: '阅读历史', desc: '自动记录，跳回上次进度' },
      { name: 'JM 收藏同步', desc: '同步 JMComic 在线收藏' },
      { name: 'Pica 收藏同步', desc: '同步 Pica 收藏/喜欢' },
      { name: '评论系统', desc: '查看/发送/回复/点赞，无限滚动加载' },
    ],
    accent: 'pink',
  },
  {
    eyebrow: '影视 & 更多',
    eyebrowIcon: 'Film',
    title: '不止漫画',
    desc: '内置影视模块、深色主题、Moti 动效、自动更新检测与多语言国际化。',
    items: [
      { name: '影视模块', desc: '视频浏览/搜索/内置播放器' },
      { name: '深色主题', desc: 'Material 3 设计，全程深色', highlight: true },
      { name: 'Moti 动画', desc: '入场/列表/交互全链路动效' },
      { name: '自动更新', desc: 'GitHub Releases 检测新版本' },
      { name: '国际化', desc: '中文 / 日文 / 英文三语' },
      { name: '公告博客', desc: '浏览官方公告' },
    ],
    accent: 'lavender',
  },
]

// 技术栈 —— 用于 Features 末尾的"工程底座"展示，icon 为 lucide 图标名
export const techStack: TechStackItem[] = [
  { name: 'React Native', tag: 'Expo SDK 54', icon: 'Atom' },
  { name: 'TypeScript', tag: '类型安全', icon: 'SquareCode' },
  { name: 'Zustand', tag: '状态管理', icon: 'Boxes' },
  { name: 'Moti', tag: 'Reanimated 4 动画', icon: 'Sparkles' },
  { name: 'Flash List', tag: '列表性能', icon: 'Zap' },
  { name: 'expo-image', tag: '图片加载', icon: 'Image' },
  { name: 'i18next', tag: '中英日三语', icon: 'Languages' },
  { name: 'SQLite + AsyncStorage', tag: '本地存储', icon: 'Database' },
]

// 安装步骤 —— 用于 Download 区，icon 为 lucide 图标名
export const installSteps: InstallStep[] = [
  { title: '下载 IPA', desc: '从 GitHub Releases 下载最新 .ipa 构建包', icon: 'Download' },
  { title: '自签安装', desc: '使用 AltStore / SideStore / Sideloadly / TrollStore 自签', icon: 'PenLine' },
  { title: '开始追更', desc: '打开 JOYComic，添加双源，开始统一阅读之旅', icon: 'PawPrint' },
]

// 导航项 —— 集中管理，导航与页脚共用 (DRY)
export const navLinks: NavLink[] = [
  { label: '功能特性', href: '#features' },
  { label: '截图预览', href: '#screenshots' },
  { label: '下载安装', href: '#download' },
  { label: '技术栈', href: '#tech' },
  { label: '联系我们', href: '#contact' },
]

// 项目基础信息
export const siteMeta: SiteMeta = {
  name: 'JOYComic',
  tagline: '聚合 JMComic + Pica 双源的 iOS 漫画阅读器',
  author: 'xiaoqi419',
  github: 'https://github.com/xiaoqi419/joycomic-ios',
  // 下载链接占位，主人可替换为实际 GitHub Releases 地址
  downloadUrl: 'https://github.com/xiaoqi419/joycomic-ios/releases',
}
