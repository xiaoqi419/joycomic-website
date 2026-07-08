import { motion } from 'framer-motion'
import { Cat, Sparkles, Download, BookOpen, Infinity as InfinityIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Aurora from '@/components/ui/Aurora'
import PhoneMockup from '@/components/ui/PhoneMockup'
import { siteMeta } from '@/data/features.js'
import { useInView } from '@/hooks/useInView.js'

//! Hero 首屏 — Aurora 极光背景 (reactbits) + 大标题 / 双 CTA / 手机预览
//  背景层用 reactbits Aurora，禁用 emoji 改用 lucide 图标
export default function Hero() {
  const [ref, inView] = useInView({ threshold: 0.2, once: true })

  // 文字逐行入场
  const line = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] },
  })

  return (
    <section id="top" className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden px-0 py-28 sm:px-0">
      {/* Aurora 极光背景层 —— isolate 下 z-0 锁死在最底层，绝不遮挡内容 */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-60">
        <Aurora amplitude={1.0} blend={0.5} />
      </div>
      {/* 顶部柔光叠加，让文字更易读 —— 与 Aurora 同层但后渲染叠在其上 */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[rgb(var(--color-background))]/60 via-[rgb(var(--color-background))]/30 to-[rgb(var(--color-background))]/90" />

      <div className="container relative z-10 grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
        {/* 文案区 */}
        <div className="max-w-[600px]">
          <motion.span
            {...line(0)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 font-display text-[0.88rem] font-semibold text-[rgb(var(--color-primary-deep))] shadow-sm backdrop-blur-sm"
          >
            <Cat className="size-4" />
            双源聚合 · iOS 原生体验
          </motion.span>

          <motion.h1
            {...line(0.1)}
            className="mb-6 font-display text-[clamp(2.4rem,6vw,4rem)] font-bold leading-[1.1] tracking-tight text-foreground"
          >
            一次输入，<br />
            逛遍<span className="bg-gradient-to-r from-[rgb(var(--color-primary))] to-[rgb(var(--color-lavender))] bg-clip-text text-transparent">两个漫画世界</span>
          </motion.h1>

          <motion.p
            {...line(0.2)}
            className="mb-8 max-w-[560px] text-[1.05rem] leading-relaxed text-muted-foreground"
          >
            JOYComic 聚合 <strong className="font-bold text-[rgb(var(--color-primary-deep))]">JMComic</strong> 与 <strong className="font-bold text-[rgb(var(--color-primary-deep))]">Pica</strong> 双源，
            统一的搜索、阅读、收藏体验。竖滑连滚、双源并行搜索、全本下载，
            为漫画爱好者而生的 iOS 阅读器。
          </motion.p>

          <motion.div {...line(0.3)} className="mb-10 flex flex-wrap gap-4">
            <Button asChild size="lg" className="gap-2 px-8 text-[1.05rem]">
              <a href={siteMeta.downloadUrl} target="_blank" rel="noopener noreferrer">
                <Download className="size-4" />
                下载 IPA
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 border-primary/40 px-8">
              <a href="#features">
                <Sparkles className="size-4" />
                查看功能
              </a>
            </Button>
          </motion.div>

          <motion.div {...line(0.4)} className="flex gap-8">
            <div className="flex flex-col">
              <strong className="font-display text-[2rem] font-bold leading-none text-[rgb(var(--color-primary-deep))]">2</strong>
              <span className="mt-1 text-[0.85rem] text-muted-foreground">漫画源</span>
            </div>
            <div className="flex flex-col">
              <strong className="font-display text-[2rem] font-bold leading-none text-[rgb(var(--color-primary-deep))]">3</strong>
              <span className="mt-1 text-[0.85rem] text-muted-foreground">语言</span>
            </div>
            <div className="flex flex-col items-center">
              <InfinityIcon className="size-7 text-[rgb(var(--color-primary-deep))]" strokeWidth={2.5} />
              <span className="mt-1 text-[0.85rem] text-muted-foreground">追更无断点</span>
            </div>
          </motion.div>
        </div>

        {/* 手机预览区 */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgb(var(--color-primary-tint))_0%,transparent_60%)] opacity-70 blur-[40px]" />
          <div className="relative">
            <PhoneMockup variant="reading" />
          </div>
        </motion.div>
      </div>

      {/* 双源徽章带 */}
      <motion.div
        {...line(0.5)}
        className="mx-auto mt-12 flex flex-wrap items-center justify-center gap-6 font-medium text-muted-foreground"
      >
        <span className="inline-flex items-center gap-2">
          <BookOpen className="size-4 text-[rgb(var(--color-primary))]" />
          JMComic · 禁漫天堂
        </span>
        <span className="text-[rgb(var(--color-primary-soft))]">×</span>
        <span className="inline-flex items-center gap-2">
          <Sparkles className="size-4 text-[rgb(var(--color-lavender))]" />
          Pica · 哔咔漫画
        </span>
      </motion.div>
    </section>
  )
}
