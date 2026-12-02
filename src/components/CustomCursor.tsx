import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

/**
 * Subtle non-intrusive custom cursor follower for desktop fine pointers.
 * Automatically disables on touch devices and prefers-reduced-motion.
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'pointer' | 'view'>('default');
  const [label, setLabel] = useState('');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced) {
      setEnabled(false);
      return;
    }
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const viewEl = target.closest('[data-cursor-label]');
      if (viewEl) {
        setCursorMode('view');
        setLabel(viewEl.getAttribute('data-cursor-label') || 'View');
        return;
      }

      const interactive = target.closest('a, button, [role="button"], input, textarea, select');
      if (interactive) {
        setCursorMode('pointer');
        setLabel('');
        return;
      }

      setCursorMode('default');
      setLabel('');
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced, mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  const size = cursorMode === 'view' ? 68 : cursorMode === 'pointer' ? 36 : 22;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border transition-[width,height,background-color] duration-200"
      style={{
        x: smoothX,
        y: smoothY,
        width: size,
        height: size,
        borderColor: 'var(--accent-primary)',
        backgroundColor:
          cursorMode === 'view'
            ? 'var(--accent-primary)'
            : cursorMode === 'pointer'
            ? 'var(--accent-soft)'
            : 'transparent',
        color: 'var(--accent-contrast-text)',
        opacity: cursorMode === 'default' ? 0.55 : 0.92,
      }}
    >
      {cursorMode === 'view' && label && (
        <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
      )}
    </motion.div>
  );
}
