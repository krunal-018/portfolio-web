"use client"
import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import type { Education } from '@/lib/data';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Education entries on a vertical line that draws itself as you scroll. */
export default function Timeline({ items }: { items: Education[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <ol ref={ref} className="relative space-y-6 pl-8 md:pl-12">
      <span aria-hidden="true" className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-px bg-border" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY }}
        className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-px origin-top bg-accent-blue"
      />
      {items.map((edu, idx) => (
        <motion.li
          key={edu.id}
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '0px 0px -80px 0px' }}
          transition={{ duration: 0.6, delay: idx * 0.05, ease: EASE }}
          className="relative"
        >
          <span
            aria-hidden="true"
            className={`absolute -left-8 md:-left-12 top-9 w-[15px] h-[15px] md:w-[23px] md:h-[23px] rounded-full border-2 bg-background ${idx === 0 ? 'border-accent-blue' : 'border-border'}`}
          >
            {idx === 0 && <span className="absolute inset-1 rounded-full bg-accent-blue animate-pulse motion-reduce:animate-none" />}
          </span>
          <div className="pro-card p-6 md:p-8 flex flex-col md:flex-row justify-between gap-4 md:gap-6 hover:bg-surface/50">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-accent-blue block mb-2">{edu.institution}</span>
              <h3 className="text-xl font-bold tracking-tight mb-3">{edu.degree}</h3>
              <p className="text-muted text-sm border-l-2 border-border pl-4">{edu.details}</p>
            </div>
            <div className="md:text-right shrink-0">
              <span className="text-xs font-bold tracking-widest text-subtle">{edu.date_range}</span>
            </div>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
