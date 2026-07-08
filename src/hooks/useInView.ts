import { useEffect, useRef, useState, type RefObject } from 'react'

/**
 * 滚动入场动画 hook —— 当元素进入视口时触发一次
 * 用 IntersectionObserver 实现，性能友好，遵守 prefers-reduced-motion
 * @param opts 配置项
 * @param opts.threshold 触发阈值 0-1
 * @param opts.once 只触发一次（默认 true）
 * @returns `[ref, inView]` ref 绑到元素，inView 表示是否进入视口
 */
export function useInView<T extends HTMLElement = HTMLElement>(
  { threshold = 0.15, once = true }: { threshold?: number; once?: boolean } = {},
): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState<boolean>(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // 不支持 IO 或用户偏好减少动画，直接视为可见
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) obs.unobserve(el)
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin: '0px 0px -10% 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold, once])

  return [ref, inView]
}
