import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Icon } from '@/components/ui/Icon'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import { useInView } from '@/hooks/useInView'
import { featureGroups, techStack, type Accent } from '@/data/features'

//! 功能特性展示区 —— 分组卡片 (shadcn Card) + 技术栈徽章 (lucide icon)
const accentMap: Record<Accent, { bg: string; border: string; head: string }> = {
  pink: { bg: 'rgb(var(--color-secondary))', border: 'rgb(var(--color-primary-soft))', head: 'rgb(var(--color-primary-deep))' },
  lavender: { bg: 'rgba(201,182,240,0.08)', border: 'rgb(var(--color-lavender))', head: '#8a6fc0' },
  peach: { bg: 'rgba(255,217,192,0.12)', border: 'rgb(var(--color-peach))', head: '#d98a5a' },
}

export default function Features() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.1, once: true })

  return (
    <Section id="features">
      <div ref={ref}>
        <SectionHeader
          eyebrow="功能特性"
          title="为漫画爱好者打磨的每一个细节"
          subtitle="从双源聚合到图片去混淆，从布尔搜索到全本下载，JOYComic 把追更体验做到位。"
        />

        <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))]">
          {featureGroups.map((group, gi) => {
            const acc = accentMap[group.accent] ?? accentMap.pink
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: gi * 0.12, ease: [0.4, 0, 0.2, 1] }}
              >
                <Card
                  className="h-full border-[1.5px] transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-md"
                  style={{ '--card-bg': acc.bg, '--card-border': acc.border, '--card-head': acc.head } as React.CSSProperties}
                >
                  <CardHeader>
                    <div className="mb-1 flex items-center gap-2 font-display text-[0.9rem] font-bold" style={{ color: acc.head }}>
                      <Icon name={group.eyebrowIcon} className="size-4" />
                      {group.eyebrow}
                    </div>
                    <CardTitle className="text-[1.35rem]">{group.title}</CardTitle>
                    <CardDescription className="text-[0.92rem]">{group.desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2.5">
                      {group.items.map((it) => (
                        <li
                          key={it.name}
                          className={`flex items-start gap-2.5 ${it.highlight ? 'rounded-md bg-white/60 px-2.5 py-1.5' : ''}`}
                          style={it.highlight ? { borderLeft: `3px solid ${acc.head}` } : undefined}
                        >
                          <span className="font-bold leading-[1.4]" style={{ color: acc.head }} aria-hidden="true">
                            {it.highlight ? '✦' : '·'}
                          </span>
                          <div>
                            <strong
                              className="font-semibold text-foreground text-[0.92rem]"
                              style={it.highlight ? { color: acc.head } : undefined}
                            >
                              {it.name}
                            </strong>
                            <span className="block text-[0.82rem] text-[rgb(var(--color-text-mute))]">{it.desc}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* 技术栈徽章带 */}
        <div id="tech" className="mt-20 border-t border-dashed border-border pt-12 text-center">
          <h3 className="mb-8 text-[1.5rem] font-bold">工程底座</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((t, i) => (
              <motion.span
                key={t.name}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:border-[rgb(var(--color-primary-soft))]"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.05 }}
              >
                <Icon name={t.icon} className="size-4 text-[rgb(var(--color-primary-deep))]" />
                <span className="font-display font-semibold text-[0.9rem] text-foreground">{t.name}</span>
                <span className="border-l border-border pl-2 text-[0.76rem] text-[rgb(var(--color-text-mute))]">{t.tag}</span>
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
