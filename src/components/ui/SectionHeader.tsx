/** 区块标题组 —— eyebrow + 标题 + 副标题，统一文案层级 */
export interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'center' | 'left'
}

export default function SectionHeader({ eyebrow, title, subtitle, align = 'center' }: SectionHeaderProps) {
  return (
    <header
      className="mb-12"
      style={{ textAlign: align, maxWidth: align === 'left' ? 720 : 'none' }}
    >
      {eyebrow && (
        <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[rgb(var(--color-secondary))] px-4 py-1.5 font-display text-[0.85rem] font-semibold text-[rgb(var(--color-primary-deep))] border border-border">
          {eyebrow}
        </span>
      )}
      <h2 className="mb-4 text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-tight text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p
          className="max-w-[640px] text-[clamp(1rem,1.6vw,1.15rem)] text-muted-foreground"
          style={{ marginInline: align === 'center' ? 'auto' : '0' }}
        >
          {subtitle}
        </p>
      )}
    </header>
  )
}
