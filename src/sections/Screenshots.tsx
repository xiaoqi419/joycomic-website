import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Library, Search } from 'lucide-react'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import PhoneMockup from '@/components/ui/PhoneMockup'

//! 截图预览区 —— 用 PhoneMockup 双视图轮播 + 视图切换 Tabs (Radix)
//  README 标注"截图待添加"，故先用 mockup 占位，主人补图后替换 src 即可
type ViewId = 'reading' | 'search'

interface View {
  id: ViewId
  label: string
  desc: string
  variant: 'reading' | 'search'
  icon: typeof Library
}

const views: View[] = [
  { id: 'reading', label: '阅读视图', desc: '竖滑连滚，自适应图片高度，预加载相邻章节', variant: 'reading', icon: Library },
  { id: 'search', label: '双源搜索', desc: '一次输入，JM + Pica 结果并行展示，按源/类型过滤', variant: 'search', icon: Search },
]

export default function Screenshots() {
  const [active, setActive] = useState<ViewId>('reading')
  const current = views.find((v) => v.id === active) ?? views[0]

  return (
    <Section id="screenshots">
      <SectionHeader
        eyebrow="界面预览"
        title="看看打开 App 的第一眼"
        subtitle="阅读与搜索两种核心视图。真实截图待补充，先用界面 mockup 让你感受一下交互。"
      />

      <Tabs
        value={active}
        onValueChange={(v) => setActive(v as ViewId)}
        className="grid items-center gap-16 md:grid-cols-2"
      >
        {/* 左侧标签 + 说明 */}
        <div className="flex flex-col gap-6">
          <TabsList className="h-fit flex-col gap-3 bg-transparent p-0">
            {views.map((v) => {
              const IconCmp = v.icon
              return (
                <TabsTrigger
                  key={v.id}
                  value={v.id}
                  className="h-auto justify-start gap-2 rounded-lg border-[1.5px] border-border bg-card px-6 py-4 font-display font-semibold text-muted-foreground transition-all data-[state=active]:translate-x-2 data-[state=active]:border-transparent data-[state=active]:bg-gradient-to-br data-[state=active]:from-[rgb(var(--color-primary))] data-[state=active]:to-[rgb(var(--color-primary-deep))] data-[state=active]:text-white data-[state=active]:shadow-md"
                >
                  <IconCmp className="size-4" />
                  {v.label}
                </TabsTrigger>
              )
            })}
          </TabsList>

          <AnimatePresence mode="wait">
            <motion.p
              key={current.id}
              className="min-h-12 text-[1.05rem] text-foreground"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              {current.desc}
            </motion.p>
          </AnimatePresence>

          <p className="rounded-lg bg-[rgb(var(--color-secondary))] px-4 py-3 text-[0.82rem] text-muted-foreground">
            提示：截图待主人补充到 <code className="rounded bg-card px-1.5 text-[rgb(var(--color-primary-deep))]">public/</code> 后替换
          </p>
        </div>

        {/* 右侧 mockup —— 随 active 切换，AnimatePresence 提供过渡 */}
        <TabsContent value={active} className="mt-0">
          <div className="relative flex min-h-[500px] items-center justify-center">
            <div className="absolute size-[280px] rounded-full bg-[radial-gradient(circle,rgb(var(--color-primary-tint)),transparent_70%)] opacity-60 blur-[30px]" aria-hidden="true" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 0.92, rotateY: 8 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
              >
                <PhoneMockup variant={current.variant} />
              </motion.div>
            </AnimatePresence>
          </div>
        </TabsContent>
      </Tabs>
    </Section>
  )
}
