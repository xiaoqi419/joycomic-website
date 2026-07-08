import type { ReactNode } from 'react'
import { useInView } from '@/hooks/useInView'

/** 通用区块容器 —— 统一间距、最大宽度、入场动画 */
export interface SectionProps {
  /** 锚点 id */
  id?: string
  /** 额外类名 */
  className?: string
  children: ReactNode
  /** 是否取消内部 .container（默认 false） */
  noContainer?: boolean
}

/**
 * 通用区块容器 —— 统一间距、最大宽度、入场动画
 * 滚动入场用 useInView + 内联 style；Tailwind class 负责其余布局
 */
export default function Section({ id, className = '', children, noContainer = false }: SectionProps) {
  const [ref, inView] = useInView({ threshold: 0.1 })

  return (
    <section
      id={id}
      ref={ref}
      className={`section relative ${className}`}
      data-inview={inView}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(24px)',
        transition: 'opacity 0.7s var(--ease-smooth, ease), transform 0.7s var(--ease-smooth, ease)',
      }}
    >
      {noContainer ? children : <div className="container">{children}</div>}
    </section>
  )
}
