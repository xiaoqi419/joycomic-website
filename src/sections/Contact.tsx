import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Github as GithubMark } from '@/components/ui/BrandIcons'
import { Star, PawPrint, Send } from 'lucide-react'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import { siteMeta } from '@/data/features'

//! 联系表单 —— shadcn Input/Textarea/Button + 前端校验 + 提交反馈态
//  standalone=true 时作为独立页面渲染（/contact 路由用），自带更显眼的留白
interface FormState {
  name: string
  email: string
  message: string
}

type FormErrors = Partial<Record<keyof FormState, string>>
type Status = 'idle' | 'submitting' | 'success' | 'error'

const initial: FormState = { name: '', email: '', message: '' }

export default function Contact({ standalone = false }: { standalone?: boolean }) {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<Status>('idle')

  const validate = (f: FormState): FormErrors => {
    const e: FormErrors = {}
    if (!f.name.trim()) e.name = '请填写你的称呼喵～'
    if (!f.email.trim()) e.email = '请填写邮箱，方便浮浮酱回复你'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = '邮箱格式好像不太对呢 (⊙﹏⊙)'
    if (!f.message.trim()) e.message = '留言不能为空哦'
    else if (f.message.trim().length < 5) e.message = '再多说几句嘛，至少 5 个字～'
    return e
  }

  const onChange = (k: keyof FormState) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((s) => ({ ...s, [k]: ev.target.value }))
    // 输入时清除该字段错误
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }))
  }

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate(form)
    setErrors(e)
    if (Object.keys(e).length) return

    setStatus('submitting')
    try {
      // 前端无后端，模拟提交成功
      // 主人后续可对接第三方表单服务（Formspree/Web3Forms）或自己的 API
      await new Promise((r) => setTimeout(r, 900))
      setStatus('success')
      setForm(initial)
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section id="contact" className={standalone ? 'pt-10' : ''}>
      <div className="grid items-start gap-16 [grid-template-columns:1fr_1.1fr]">
        <div>
          <SectionHeader
            eyebrow="联系我们"
            title="想对 JOYComic 说什么？"
            subtitle="功能建议、Bug 反馈、合作邀约…浮浮酱都会认真看喵～"
            align="left"
          />
          <ul className="mt-2 flex flex-col gap-3.5">
            <li className="flex items-center gap-2.5 text-[0.95rem] text-muted-foreground">
              <GithubMark className="size-4" />
              GitHub：<a href={siteMeta.github} target="_blank" rel="noopener noreferrer" className="font-semibold text-[rgb(var(--color-primary-deep))] underline decoration-[rgb(var(--color-primary-soft))] underline-offset-[3px]">{siteMeta.author}/{siteMeta.name.toLowerCase()}-ios</a>
            </li>
            <li className="flex items-center gap-2.5 text-[0.95rem] text-muted-foreground">
              <Star className="size-4" />
              欢迎 Star 支持这个开源项目
            </li>
            <li className="flex items-center gap-2.5 text-[0.95rem] text-muted-foreground">
              <PawPrint className="size-4" />
              想反馈就直接填右边表单吧
            </li>
          </ul>
        </div>

        <form className="flex flex-col gap-5 rounded-[var(--radius-lg)] border-[1.5px] border-border bg-card p-8 shadow-md" onSubmit={onSubmit} noValidate aria-label="联系表单">
          <div className="flex flex-col gap-2">
            <label htmlFor="c-name" className="font-display text-[0.92rem] font-semibold text-foreground">称呼</label>
            <Input
              id="c-name"
              type="text"
              value={form.name}
              onChange={onChange('name')}
              placeholder="怎么称呼你呀～"
              autoComplete="name"
              aria-invalid={!!errors.name}
            />
            {errors.name && <span className="text-[0.82rem] font-medium text-[rgb(var(--color-primary-deep))]">{errors.name}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="c-email" className="font-display text-[0.92rem] font-semibold text-foreground">邮箱</label>
            <Input
              id="c-email"
              type="email"
              value={form.email}
              onChange={onChange('email')}
              placeholder="your@email.com"
              autoComplete="email"
              aria-invalid={!!errors.email}
            />
            {errors.email && <span className="text-[0.82rem] font-medium text-[rgb(var(--color-primary-deep))]">{errors.email}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="c-msg" className="font-display text-[0.92rem] font-semibold text-foreground">留言</label>
            <Textarea
              id="c-msg"
              rows={5}
              value={form.message}
              onChange={onChange('message')}
              placeholder="把想说的话写在这里喵～"
              aria-invalid={!!errors.message}
            />
            {errors.message && <span className="text-[0.82rem] font-medium text-[rgb(var(--color-primary-deep))]">{errors.message}</span>}
          </div>

          <Button type="submit" disabled={status === 'submitting'} className="mt-1 self-start gap-2 px-9 py-4">
            <Send className="size-4" />
            {status === 'submitting' ? '发送中…' : '发送留言'}
          </Button>

          <AnimatePresence>
            {status === 'success' && (
              <motion.p
                className="rounded-[var(--radius-md)] border border-[rgba(120,200,120,0.3)] bg-[rgba(120,200,120,0.12)] px-4 py-3 text-[0.9rem] font-medium text-[#2e7d32]"
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                role="status"
              >
                留言已送达！浮浮酱会尽快回复你的喵～ (´｡• ᵕ •｡`) ♡
              </motion.p>
            )}
            {status === 'error' && (
              <motion.p
                className="rounded-[var(--radius-md)] border border-[rgb(var(--color-primary-soft))] bg-[rgba(232,93,131,0.08)] px-4 py-3 text-[0.9rem] font-medium text-[rgb(var(--color-primary-deep))]"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="alert"
              >
                (@_@;) 发送失败了，请稍后再试或直接通过 GitHub 联系喵
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </div>
    </Section>
  )
}
