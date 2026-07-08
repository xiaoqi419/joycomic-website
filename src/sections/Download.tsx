import { motion } from 'framer-motion'
import { Github as GithubMark } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/button'
import { Icon } from '@/components/ui/Icon'
import Section from '@/components/ui/Section'
import { useInView } from '@/hooks/useInView'
import { installSteps, siteMeta } from '@/data/features'

//! 下载安装区 —— 三步说明 (lucide icon) + IPA 下载按钮 (shadcn Button)
export default function Download() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.15, once: true })

  return (
    <Section id="download" className="flex justify-center">
      <div
        ref={ref}
        className="w-full max-w-[920px] rounded-[var(--radius-xl)] border-[1.5px] border-border bg-gradient-to-br from-card to-[rgb(var(--color-secondary))] p-[clamp(2rem,5vw,4rem)] text-center shadow-md"
      >
        <span className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[rgb(var(--color-secondary))] px-4 py-1.5 font-display text-[0.85rem] font-semibold text-[rgb(var(--color-primary-deep))] border border-border">
          下载安装
        </span>
        <h2 className="mt-4 text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-tight text-foreground">
          三步开启追更之旅
        </h2>
        <p className="mx-auto mt-4 max-w-[640px] text-[clamp(1rem,1.6vw,1.15rem)] text-muted-foreground">
          iOS 侧载安装，支持主流自签工具。仅限个人学习交流使用。
        </p>

        <div className="my-10 grid gap-6 [grid-template-columns:repeat(3,1fr)]">
          {installSteps.map((s, i) => (
            <motion.div
              key={s.title}
              className="relative flex flex-col items-center gap-2 rounded-[var(--radius-lg)] border border-border bg-card p-6 text-center"
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="absolute -left-3 -top-3 flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-[rgb(var(--color-primary))] to-[rgb(var(--color-primary-deep))] font-display text-[0.95rem] font-bold text-white shadow-sm">
                {i + 1}
              </div>
              <Icon name={s.icon} className="size-8 text-[rgb(var(--color-primary-deep))]" />
              <h3 className="text-[1.05rem] font-semibold text-foreground">{s.title}</h3>
              <p className="text-[0.85rem] leading-relaxed text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mb-6 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Button asChild size="lg" className="gap-2 px-9 text-[1.05rem]">
            <a href={siteMeta.downloadUrl} target="_blank" rel="noopener noreferrer">
              下载最新 IPA
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="gap-2 border-primary/40 px-9">
            <a href={siteMeta.github} target="_blank" rel="noopener noreferrer">
              <GithubMark className="size-4" />
              查看 GitHub
            </a>
          </Button>
        </motion.div>

        <p className="mx-auto max-w-[640px] rounded-[var(--radius-md)] border border-dashed border-[rgb(var(--color-primary-soft))] bg-[rgba(255,133,162,0.06)] px-5 py-3.5 text-[0.8rem] leading-relaxed text-[rgb(var(--color-text-mute))]">
          仅限个人学习交流。请通过 AltStore / SideStore / Sideloadly / TrollStore 自签安装，使用 24 小时内请删除并支持正版。
        </p>
      </div>
    </Section>
  )
}
