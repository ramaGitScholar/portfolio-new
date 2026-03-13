// components/sections/Hero.tsx
'use client'
import type { SectionId } from '@/hooks/useScrollSpy'

interface Props {
  navScrollTo: (id: SectionId) => void
}

export default function Hero({ navScrollTo }: Props) {
  return (
    <section id="about" className="px-8 md:px-16 py-24 max-w-3xl mx-auto border-t border-slate-200 dark:border-white/5">

          <div className="reveal flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold whitespace-nowrap">About Me</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-slate-300 dark:from-white/10 to-transparent"></div>
          </div>

          <div className="reveal space-y-6 text-slate-600 dark:text-slate-400 mb-12">
            <p className="text-lg leading-relaxed text-justify">
              With over 5 years of experience in the design and development space, I've had the privilege of working
              with startups and established brands to build digital solutions that don't just look good — they perform exceptionally.
            </p>
            <p className="text-lg leading-relaxed text-justify">
              My approach is centered on <span className="text-primary font-semibold">user-centric design</span> and clean code.
              I believe every interaction should feel intentional and every line of code should serve a purpose.
            </p>
          </div>

          <div className="reveal">
            <p className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-sm mb-5">Technologies I work with:</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-100 dark:bg-white/5 border border-transparent hover:border-primary/30 transition-all">
                <span className="material-symbols-outlined text-primary">javascript</span>
                <span className="font-bold text-slate-900 dark:text-slate-200">React.js</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-100 dark:bg-white/5 border border-transparent hover:border-primary/30 transition-all">
                <span className="material-symbols-outlined text-primary">code</span>
                <span className="font-bold text-slate-900 dark:text-slate-200">Next.js</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-100 dark:bg-white/5 border border-transparent hover:border-primary/30 transition-all">
                <span className="material-symbols-outlined text-primary">brush</span>
                <span className="font-bold text-slate-900 dark:text-slate-200">Tailwind</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-100 dark:bg-white/5 border border-transparent hover:border-primary/30 transition-all">
                <span className="material-symbols-outlined text-primary">database</span>
                <span className="font-bold text-slate-900 dark:text-slate-200">Node.js</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-100 dark:bg-white/5 border border-transparent hover:border-primary/30 transition-all">
                <span className="material-symbols-outlined text-primary">layers</span>
                <span className="font-bold text-slate-900 dark:text-slate-200">TypeScript</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-100 dark:bg-white/5 border border-transparent hover:border-primary/30 transition-all">
                <span className="material-symbols-outlined text-primary">deployed_code</span>
                <span className="font-bold text-slate-900 dark:text-slate-200">Vercel</span>
              </div>
            </div>
          </div>
        </section>
  )
}