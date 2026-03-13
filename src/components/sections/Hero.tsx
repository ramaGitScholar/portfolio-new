// components/sections/Hero.tsx
'use client'
import type { SectionId } from '@/hooks/useScrollSpy'

interface Props {
  navScrollTo: (id: SectionId) => void
}

export default function Hero({ navScrollTo }: Props) {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center px-6 sm:px-10 md:px-16 max-w-3xl mx-auto">

        <div className="relative w-24 h-24 sm:w-28 sm:h-28 mb-7 group">
          <div className="absolute inset-0 bg-primary/25 rounded-full blur-2xl group-hover:bg-primary/45 transition-all duration-500"></div>
          <img
            alt="Alex Rivers"
            className="relative w-full h-full object-cover rounded-full border-2 border-primary/50 p-1 bg-bg-dark"
            src="./Profile Picture.png"
          />
          <div className="absolute bottom-1 right-1 w-4 h-4 sm:w-5 sm:h-5 bg-green-400 border-4 border-bg-dark rounded-full"></div>
        </div>

        <p className="text-primary font-bold tracking-widest uppercase text-[10px] sm:text-xs mb-3">Full-stack Developer &amp; UI Designer</p>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-none text-slate-900 dark:text-white mb-5">
          Hi, I'm
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400"> Alex Rivers</span>.
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium max-w-lg mb-9">
          I craft <span className="text-slate-900 dark:text-white">minimalist, high-performance</span> web experiences.
          Specializing in React.js and modern UI architecture to turn complex problems into elegant digital products.
        </p>

        <div className="flex flex-wrap gap-3">
          <button onClick={() => navScrollTo('projects')} className="px-6 sm:px-8 py-3 sm:py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/45 transition-all active:scale-95 flex items-center gap-2 text-sm sm:text-base">
            View Projects <span className="material-symbols-outlined !text-[18px]">arrow_forward</span>
          </button>
          <button onClick={() => navScrollTo('contact')} className="px-6 sm:px-8 py-3 sm:py-4 bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white font-bold rounded-xl border border-transparent hover:border-slate-300 dark:hover:border-slate-700 transition-all active:scale-95 text-sm sm:text-base">
            Get in Touch
          </button>
        </div>

        <div className="scroll-hint absolute bottom-10 left-1/2 flex flex-col items-center gap-1 opacity-40 pointer-events-none">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
          <span className="material-symbols-outlined">expand_more</span>
        </div>
      </section>
  )
}