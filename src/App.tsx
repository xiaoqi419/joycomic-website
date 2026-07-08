import { Routes, Route } from 'react-router-dom'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Hero from '@/sections/Hero'
import Features from '@/sections/Features'
import Screenshots from '@/sections/Screenshots'
import Download from '@/sections/Download'
import Contact from '@/sections/Contact'

//! 根组件 —— 单页结构 + 联系页独立路由
//  主体为单页滚动（锚点跳转），联系页另开一条路由方便直接访问
export default function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Routes>
          {/* 联系页独立路由 */}
          <Route path="/contact" element={<ContactPage />} />
          {/* 首页单页滚动 */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Screenshots />
      <Download />
      {/* Contact 作为首页锚点区，也可通过 /contact 直接访问 */}
      <Contact />
    </>
  )
}

function ContactPage() {
  // 独立联系页：顶部留白后直接放 Contact 区
  return (
    <div style={{ paddingTop: '120px' }}>
      <Contact standalone />
    </div>
  )
}
