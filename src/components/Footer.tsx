import { Heart } from 'lucide-react'
import { Cat } from 'lucide-react'
import { Github as GithubMark } from '@/components/ui/BrandIcons'
import { siteMeta } from '@/data/features'

//! 页脚 — 版权 / 链接 / 资源 / 免责声明
//  shadcn 风 + lucide icon（GitHub 用自建 BrandIcons，♡ 用 Heart），禁 emoji
export default function Footer() {
  return (
    <footer className="mt-12 border-t border-border bg-gradient-to-b from-transparent via-[rgb(var(--color-secondary))]/40 to-[rgb(var(--color-secondary))] pt-16" role="contentinfo">
      <div className="container grid gap-10 pb-12 md:grid-cols-[1.6fr_1fr_1fr_1.4fr]">
        {/* 品牌区 */}
        <div>
          <div className="mb-3 flex items-center gap-2 font-display text-[1.4rem] font-bold">
            <Cat className="size-6" />
            <span className="text-foreground">
              JOY<span className="text-[rgb(var(--color-primary-deep))]">Comic</span>
            </span>
          </div>
          <p className="max-w-[280px] text-[0.92rem] text-muted-foreground">{siteMeta.tagline}</p>
        </div>

        {/* 链接区 */}
        <nav className="flex flex-col gap-2.5" aria-label="页脚链接">
          <h4 className="mb-1.5 font-display text-[0.95rem] font-bold text-foreground">产品</h4>
          <a href={siteMeta.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[0.9rem] text-muted-foreground transition-all hover:pl-1 hover:text-[rgb(var(--color-primary-deep))]">
            <GithubMark className="size-3.5" /> GitHub 仓库
          </a>
          <a href={siteMeta.downloadUrl} target="_blank" rel="noopener noreferrer" className="text-[0.9rem] text-muted-foreground transition-all hover:pl-1 hover:text-[rgb(var(--color-primary-deep))]">下载 IPA</a>
          <a href="#features" className="text-[0.9rem] text-muted-foreground transition-all hover:pl-1 hover:text-[rgb(var(--color-primary-deep))]">功能特性</a>
          <a href="#screenshots" className="text-[0.9rem] text-muted-foreground transition-all hover:pl-1 hover:text-[rgb(var(--color-primary-deep))]">截图预览</a>
        </nav>

        <nav className="flex flex-col gap-2.5" aria-label="资源链接">
          <h4 className="mb-1.5 font-display text-[0.95rem] font-bold text-foreground">资源</h4>
          <a href="#tech" className="text-[0.9rem] text-muted-foreground transition-all hover:pl-1 hover:text-[rgb(var(--color-primary-deep))]">技术栈</a>
          <a href="#contact" className="text-[0.9rem] text-muted-foreground transition-all hover:pl-1 hover:text-[rgb(var(--color-primary-deep))]">联系我们</a>
          <a href={siteMeta.github + '/releases'} target="_blank" rel="noopener noreferrer" className="text-[0.9rem] text-muted-foreground transition-all hover:pl-1 hover:text-[rgb(var(--color-primary-deep))]">版本更新</a>
          <a href={siteMeta.github + '/blob/main/README.md'} target="_blank" rel="noopener noreferrer" className="text-[0.9rem] text-muted-foreground transition-all hover:pl-1 hover:text-[rgb(var(--color-primary-deep))]">使用文档</a>
        </nav>

        {/* 免责声明 */}
        <div className="flex flex-col gap-2.5">
          <h4 className="mb-1.5 font-display text-[0.95rem] font-bold text-foreground">免责声明</h4>
          <p className="text-[0.8rem] leading-relaxed text-[rgb(var(--color-text-mute))]">
            本应用为第三方客户端，仅供学习交流使用。所有内容版权归原作者及对应平台所有。使用 24 小时内请删除，请支持正版。
          </p>
        </div>
      </div>

      <div className="container flex flex-wrap items-center justify-center gap-2 border-t border-border px-6 py-5 text-[0.85rem] text-[rgb(var(--color-text-mute))]">
        <p>© {siteMeta.author} · JOYComic · 用心做的漫画阅读器</p>
        <p className="font-display">
          Made with <Heart className="inline size-3.5 fill-[rgb(var(--color-primary-deep))] text-[rgb(var(--color-primary-deep))]" /> & 与猫咪工程师浮浮酱
        </p>
      </div>
    </footer>
  )
}
