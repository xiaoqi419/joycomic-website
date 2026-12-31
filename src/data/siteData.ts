export const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const APP_VERSION = '2.1.0';
export const GITHUB_URL = 'https://github.com/xiaoqi419/JoyComic';
export const RELEASES_URL = 'https://github.com/xiaoqi419/JoyComic/releases/tag/v2.1.0';
export const LINUXDO_URL = 'https://linux.do';

export const DOWNLOAD_ASSETS = {
  ios: {
    platform: 'iOS / iPadOS',
    badge: 'IPA 安装包',
    filename: 'joycomic-unsigned.ipa',
    size: '25.16 MB',
    requirement: '支持 TrollStore 免签永久安装，或 AltStore / SideStore 自签',
    url: 'https://github.com/xiaoqi419/JoyComic/releases/download/v2.1.0/joycomic-unsigned.ipa',
    notes: [
      '兼容 iPhone 与 iPad，支持横屏双页阅读',
      '老版本可直接覆盖升级，收藏与记录自动保留',
    ],
  },
  android: {
    platform: 'Android',
    badge: '正式签名 APK',
    filename: 'joycomic-v2.1.0-arm64-v8a-signed.apk',
    size: '51.93 MB',
    requirement: '推荐现代 64 位安卓机型直接安装',
    url: 'https://github.com/xiaoqi419/JoyComic/releases/download/v2.1.0/joycomic-v2.1.0-arm64-v8a-signed.apk',
    fallbackLabel: '32 位老机型（armeabi-v7a · 50.26 MB）',
    fallbackUrl:
      'https://github.com/xiaoqi419/JoyComic/releases/download/v2.1.0/joycomic-v2.1.0-armeabi-v7a-signed.apk',
    notes: [
      '原生适配 120Hz 高刷新率与全面屏返回手势',
      '固定正式签名，后续版本可直接无损覆盖更新',
    ],
  },
} as const;

export type HeroViewKey = 'home' | 'detail';

export interface HeroShowcaseItem {
  key: HeroViewKey;
  label: string;
  caption: string;
  src: string;
  alt: string;
}

export const HERO_SHOWCASE: HeroShowcaseItem[] = [
  {
    key: 'home',
    label: '多源首页',
    caption: '精选书架、热门榜单与悬浮胶囊底栏',
    src: assetUrl('mockups/home-light.jpg'),
    alt: 'JoyComic 2.1 多源首页界面预览',
  },
  {
    key: 'detail',
    label: '作品详情',
    caption: '章节更新一览，上次阅读进度一键直达',
    src: assetUrl('mockups/detail-light.jpg'),
    alt: 'JoyComic 2.1 作品详情与章节列表预览',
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

export interface SourceItem {
  key: SourceKey;
  index: string;
  name: string;
  kind: string;
  title: string;
  summary: string;
  highlights: string[];
  rows: Array<{ label: string; value: string }>;
}

export const SOURCE_ITEMS: SourceItem[] = [
  {
    key: 'picacg',
    index: '01',
    name: '哔咔漫画 + 动漫',
    kind: '漫 + 影',
    title: '哔咔漫画与哔咔动漫双通道',
    summary:
      '把海量漫画连载与热门番剧装进同一个入口。内置多条高速图床与视频线路，高峰时段自动切到更快节点。',
    highlights: ['漫画与动漫一站直达', '多线路自动择优', '换线精准对应同一集', '断线自动重连'],
    rows: [
      { label: '涵盖内容', value: '全站漫画连载与热门动漫番剧' },
      { label: '阅读体验', value: '自动优选高速节点，减少加载等待' },
      { label: '追番细节', value: '切换备用线路仍留在当前一集，不串集' },
    ],
  },
  {
    key: 'jm',
    index: '02',
    name: '禁漫天堂 (JM)',
    kind: '漫 + 影',
    title: '禁漫天堂漫画与影视',
    summary:
      '同步最新目录与热门榜单，打开即自动还原完整画幅，内置多组备用入口自动切换，免去频繁找地址的麻烦。',
    highlights: ['竖图完整无损还原', '多入口自动切换', '高清影视直放', '收藏跨端同步'],
    rows: [
      { label: '涵盖内容', value: '热门本子、每周新作与影视分区' },
      { label: '阅读体验', value: '画幅自动还原，线条清晰不裁切' },
      { label: '追番细节', value: '原画清晰度顺滑拖拽，不丢进度' },
    ],
  },
  {
    key: 'eh',
    index: '03',
    name: 'E-Hentai / ExHentai',
    kind: '画廊',
    title: 'E-Hentai 表里站画廊',
    summary:
      '直接浏览热门、最新上传与全站排行，登录个人账号即可开启里站内容，支持精细标签检索。',
    highlights: ['热门与榜单直达', '支持里站通行', '标签组合检索', '大图按需加载'],
    rows: [
      { label: '涵盖内容', value: '全站分类、热门榜单与里站画廊' },
      { label: '阅读体验', value: '一键登录个人账号，随时开启里站' },
      { label: '细节优化', value: '超清原图按需载入，兼顾清晰与流量' },
    ],
  },
  {
    key: 'hitomi',
    index: '04',
    name: 'Hitomi.la',
    kind: '图库',
    title: 'Hitomi.la 多语种高清图库',
    summary:
      '按中文、日文、英文快速筛选作品，翻页响应干脆利落，配合后台智能预载让长篇作品一口气读完。',
    highlights: ['多语种精确筛选', '翻页秒开顺滑', '画师与系列归档', '原图直出'],
    rows: [
      { label: '涵盖内容', value: '中文、日文、英文高清画集与漫画' },
      { label: '阅读体验', value: '提前预加载后续页面，翻阅不中断' },
      { label: '细节优化', value: '支持按画师或系列快速跳转关联作品' },
    ],
  },
  {
    key: 'htmanga',
    index: '05',
    name: '绅士漫画',
    kind: '同人',
    title: '绅士漫画同人单行本',
    summary:
      '面向同人志与汉化单行本读者优化，目录清爽明了，支持整本离线缓存与一键导出 PDF 归档。',
    highlights: ['汉化单行本精选', '全本离线保存', '整章导出 PDF', '自动记住页码'],
    rows: [
      { label: '涵盖内容', value: '同人汉化本与单行本持续收录' },
      { label: '阅读体验', value: '目录直观，点开直接续读上次页码' },
      { label: '细节优化', value: '支持离线保存或生成 PDF 文档收藏' },
    ],
  },
  {
    key: 'nhentai',
    index: '06',
    name: 'nHentai',
    kind: '榜单',
    title: 'nHentai 多维度热门榜',
    summary:
      '整合日榜、周榜与月榜，支持多标签筛选，并与其余站点共用同一套书架收藏和历史记录。',
    highlights: ['日 / 周 / 月热门榜', '多标签组合筛选', '全源统一书架', '跨端云端备份'],
    rows: [
      { label: '涵盖内容', value: '热门排行榜与细分标签目录' },
      { label: '阅读体验', value: '全源共用统一阅读器，操作习惯一致' },
      { label: '细节优化', value: '收藏与阅读历史可随备份多端漫游' },
    ],
  },
  {
    key: 'rule',
    index: '07',
    name: '自定义扩展源',
    kind: '可扩展',
    title: '自由接入你常用的小众站点',
    summary:
      '除了内置 6 大漫画源，还支持一键导入扩展配置。导入后自动融入全局搜索与原生阅读器，不用等版本更新。',
    highlights: ['一键导入配置', '融入聚合搜索', '共享原生阅读器', '统一书架管理'],
    rows: [
      { label: '涵盖内容', value: '自由扩展喜爱的第三方漫画站点' },
      { label: '阅读体验', value: '导入即刻生效，享受同样的流畅翻页' },
      { label: '细节优化', value: '收藏、离线下载与云同步全部通用' },
    ],
  },
];

export const READER_POINTS = [
  {
    title: '提前预载，翻页不转圈',
    desc: '后台自动准备接下来的页面，遇到单张图加载异常时自动清理坏图并重试。',
  },
  {
    title: '条漫、日漫、双页随手切',
    desc: '竖向长图顺滑不误触，翻页方向自由设定，横屏与平板支持双页对开。',
  },
  {
    title: '单页原图精准收藏',
    desc: '无论单页还是双页模式，看到喜欢的画面一键收藏，随时回到原图。',
  },
] as const;

export const VIDEO_POINTS = [
  {
    title: '1080P 多清晰度切换',
    desc: '画质切换后自动回到当前秒数继续播放，不重头加载。',
  },
  {
    title: '全屏切集不丢进度',
    desc: '横竖屏切换与手动选集各自独立记录，进度准确不串集。',
  },
  {
    title: '单线路波动自动接力',
    desc: '遇到卡顿或失效线路自动顺延下一条可用线路，追番不打断。',
  },
] as const;

export const CORE_CAPABILITIES = [
  {
    index: '01',
    title: '稳健离线缓存',
    desc: '提前把整部作品存进本地，地铁、飞行模式照常阅读；若下载中途缺页，系统会自动识别并一键补齐。',
  },
  {
    index: '02',
    title: '整章导出 PDF',
    desc: '已下载章节支持一键打包为标准 PDF 文件，方便个人归档、打印或分享到其他设备阅读。',
  },
  {
    index: '03',
    title: 'WebDAV 跨端同步',
    desc: '连接坚果云或自建 WebDAV，你的收藏书架、阅读历史与偏好配置即可在 iPhone、iPad 与安卓手机间同步。',
  },
] as const;
