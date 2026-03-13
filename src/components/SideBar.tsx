// components/Sidebar.tsx
'use client'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'  // ← tambah ini
import type { SectionId } from '@/hooks/useScrollSpy'

interface Props {
  active: SectionId
  navScrollTo: (id: SectionId) => void
}

const NAV_ITEMS: { id: SectionId; icon: string }[] = [
  { id: 'home',       icon: 'home' },
  { id: 'about',      icon: 'person' },
  { id: 'projects',   icon: 'grid_view' },
  { id: 'experience', icon: 'history_edu' },
  { id: 'contact',    icon: 'mail' },
]

export default function Sidebar({ active, navScrollTo }: Props) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)  // ← tambah ini

  // Tunggu sampai component di-mount di client sebelum render tema
  useEffect(() => setMounted(true), [])  // ← tambah ini

  return (
    <nav className="hidden md:flex fixed left-4 top-1/2 -translate-y-1/2 z-50 flex-col items-center gap-5 p-3 glass-nav rounded-2xl shadow-2xl">
      {NAV_ITEMS.map(({ id, icon }) => (
        <button
          key={id}
          onClick={() => navScrollTo(id)}
          title={id}
          className={`p-2.5 rounded-xl transition-all duration-200 ${
            active === id ? 'bg-primary text-white' : 'text-slate-500 hover:text-primary'
          }`}
        >
          <span className="material-symbols-outlined !text-[22px]">{icon}</span>
        </button>
      ))}
      <div className="w-7 h-px bg-white/10" />
      <button
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        className="p-2.5 rounded-xl text-slate-500 hover:text-primary transition-colors"
        title="Toggle theme"
      >
        <span className="material-symbols-outlined !text-[20px]">
          {/* ← render icon hanya setelah mounted, sebelumnya kosong */}
          {mounted ? (theme === 'dark' ? 'light_mode' : 'dark_mode') : ''}
        </span>
      </button>
    </nav>
  )
}