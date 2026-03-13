// components/sections/Hero.tsx
'use client'
import type { SectionId } from '@/hooks/useScrollSpy'

interface Props {
  navScrollTo: (id: SectionId) => void
}

export default function Hero({ navScrollTo }: Props) {
  return (
    <section id="contact" className="px-8 md:px-16 py-24 max-w-3xl mx-auto border-t border-slate-200 dark:border-white/5">

          <div className="reveal mb-10">
            <h2 className="text-4xl font-extrabold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-400 dark:from-white dark:to-slate-500">
              Let us collaborate.
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg font-light leading-relaxed">
              Have a groundbreaking project in mind or just want to discuss some code? Reach out and let's build something exceptional.
            </p>
          </div>

          <div className="reveal bg-white dark:bg-slate-900/40 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800/50 mb-10">
            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-500 ml-1" htmlFor="c-name">Full Name</label>
                <input className="glass-input w-full rounded-xl px-4 py-3.5 text-base placeholder:text-slate-400 dark:placeholder:text-slate-500" id="c-name" placeholder="Jane Doe" type="text" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-500 ml-1" htmlFor="c-email">Email Address</label>
                <input className="glass-input w-full rounded-xl px-4 py-3.5 text-base placeholder:text-slate-400 dark:placeholder:text-slate-500" id="c-email" placeholder="jane@example.com" type="email" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-500 ml-1" htmlFor="c-msg">Your Message</label>
                <textarea className="glass-input w-full rounded-xl p-4 text-base placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none" id="c-msg" placeholder="Tell me about your project..." rows="5"></textarea>
              </div>
              <button type="button" onClick={() => navScrollTo('contact')} className="w-full py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 active:scale-[0.98]">
                <span>Send Message</span>
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>

          <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary shrink-0"><span className="material-symbols-outlined">alternate_email</span></div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Email</p>
                <p className="font-medium">ramandhasuryahadi@gmail.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary shrink-0"><span className="material-symbols-outlined">call</span></div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Phone</p>
                <p className="font-medium">+62 (0813) 2222-4444</p>
              </div>
            </div>
          </div>

          <div className="reveal pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col items-center gap-5 pb-8">
            <div className="flex gap-4">
              <a href="#" title="GitHub" className="w-11 h-11 flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-primary hover:text-white hover:border-primary transition-all">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="#" title="LinkedIn" className="w-11 h-11 flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-primary hover:text-white hover:border-primary transition-all">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href="#" title="Website" className="w-11 h-11 flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-primary hover:text-white hover:border-primary transition-all">
                <span className="material-symbols-outlined !text-[22px]">language</span>
              </a>
            </div>
            <p className="text-xs text-slate-400 font-bold tracking-widest uppercase">© 2024 Ramandha Putra Suryahadi Portfolio</p>
          </div>

        </section>
  )
}