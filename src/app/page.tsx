'use client'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import Sidebar from '@/components/SideBar'
// import BottomNav from '@/components/BottomNav'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import Experience from '@/components/sections/Experience'
import Contact from '@/components/sections/Contact'

export default function HomePage() {
  const { scrollRef, active, navScrollTo } = useScrollSpy()

  return (
    <div className="flex min-h-screen">
      <Sidebar active={active} navScrollTo={navScrollTo} />
      {/* <BottomNav active={active} navScrollTo={navScrollTo} /> */}

      <main
        ref={scrollRef}
        className="flex-1 md:ml-20 overflow-y-auto h-screen pb-20 md:pb-0"
      >
        <Hero navScrollTo={navScrollTo} />
        <About navScrollTo={navScrollTo} />
        <Projects navScrollTo={navScrollTo} />
        <Experience navScrollTo={navScrollTo} />
        <Contact navScrollTo={navScrollTo} />
      </main>
    </div>
  )
}