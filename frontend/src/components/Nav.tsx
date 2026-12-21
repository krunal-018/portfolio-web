"use client"
import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const LINKS = ['About', 'Projects', 'Education', 'Contact'];

export default function Nav({ name }: { name: string }) {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  // Highlight the section currently in the middle of the viewport.
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.toLowerCase())).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    const onTop = () => { if (window.scrollY < 200) setActive(null); };
    window.addEventListener('scroll', onTop, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener('scroll', onTop); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav aria-label="Main" className="fixed top-0 w-full z-50 nav-blur">
      <div className="max-w-5xl mx-auto px-6 h-16 flex justify-between items-center">
        <a href="#top" className="font-bold text-lg tracking-tight">
          {name}<span className="text-accent-blue">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-1 text-xs font-semibold uppercase tracking-widest">
          {LINKS.map((item) => {
            const id = item.toLowerCase();
            const isActive = active === id;
            return (
              <li key={item} className="relative">
                <a
                  href={`#${id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative z-10 block px-4 py-2 rounded-full transition-colors ${isActive ? 'text-foreground' : 'text-subtle hover:text-accent-blue'}`}
                >
                  {item}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-surface border border-border"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          className="md:hidden p-2 -mr-2 text-foreground"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-border px-6 bg-background"
          >
            {LINKS.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="block py-4 text-sm font-semibold uppercase tracking-widest text-muted hover:text-accent-blue border-b border-border last:border-0"
                >
                  {item}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
      <motion.div
        aria-hidden="true"
        className="absolute left-0 right-0 -bottom-px h-0.5 origin-left bg-accent-blue"
        style={{ scaleX: progress }}
      />
    </nav>
  );
}
