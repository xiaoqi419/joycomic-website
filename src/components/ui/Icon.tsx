import {
  Library, BookOpen, Search, Archive, Film,
  Atom, SquareCode, Boxes, Sparkles, Zap, Image, Languages, Database,
  Download, PenLine, PawPrint,
  type LucideIcon,
} from 'lucide-react'

/**
 * 图标名 → lucide 组件 的映射表
 * data/features.ts 里 icon/eyebrowIcon 字段存字符串名，渲染时通过这里映射为图标组件 (DRY)
 * 新增图标：在这 importing + 映射即可
 */
const ICON_MAP: Record<string, LucideIcon> = {
  Library, BookOpen, Search, Archive, Film,
  Atom, SquareCode, Boxes, Sparkles, Zap, Image, Languages, Database,
  Download, PenLine, PawPrint,
}

export interface IconProps {
  /** lucide 图标名（见 ICON_MAP） */
  name: string
  className?: string
  /** 描边宽度，默认继承 */
  strokeWidth?: number
}

/** 按名字渲染 lucide 图标；找不到则回退到 Sparkles，避免渲染崩 */
export function Icon({ name, className, strokeWidth }: IconProps) {
  const Cmp = ICON_MAP[name] ?? Sparkles
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" />
}

export { ICON_MAP }
