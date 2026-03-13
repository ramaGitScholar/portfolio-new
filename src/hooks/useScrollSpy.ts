// hooks/useScrollSpy.ts
'use client'
import { useEffect, useRef, useState } from 'react'

const SECTIONS = ['home', 'about', 'projects', 'experience', 'contact'] as const
export type SectionId = typeof SECTIONS[number]

export function useScrollSpy() {
  const scrollRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState<SectionId>('home')

  // Active section on scroll
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    const handleScroll = () => {
      const scrollTop = el.scrollTop + el.clientHeight * 0.35
      let current: SectionId = 'home'
      SECTIONS.forEach((id) => {
        const section = document.getElementById(id)
        if (section && section.offsetTop <= scrollTop) current = id
      })
      setActive(current)
    }

    el.addEventListener('scroll', handleScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleScroll)
  }, [])

  // Scroll-reveal IntersectionObserver
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { root: el, threshold: 0.07 }
    )

    document.querySelectorAll('.reveal').forEach((r) => observer.observe(r))
    return () => observer.disconnect()
  }, [])

  // Smooth scroll function
  const navScrollTo = (id: SectionId) => {
    const el = scrollRef.current
    const target = document.getElementById(id)
    if (el && target) el.scrollTo({ top: target.offsetTop, behavior: 'smooth' })
  }

  return { scrollRef, active, navScrollTo }
}