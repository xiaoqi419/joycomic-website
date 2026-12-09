export type StageKey = 'home' | 'detail' | 'reader' | 'video';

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
    src: '/mockups/home-light.jpg',
    alt: 'JoyComic 2.0 iOS 液态玻璃首页实机预览',
    orientation: 'portrait',
    title: '01 · Liquid Glass 多源聚合首页',
    sub: '实时域名测速、多源书架与底部悬浮胶囊导航',
    tag: 'iOS 2.0 UI',
  },
  {
    key: 'detail',
    tabLabel: '作品详情',
    src: '/mockups/detail-light.jpg',
    alt: 'JoyComic 2.0 漫画详情页与章节选集展示',
    orientation: 'portrait',
    title: '02 · 跨源详情与极速续读直达',
    sub: '清晰展示元数据、最近更新章节与智能本地离线回退',
    tag: 'Detail HUD',
  },
  {
    key: 'reader',
    tabLabel: 'ReaderV2',
    src: '/mockups/reader-dark.jpg',
    alt: 'JoyComic 2.0 ReaderV2 深色悬浮阅读控制栏展示',
    orientation: 'portrait',
    title: '03 · ReaderV2 沉浸阅读内核',
    sub: '条漫 / 日漫 / 双页自由切换，支持单图精准收藏与亮度调节',
    tag: 'ReaderV2',
  },
  {
    key: 'video',
    tabLabel: '影视硬解',
    src: '/mockups/video-landscape.jpg',
    alt: 'JoyComic 2.0 横屏高清 HLS 视频播放器展示',
    orientation: 'landscape',
    title: '04 · MediaKit 硬件加速影视播放',
    sub: '1080P 多清晰度无缝切换、线路容灾与精确分集续播',
    tag: 'MediaKit HLS',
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

export interface CodeTokenLine {
  kind: 'comment' | 'kv' | 'raw';
  comment?: string;
  key?: string;
  value?: string;
  raw?: string;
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
  codeLines: CodeTokenLine[];
}

export const SOURCE_SPECS: SourceSpec[] = [
  {
    key: 'picacg',
    railName: '哔咔漫画 + 影视',
    railKey: 'key: picacg',
    badge: '漫 + 影',
    title: '哔咔漫画 + 哔咔动漫源',
    desc: '集成 HMAC-SHA256 签名鉴权、三分支图床自动择优、DoH 域名自愈以及 MacCMS v10 多线路影视解析，支持真实集名精准匹配与失效自动换线。',
    proto: 'Native + MacCMS v10',
    caps: ['HMAC 签名握手', '三路 CDN 测速容灾', 'MacCMS 影视直放', '同名集匹配切线'],
    codeLines: [
      { kind: 'comment', comment: '// ComicSourceAdapter + MacCMS 三级协议运行示例' },
      { kind: 'raw', raw: 'adapter: "picacg" | auth: "HMAC-SHA256"' },
      { kind: 'kv', key: 'endpoints', value: '["picaapi.go2778.com", "DoH 4-node failover"]' },
      { kind: 'kv', key: 'video_lines', value: '"playFrom.split(\'$$$\') -> hasExplicitName guard"' },
    ],
  },
  {
    key: 'jm',
    railName: '禁漫天堂 (JM)',
    railKey: 'key: jm',
    badge: '漫 + 影',
    title: '禁漫天堂 (JM) 漫画与视频',
    desc: '内置 220987 动态密钥解密与禁漫竖条切割图自动重组还原管线，兼容禁漫视频提取与 TLS 白名单校验，WebView 仅作最终兜底。',
    proto: 'JM API + De-scrambler',
    caps: ['切割图自动重组', '10+ 内置自愈域名', '视频 HLS 直放提取', '图床独立健康评分'],
    codeLines: [
      { kind: 'comment', comment: '// JmSourceAdapter + Image Descrambler' },
      { kind: 'raw', raw: 'adapter: "jm" | scramble: "deterministic-block-restore"' },
      { kind: 'kv', key: 'bootstrap', value: '"EncryptedBootstrapDiscovery (AES-256-ECB)"' },
      { kind: 'kv', key: 'video', value: '"jmVideoDetailToUnified -> token signature refresh"' },
    ],
  },
  {
    key: 'eh',
    railName: 'E-Hentai / ExHentai',
    railKey: 'key: eh',
    badge: '画廊',
    title: 'E-Hentai / ExHentai 表里站画廊',
    desc: '直接解析热门、最新、TopList 排行榜与全部画廊分类，支持 Cookie / ExHentai 里站访问与渐进式分页加载。',
    proto: 'EhNetwork Adapter',
    caps: ['热门与分类全量映射', 'ExHentai Cookie 鉴权', '标签高速检索', '原图按需加载'],
    codeLines: [
      { kind: 'comment', comment: '// EhSourceAdapter built-in categories' },
      { kind: 'raw', raw: 'adapter: "eh" | categories: ["/popular", "/doujinshi", "/toplist.php?tl=15"]' },
      { kind: 'kv', key: 'session', value: '"ipb_member_id + ipb_pass_hash cookie jar"' },
    ],
  },
  {
    key: 'hitomi',
    railName: 'Hitomi.la',
    railKey: 'key: hitomi',
    badge: 'Nozomi',
    title: 'Hitomi.la 极速二进制索引源',
    desc: '支持 Nozomi 高速二进制索引读取与中文/日文/英文全站排行，配合前端哈希子域名散列实现极速拉图。',
    proto: 'Hitomi Nozomi Protocol',
    caps: ['Nozomi 紧凑索引', '多语言分流目录', '画师/同人精细分类', '无损高清大图'],
    codeLines: [
      { kind: 'comment', comment: '// HitomiSourceAdapter' },
      { kind: 'raw', raw: 'adapter: "hitomi" | index: "index-chinese.nozomi"' },
      { kind: 'kv', key: 'cdn_hash', value: '"gg.js subdomain routing + WebP direct"' },
    ],
  },
  {
    key: 'htmanga',
    railName: '绅士漫画',
    railKey: 'key: htmanga',
    badge: '同人',
    title: '绅士漫画同人归档源',
    desc: '针对繁体/简体同人单行本优化，兼容详情目录快速抓图与稳定离线章节保存。',
    proto: 'HTManga Adapter',
    caps: ['同人最新更新流', '极简章节分页读取', '全本地离线归档', '支持 PDF 一键分享'],
    codeLines: [
      { kind: 'comment', comment: '// HtmangaSourceAdapter' },
      { kind: 'raw', raw: 'adapter: "htmanga" | pages: "chapter img gallery prefetch"' },
      { kind: 'kv', key: 'offline', value: '"O(1) container verify + PDF export ready"' },
    ],
  },
  {
    key: 'nhentai',
    railName: 'nHentai',
    railKey: 'key: nhentai',
    badge: '索引',
    title: 'nHentai 多维度排行源',
    desc: '集成每日/每周/每月热门榜单与标签过滤能力，并与全部源共用同一套搜索、收藏夹及历史追踪体系。',
    proto: 'nHentai Adapter',
    caps: ['周/月热门排行', '标签高精度筛选', '共用统一 ReaderV2', 'WebDAV 跨端同步'],
    codeLines: [
      { kind: 'comment', comment: '// NhentaiSourceAdapter' },
      { kind: 'raw', raw: 'adapter: "nhentai" | feed: "/search/?q=&sort=popular-week"' },
      { kind: 'kv', key: 'reader', value: '"ReaderV2 unified scheduler + cache"' },
    ],
  },
  {
    key: 'rule',
    railName: '自定义规则引擎',
    railKey: 'Declarative JSON',
    badge: '可扩展',
    title: '声明式 JSON 规则扩展引擎',
    desc: '通过 DeclarativeRuleSourceAdapter 导入任意第三方站点配置 JSON，即可声明主页区块、搜索接口、章节路径与自定义请求头，无限拓展 JoyComic 内容版图。',
    proto: 'ComicSourceRule v1',
    caps: ['零编译扩展新站源', '声明式字段提取映射', '自定义 Headers/Mirror', '自动融入全局搜索'],
    codeLines: [
      { kind: 'comment', comment: '// Declarative JSON Rule Spec' },
      { kind: 'raw', raw: '{' },
      { kind: 'kv', key: '  "key"', value: '"custom_manga_hub",' },
      {
        kind: 'kv',
        key: '  "endpoints"',
        value: '{ "home": "/api/v1/feed?page={{page}}", "search": "/api/v1/search?q={{query}}" },',
      },
      { kind: 'kv', key: '  "headers"', value: '{ "Referer": "https://hub.example/" }' },
      { kind: 'raw', raw: '}' },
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
    title: 'ReaderV2 调度器与首帧解码熔断',
    desc: '预载严格纳入内存预算上限；若主图返回损坏数据或首帧解码失败，在途身份不丢失、立即清理缓存并顺延备用 CDN；退出与取消加载绝不误删已有完好磁盘缓存。',
    revealDelayMs: 40,
    entryStart: '0%',
    entryEnd: '28%',
  },
  {
    id: 'modes',
    icon: 'spark',
    title: '三模式精读：条漫 · 日漫 · 双页跨屏',
    desc: '竖向长图依据真实滚动边界判定翻章；双页模式下按单页原索引精准收藏与查询；手势双击缩放与工具栏悬浮锁一应俱全。',
    revealDelayMs: 120,
    entryStart: '4%',
    entryEnd: '34%',
  },
  {
    id: 'mediakit',
    icon: 'play',
    title: 'MediaKit 硬件直放 & 智能切线',
    desc: '全屏切换复用同一播放器实例零重置；切换 1080P/自动清晰度与异步校验换线期间实时锚定当前秒数，自动故障切换优先匹配真实集名、无名集弹窗由用户定夺。',
    revealDelayMs: 200,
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
    tag: 'VERSION 2.0.0+4',
    title: 'Liquid Glass 语义设计系统重构',
    desc: '双模式 #F9F9FB / #090A0C 原生语义令牌、#C93033 品牌朱红、悬浮毛玻璃导航栏与统一安全区适配。',
    metric: 'iOS Universal IPA',
    revealDelayMs: 0,
    entryStart: '0%',
    entryEnd: '26%',
  },
  {
    tag: 'MULTI-SOURCE',
    title: '6 大内置漫画源 + 声明式 JSON 规则 + 双源影视',
    desc: 'PicACG、JM、E-Hentai、Hitomi.la、绅士漫画、nHentai 与自定义扩展源同一阅读底座，同步支持 MacCMS v10 影视。',
    metric: 'Adapter v2',
    revealDelayMs: 90,
    entryStart: '4%',
    entryEnd: '30%',
  },
  {
    tag: 'RELIABILITY',
    title: '视频切线 / 首帧容错 / 离线防呆全链路加固',
    desc: '彻底解决全屏重置进度、错集匹配、HTML/JSON/纯文本假图、坏图重拉无清缓存与预载超限内存驻留问题。',
    metric: '152 专项回归通过',
    revealDelayMs: 180,
    entryStart: '8%',
    entryEnd: '34%',
  },
];

export const RELEASES_URL = 'https://github.com/xiaoqi419/JoyComic/releases';
