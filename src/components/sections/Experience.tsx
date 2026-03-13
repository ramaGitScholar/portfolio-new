// components/sections/Hero.tsx
'use client'
import type { SectionId } from '@/hooks/useScrollSpy'

interface Props {
  navScrollTo: (id: SectionId) => void
}

export default function Hero({ navScrollTo }: Props) {
  return (
    <section id="experience" className="px-8 md:px-16 py-24 max-w-3xl mx-auto border-t border-slate-200 dark:border-white/5">

          <div className="reveal flex justify-between items-start mb-10">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Professional Journey</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Experience &amp; Certifications</p>
            </div>
            <button className="size-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
              <span className="material-symbols-outlined !text-[20px]">share</span>
            </button>
          </div>

          <div className="reveal flex items-center gap-2 mb-7">
            <span className="material-symbols-outlined text-primary">history</span>
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary/80">Timeline</h3>
          </div>

          <div className="ml-3 mb-14">
            <div className="reveal relative pl-8 pb-10">
              <div className="absolute left-0 top-0 bottom-0 w-[2px] tl-line"></div>
              <div className="absolute left-[-5px] top-0 size-3 rounded-full bg-primary ring-4 ring-primary/20"></div>
              <div className="bg-white dark:bg-slate-800/40 p-5 rounded-xl border border-slate-200 dark:border-primary/10 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-slate-900 dark:text-white">Senior Full-Stack Engineer</h4>
                  <span className="text-[10px] font-bold py-1 px-2 rounded-full bg-primary/10 text-primary uppercase">Current</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
                  <span className="material-symbols-outlined !text-[16px]">apartment</span>
                  TechFlow Solutions <span className="opacity-30">•</span> 2022 – Present
                </div>
                <ul className="space-y-2">
                  <li className="flex gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary !text-[14px] mt-0.5 shrink-0">arrow_forward</span>
                    Led migration of legacy monolith to microservices, improving deployment speed by 40%.
                  </li>
                  <li className="flex gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary !text-[14px] mt-0.5 shrink-0">arrow_forward</span>
                    Mentored 6 junior developers and established modern CI/CD pipelines.
                  </li>
                </ul>
              </div>
            </div>

            <div className="reveal relative pl-8 pb-10">
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary/15"></div>
              <div className="absolute left-[-5px] top-0 size-3 rounded-full bg-slate-400 dark:bg-slate-600"></div>
              <div className="bg-white dark:bg-slate-800/40 p-5 rounded-xl border border-slate-200 dark:border-primary/5 shadow-sm">
                <h4 className="font-bold text-slate-900 dark:text-white mb-1">UI/UX Developer</h4>
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
                  <span className="material-symbols-outlined !text-[16px]">brush</span>
                  Creative Pulse Studio <span className="opacity-30">•</span> 2019 – 2022
                </div>
                <ul className="space-y-2">
                  <li className="flex gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary !text-[14px] mt-0.5 shrink-0">arrow_forward</span>
                    Developed a custom design system used across 15+ client projects.
                  </li>
                  <li className="flex gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary !text-[14px] mt-0.5 shrink-0">arrow_forward</span>
                    Collaborated with stakeholders to define product vision and MVP features.
                  </li>
                </ul>
              </div>
            </div>

            <div className="reveal relative pl-8">
              <div className="absolute left-[-5px] top-0 size-3 rounded-full bg-slate-400 dark:bg-slate-600"></div>
              <div className="bg-white dark:bg-slate-800/40 p-5 rounded-xl border border-slate-200 dark:border-primary/5 shadow-sm">
                <h4 className="font-bold text-slate-900 dark:text-white mb-1">Junior Web Developer</h4>
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
                  <span className="material-symbols-outlined !text-[16px]">code</span>
                  InnoStartup Inc <span className="opacity-30">•</span> 2017 – 2019
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Developed responsive landing pages and maintained e-commerce websites using WordPress and custom React components.
                </p>
              </div>
            </div>
          </div>

          <div className="h-px bg-slate-200 dark:bg-primary/10 mb-10"></div>

          <div className="reveal flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined text-primary">verified</span>
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary/80">Certifications</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="reveal bg-white dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-primary/10 flex flex-col justify-between">
              <div className="flex items-start gap-3 mb-4">
                <div className="size-12 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center shrink-0">
                  <div className="size-8 bg-primary/20 rounded-md flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">cloud_done</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-tight">AWS Solutions Architect</h4>
                  <p className="text-xs text-slate-500">Amazon Web Services</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-primary/5">
                <span className="text-[10px] font-semibold text-slate-400">ID: AS-992381</span>
                <a href="#" className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">Verify <span className="material-symbols-outlined !text-[14px]">open_in_new</span></a>
              </div>
            </div>

            <div className="reveal bg-white dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-primary/10 flex flex-col justify-between">
              <div className="flex items-start gap-3 mb-4">
                <div className="size-12 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center shrink-0">
                  <div className="size-8 bg-blue-500/20 rounded-md flex items-center justify-center">
                    <span className="material-symbols-outlined text-blue-500">javascript</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-tight">Meta Front-End Developer</h4>
                  <p className="text-xs text-slate-500">Coursera Specialization</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-primary/5">
                <span className="text-[10px] font-semibold text-slate-400">Valid until 2026</span>
                <a href="#" className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">Verify <span className="material-symbols-outlined !text-[14px]">open_in_new</span></a>
              </div>
            </div>

            <div className="reveal bg-white dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-primary/10 flex flex-col justify-between">
              <div className="flex items-start gap-3 mb-4">
                <div className="size-12 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center shrink-0">
                  <div className="size-8 bg-orange-500/20 rounded-md flex items-center justify-center">
                    <span className="material-symbols-outlined text-orange-500">palette</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-tight">Google UX Design</h4>
                  <p className="text-xs text-slate-500">Google Career Certificates</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-primary/5">
                <span className="text-[10px] font-semibold text-slate-400">Verified Professional</span>
                <a href="#" className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">Verify <span className="material-symbols-outlined !text-[14px]">open_in_new</span></a>
              </div>
            </div>

            <div className="reveal bg-white dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-primary/10 flex flex-col justify-between">
              <div className="flex items-start gap-3 mb-4">
                <div className="size-12 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center shrink-0">
                  <div className="size-8 bg-emerald-500/20 rounded-md flex items-center justify-center">
                    <span className="material-symbols-outlined text-emerald-500">security</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-tight">Certified Ethical Hacker</h4>
                  <p className="text-xs text-slate-500">EC-Council</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-primary/5">
                <span className="text-[10px] font-semibold text-slate-400">ID: EH-442-192</span>
                <a href="#" className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">Verify <span className="material-symbols-outlined !text-[14px]">open_in_new</span></a>
              </div>
            </div>
          </div>
        </section>
  )
}