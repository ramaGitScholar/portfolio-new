// components/sections/Hero.tsx
'use client'
import type { SectionId } from '@/hooks/useScrollSpy'

interface Props {
  navScrollTo: (id: SectionId) => void
}

export default function Hero({ navScrollTo }: Props) {
  return (
    <section id="projects" className="px-8 md:px-16 py-24 max-w-3xl mx-auto border-t border-slate-200 dark:border-white/5">

          <div className="reveal flex justify-between items-start mb-4">
            <div>
              <span className="text-primary font-bold text-xs uppercase tracking-widest">Portfolio</span>
              <h2 className="text-3xl font-extrabold tracking-tight mt-1">Featured Projects</h2>
            </div>
            <button className="p-2 rounded-full bg-slate-200/60 dark:bg-slate-800/60 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined">search</span>
            </button>
          </div>
          <p className="reveal text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-10">
            A curated selection of high-performance React applications and creative digital experiences.
          </p>

          <div className="flex flex-col gap-10">

            <div className="reveal group flex flex-col gap-4">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-xl">
                <img alt="Lumina Dashboard — dark analytics UI with blue charts" className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQUD7162sWZltPV8mrVSrg32KvEFh2YQYgfkGQxx1pvaZpn9Ywm6BvQmxnv75uw-7WPdRB6y_P6AexyTXO7t27PYxQ4eEXlvR5tgNJX0u6Ce0dxzqTqxSEhX3JPN07C6pwZpEjfCl7aoSjfqcXTWaOSE5s_lFhJ93YiQ1CxEp9pOd7N8eXG94glqKLRAwI1Zh1GuQKYg8JAoTADUhQa7T7A46jLIce293vK_YjV9uNfFWe5Q30W3mgPQ-YwKFoJNt--_COIsurvkZT" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold">Lumina Dashboard</h3>
                <span className="material-symbols-outlined text-primary text-sm">verified</span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Real-time data visualization platform built for enterprise cloud infrastructure monitoring.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 text-[10px] font-bold bg-primary/10 text-primary rounded-full border border-primary/20 uppercase tracking-tighter">React</span>
                <span className="px-2.5 py-1 text-[10px] font-bold bg-primary/10 text-primary rounded-full border border-primary/20 uppercase tracking-tighter">TypeScript</span>
                <span className="px-2.5 py-1 text-[10px] font-bold bg-primary/10 text-primary rounded-full border border-primary/20 uppercase tracking-tighter">D3.js</span>
              </div>
              <div className="flex gap-3">
                <a href="#" className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 py-2.5 rounded-xl text-white font-bold text-sm shadow-md active:scale-95 transition-all">
                  View Demo <span className="material-symbols-outlined !text-[16px]">open_in_new</span>
                </a>
                <a href="#" title="Source code" className="w-12 flex items-center justify-center border border-slate-200 dark:border-slate-700 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                  <span className="material-symbols-outlined">code</span>
                </a>
              </div>
            </div>

            <div className="reveal group flex flex-col gap-4">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-xl">
                <img alt="Vogue Store — minimalist e-commerce mobile UI" className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5N0nXAuEOEMkMbzDbYfGUJX9TOvCBEBjCJSkSZnHHa-GzV2wtjTIhjdofowIY_tvN0Q6u5--oTfgiR9mS4Mn89evwVMG5QvUGAy-zoKHb36LOVuwArTxVcTtBRxnLIO9x9SkUIQLqmt1ckTxi6HLlYgagWcsvDipTn2XJn8R-HMR-oqzviAWRTY_I5gzlk5ZGvkjc3PIF9D15PfwTN-zLMYPNCmvsVUD7U9mPY8eUgNDcLX9u6ojGuMqWLw-MF5M7jLMvfnOXp-jA" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              <h3 className="text-xl font-bold">Vogue Store</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">A headless commerce solution using Next.js and Shopify API for high-end fashion retailers.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 text-[10px] font-bold bg-primary/10 text-primary rounded-full border border-primary/20 uppercase tracking-tighter">Next.js</span>
                <span className="px-2.5 py-1 text-[10px] font-bold bg-primary/10 text-primary rounded-full border border-primary/20 uppercase tracking-tighter">Tailwind</span>
                <span className="px-2.5 py-1 text-[10px] font-bold bg-primary/10 text-primary rounded-full border border-primary/20 uppercase tracking-tighter">Shopify</span>
              </div>
              <div className="flex gap-3">
                <a href="#" className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 py-2.5 rounded-xl text-white font-bold text-sm shadow-md active:scale-95 transition-all">
                  View Demo <span className="material-symbols-outlined !text-[16px]">open_in_new</span>
                </a>
                <a href="#" title="Source code" className="w-12 flex items-center justify-center border border-slate-200 dark:border-slate-700 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                  <span className="material-symbols-outlined">code</span>
                </a>
              </div>
            </div>

            <div className="reveal group flex flex-col gap-4">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-xl">
                <img alt="DevToolkit — code editor with neon highlights" className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDw-Dlmtx9JD8jlKo2ujFwFPRtrsJNfPa_ApwWQAjzPCCllYj_C8PEiKrp4Rg-SOz8VyhoFAzR1deJ1_6Y6-QEuBrGuVpXsl7DDYzG8Lx8splgaYJv2hsuTOgrWQYEd4ndqXRqv5wkHqiSTswHPWtgtcL7_sNKvlox58Hj4ZJluns_-41opzN6T1cI8dxwXIxKNKFnaHfozPYlc35R1Wgh3M3ivctA0SDkQVXMRsDJWt6Tv4AzDXh5mZ3V3nUs3gnq-YQ8Vbe6EP9XU" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              <h3 className="text-xl font-bold">DevToolkit</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">An open-source browser extension suite for web performance debugging and SEO audit.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 text-[10px] font-bold bg-primary/10 text-primary rounded-full border border-primary/20 uppercase tracking-tighter">JavaScript</span>
                <span className="px-2.5 py-1 text-[10px] font-bold bg-primary/10 text-primary rounded-full border border-primary/20 uppercase tracking-tighter">Chrome API</span>
              </div>
              <div className="flex gap-3">
                <a href="#" className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 py-2.5 rounded-xl text-white font-bold text-sm shadow-md active:scale-95 transition-all">
                  View Demo <span className="material-symbols-outlined !text-[16px]">open_in_new</span>
                </a>
                <a href="#" title="Source code" className="w-12 flex items-center justify-center border border-slate-200 dark:border-slate-700 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                  <span className="material-symbols-outlined">code</span>
                </a>
              </div>
            </div>

          </div>
        </section>
  )
}