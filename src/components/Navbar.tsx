import { useEffect, useState } from 'react'
import { Menu, X, Download, Cat } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { navLinks, siteMeta } from '@/data/features'

//! 导航栏 — 顶部固定 + 滚动渐变 + 移动端汉堡菜单
//  shadcn Button + lucide icon，禁 emoji，Tailwind class 替代内嵌 <style>
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // 滚动时切换顶栏样式
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 菜单项点击后收起
  const handleNav = () => setMenuOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-300 ${
        scrolled
          ? 'bg-[rgb(var(--color-background))]/85 shadow-sm backdrop-blur-xl saturate-150 py-2.5'
          : 'bg-transparent py-4'
      }`}
      role="banner"
    >
      <div className="container flex items-center justify-between gap-6">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-2 font-display text-[1.4rem] font-bold tracking-tight" aria-label={`${siteMeta.name} 首页`}>
          <Cat className="size-6 drop-shadow-[0_2px_4px_rgba(255,133,162,0.3)]" />
          <span className="text-foreground">
            JOY<span className="text-[rgb(var(--color-primary-deep))]">Comic</span>
          </span>
        </a>

        {/* 桌面菜单 */}
        <nav className="hidden md:flex md:gap-7" aria-label="主导航">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-[0.98rem] font-medium text-muted-foreground transition-colors hover:text-[rgb(var(--color-primary-deep))]"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 rounded-full bg-gradient-to-r from-[rgb(var(--color-primary))] to-[rgb(var(--color-lavender))] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* 桌面 CTA */}
        <Button asChild className="hidden md:inline-flex">
          <a href={siteMeta.downloadUrl} target="_blank" rel="noopener noreferrer" className="gap-2">
            <Download className="size-4" />
            下载 IPA
          </a>
        </Button>

        {/* 移动端汉堡按钮 */}
        <button
          className="flex flex-col gap-1.5 p-2 md:hidden"
          aria-label="切换菜单"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="size-6 text-foreground" /> : <Menu className="size-6 text-foreground" />}
        </button>
      </div>

      {/* 移动端展开菜单 */}
      <div
        className={`overflow-hidden bg-[rgb(var(--color-background))]/97 backdrop-blur-xl transition-all duration-400 md:hidden ${
          menuOpen ? 'max-h-[440px] shadow-md' : 'max-h-0'
        }`}
        id="mobile-menu"
      >
        <nav className="flex flex-col gap-1 px-6 pb-6 pt-4" aria-label="移动端导航">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={handleNav}
              className="border-b border-border px-2 py-3.5 font-medium text-foreground transition-all hover:pl-4 hover:text-[rgb(var(--color-primary-deep))]"
            >
              {l.label}
            </a>
          ))}
          <Button asChild className="mt-4">
            <a href={siteMeta.downloadUrl} target="_blank" rel="noopener noreferrer" onClick={handleNav} className="gap-2">
              <Download className="size-4" />
              下载 IPA
            </a>
          </Button>
        </nav>
      </div>
    </header>
  )
}
