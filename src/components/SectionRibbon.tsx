import { motion, useReducedMotion } from 'motion/react';
import { usePortfolioStore } from '../context/PortfolioStoreContext';

const BASE_ITEMS = [
  'Basavaraj B Gowda',
  'Computer Science · AI & ML',
  'REVA University',
  'C · Python · HTML · CSS · SQL',
  'Computer Science Student · Project Builder',
];

export function SectionRibbon() {
  const prefersReduced = useReducedMotion();
  const { projects } = usePortfolioStore();

  const dynamicItems =
    projects.length > 0
      ? [
          'Basavaraj B Gowda',
          'REVA University · AI & ML',
          ...projects.slice(0, 4).map((p) => p.title),
          'C · Python · HTML · CSS · SQL',
        ]
      : BASE_ITEMS;

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-b py-3.5 select-none theme-transition"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {prefersReduced ? (
        <div
          className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-6 gap-y-1 px-6 text-xs font-medium tracking-wide"
          style={{ color: 'var(--text-secondary)' }}
        >
          {dynamicItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      ) : (
        <motion.div
          className="flex w-max items-center gap-8 text-xs font-medium tracking-wide"
          style={{ color: 'var(--text-secondary)' }}
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          {[...dynamicItems, ...dynamicItems, ...dynamicItems, ...dynamicItems].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span className={idx % 2 === 1 ? 'font-serif-editorial italic text-sm' : ''}>{item}</span>
              <span style={{ color: 'var(--accent-primary)' }}>✦</span>
            </span>
          ))}
        </motion.div>
      )}
    </div>
  );
}
