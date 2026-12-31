export type StageKey = 'home' | 'detail' | 'reader' | 'video';

export const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export interface HeroStage {
  key: StageKey;
  tabLabel: string;
  src: string;
  alt: string;
  orientation: 'portrait' | 'landscape';
  title: string;
  sub: string;
  tag: string;
}

export const HERO_STAGES: HeroStage[] = [
  {
    key: 'home',
    tabLabel: '多源首页',
    src: assetUrl('mockups/home-light.jpg'),
    alt: 'JoyComic 2.0 iOS 液态玻璃首页预览',
    orientation: 'portrait',
    title: '01 · 焕新液态玻璃首页',
    sub: '多源精选书架、热门榜单与底部悬浮胶囊导航',
    tag: '全新 2.0',
  },
  {
    key: 'detail',
    tabLabel: '作品详情',
    src: assetUrl('mockups/detail-light.jpg'),
    alt: 'JoyComic 2.0 漫画详情页与章节选集展示',
    orientation: 'portrait',
    title: '02 · 作品详情与极速续读',
    sub: '完整简介、最近更新章节与断点位置一键直达',
    tag: '作品详情',
  },
  {
    key: 'reader',
    tabLabel: '沉浸阅读',
    src: assetUrl('mockups/reader-dark.jpg'),
    alt: 'JoyComic 2.0 沉浸阅读悬浮控制栏展示',
    orientation: 'portrait',
    title: '03 · 沉浸式漫画阅读器',
    sub: '条漫、日漫与双页模式随心切换，单页原图也能精准收藏',
    tag: '沉浸阅读',
  },
  {
    key: 'video',
    tabLabel: '高清追番',
    src: assetUrl('mockups/video-landscape.jpg'),
    alt: 'JoyComic 2.0 横屏高清动漫播放器展示',
    orientation: 'landscape',
    title: '04 · 原生高清动漫追番',
    sub: '1080P 清晰度自由切换、多线路流畅直放与无缝续播',
    tag: '高清影视',
  },
];

export type SourceKey =
  | 'picacg'
  | 'jm'
  | 'eh'
  | 'hitomi'
  | 'htmanga'
  | 'nhentai'
  | 'rule';

export interface SourceHighlight {
  label: string;
  value: string;
}

export interface SourceSpec {
  key: SourceKey;
  railName: string;
  railKey: string;
  badge: string;
  title: string;
  desc: string;
  proto: string;
  caps: string[];
  highlights: SourceHighlight[];
}

export const SOURCE_SPECS: SourceSpec[] = [
  {
    key: 'picacg',
    railName: '哔咔漫画 + 动漫',
    railKey: '漫画 + 动漫',
    badge: '漫 + 影',
    title: '哔咔漫画 + 哔咔动漫',
    desc: '同时覆盖海量漫画连载与热门番剧视频，内置多条高速图床与视频路线，高峰期自动优选最快节点，追漫看番一个入口搞定。',
    proto: '内置主源',
    caps: ['漫画动漫双通道', '多线路智能择优', '同名分集精准匹配', '断线自动换线'],
    highlights: [
      { label: '内容覆盖', value: '全站漫画连载与动漫影视资源' },
      { label: '核心体验', value: '自动优选流畅线路，加载更稳' },
      { label: '贴心细节', value: '换线继续播放当前一集，不串集' },
    ],
  },
  {
    key: 'jm',
    railName: '禁漫天堂 (JM)',
    railKey: '热门双栖',
    badge: '漫 + 影',
    title: '禁漫天堂 (JM) 漫画与动漫',
    desc: '全面适配最新漫画目录与视频板块，打开即自动还原完整画幅，内置多组备用入口自动切换，省去反复找地址的麻烦。',
    proto: '多线路支持',
    caps: ['竖图自动完整还原', '多入口自动切换', '原画级高清视频', '收藏记录跨端同步'],
    highlights: [
      { label: '内容覆盖', value: '全站热门本子、每周新作与影视' },
      { label: '核心体验', value: '原图无损显示，清晰细腻不裁切' },
      { label: '贴心细节', value: '视频原画直放，拖动进度不卡顿' },
    ],
  },
  {
    key: 'eh',
    railName: 'E-Hentai / ExHentai',
    railKey: '海量画廊',
    badge: '画廊',
    title: 'E-Hentai / ExHentai 表里站画廊',
    desc: '直观浏览热门、最新上传与全站排行榜单，支持登录个人账号开启里站画廊，配合精细标签搜索迅速找到心仪作品。',
    proto: '表里站画廊',
    caps: ['热门与榜单直达', '支持个人里站通行', '标签快速检索', '高清大图顺滑加载'],
    highlights: [
      { label: '内容覆盖', value: '热门榜单、分类浏览与全量画廊' },
      { label: '核心体验', value: '一键登录即可畅享完整里站内容' },
      { label: '贴心细节', value: '支持超清大图按需载入，节省流量' },
    ],
  },
  {
    key: 'hitomi',
    railName: 'Hitomi.la',
    railKey: '高速图库',
    badge: '极速图库',
    title: 'Hitomi.la 极速高清图库',
    desc: '支持中文、日文与英文多语种作品筛选，图库打开即读、翻页响应迅速，配合智能预加载让高清长篇一气呵成。',
    proto: '极速图库',
    caps: ['多语言精确分流', '翻页秒开顺滑', '画师与系列归档', '高清原图直出'],
    highlights: [
      { label: '内容覆盖', value: '中文、日文、英文多语种高清图库' },
      { label: '核心体验', value: '提前预加载下一页，翻阅零等待' },
      { label: '贴心细节', value: '按画师与系列快速跳转同系列作品' },
    ],
  },
  {
    key: 'htmanga',
    railName: '绅士漫画',
    railKey: '同人单行本',
    badge: '同人',
    title: '绅士漫画同人归档',
    desc: '专为喜爱同人志与汉化单行本的读者优化，章节加载清爽快速，支持离线下载保存与一键生成 PDF 文档分享。',
    proto: '同人归档',
    caps: ['汉化单行本精选', '全本离线缓存', '整章导出 PDF', '阅读进度自动记住'],
    highlights: [
      { label: '内容覆盖', value: '同人汉化本与单行本持续更新' },
      { label: '核心体验', value: '章节目录一目了然，点开即读' },
      { label: '贴心细节', value: '支持完整保存本地或导出 PDF 收藏' },
    ],
  },
  {
    key: 'nhentai',
    railName: 'nHentai',
    railKey: '热门榜单',
    badge: '榜单',
    title: 'nHentai 多维度热门榜单',
    desc: '整合每日、每周与当月热门排行榜，支持多标签组合筛选，与其余所有源共用同一套书架收藏与历史记录。',
    proto: '多维排行',
    caps: ['日 / 周 / 月热门榜', '多标签自由组合', '全源统一收藏夹', '历史记录随时续读'],
    highlights: [
      { label: '内容覆盖', value: '全球热门排行榜与细分标签目录' },
      { label: '核心体验', value: '多源共用统一阅读器，操作一致' },
      { label: '贴心细节', value: '阅读历史与收藏可随备份跨机同步' },
    ],
  },
  {
    key: 'rule',
    railName: '自定义规则扩展',
    railKey: '自由扩展源',
    badge: '可扩展',
    title: '自定义源扩展支持',
    desc: '除了内置的 6 大主流站点，还支持一键导入扩展配置文件，把你常用的小众漫画站也接入 JoyComic，在同一套优雅界面里统一追更。',
    proto: '自由扩展',
    caps: ['一键导入扩展源', '融入全局聚合搜索', '共享原生阅读器', '书架收藏统一管理'],
    highlights: [
      { label: '内容覆盖', value: '自由接入喜爱的第三方漫画站点' },
      { label: '核心体验', value: '无需等待版本更新，导入即刻可用' },
      { label: '贴心细节', value: '一样享受流畅预载、收藏与云同步' },
    ],
  },
];

export interface MediaFeatureItem {
  id: string;
  icon: 'reader' | 'spark' | 'play';
  title: string;
  desc: string;
  revealDelayMs: number;
  entryStart: string;
  entryEnd: string;
}

export const MEDIA_FEATURES: MediaFeatureItem[] = [
  {
    id: 'scheduler',
    icon: 'reader',
    title: '智能预载，翻页跟手不卡顿',
    desc: '阅读时自动在后台准备好接下来几页画面，网络偶发抖动也会自动重试，彻底告别看一半卡在空白加载转圈的扫兴体验。',
    revealDelayMs: 0,
    entryStart: '0%',
    entryEnd: '28%',
  },
  {
    id: 'modes',
    icon: 'spark',
    title: '条漫、日漫、双页，顺手切换',
    desc: '长图条漫上下顺滑不误触，翻页日漫左右方向自由设定；平板或横屏支持双页对开模式，单张喜爱画面也能精准点击收藏。',
    revealDelayMs: 130,
    entryStart: '4%',
    entryEnd: '34%',
  },
  {
    id: 'mediakit',
    icon: 'play',
    title: '高清直放，切集全屏不丢进度',
    desc: '支持 1080P 与多画质无缝切换，进入全屏、调节清晰度或线路自动重连后都会准确停在原秒数继续播放，追番轻松省心。',
    revealDelayMs: 260,
    entryStart: '8%',
    entryEnd: '40%',
  },
];

export interface LedgerEntry {
  tag: string;
  title: string;
  desc: string;
  metric: string;
  revealDelayMs: number;
  entryStart: string;
  entryEnd: string;
}

export const RELEASE_LEDGER: LedgerEntry[] = [
  {
    tag: '双端上线',
    title: 'Android 正式版首发，支持高刷与全面屏',
    desc: '全新上线 Android 正式签名 APK，原生适配 120Hz 高刷新率、Edge-to-Edge 手势导航与系统返回逻辑，与 iOS 共用 WebDAV 云端同步。',
    metric: 'v2.1.0 正式版',
    revealDelayMs: 0,
    entryStart: '0%',
    entryEnd: '26%',
  },
  {
    tag: '视觉精修',
    title: '液态玻璃界面与全站交互细节打磨',
    desc: '浅色与深色双主题、悬浮胶囊底栏、全站骨架屏与轻触觉反馈全面统一，阅读器控制栏与详情页布局更精致跟手。',
    metric: 'iOS & Android',
    revealDelayMs: 130,
    entryStart: '4%',
    entryEnd: '30%',
  },
  {
    tag: '内容与稳健',
    title: '6 大主流漫画源 + 高清动漫 + 离线导出',
    desc: '覆盖哔咔、禁漫、E-Hentai、Hitomi、绅士漫画、nHentai 与自定义扩展，兼顾防裂图重试、离线缺页补下与整章 PDF 导出。',
    metric: '多源一应俱全',
    revealDelayMs: 260,
    entryStart: '8%',
    entryEnd: '34%',
  },
];

export const RELEASES_URL = 'https://github.com/xiaoqi419/JoyComic/releases/latest';
