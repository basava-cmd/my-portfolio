import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import { ArrowDown, ArrowDownRight, Github, Instagram, Linkedin, Mail, Terminal } from 'lucide-react';
import { HeroSceneCanvas } from '../components/HeroSceneCanvas';
import { MagneticButton, MaskedLineReveal } from '../components/MotionPrimitives';
import { SocialLink } from '../data/portfolioData';
import { usePortfolioStore } from '../context/PortfolioStoreContext';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onOpenCommandPalette: () => void;
}

const heroContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
  },
};

export function HeroSection({ onOpenCommandPalette }: HeroSectionProps) {
  const { brand, socials } = usePortfolioStore();
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const nameFirstRef = useRef<HTMLDivElement>(null);
  const nameLastRef = useRef<HTMLDivElement>(null);

  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [linkNotice, setLinkNotice] = useState<string | null>(null);

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (nameFirstRef.current) {
        gsap.to(nameFirstRef.current, {
          x: -28,
          opacity: 0.4,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      }
      if (nameLastRef.current) {
        gsap.to(nameLastRef.current, {
          x: 28,
          opacity: 0.4,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSocialClick = (id: SocialLink['id'], url: string, label: string) => {
    if (!url) {
      setLinkNotice(`${label} is not linked yet. Add your real ${label} ID or URL inside Owner Studio.`);
      window.setTimeout(() => setLinkNotice(null), 5000);
      return;
    }
    if (id === 'email') {
      window.location.href = url;
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden border-b theme-transition"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      {/* Living Atmospheric Horizon & Sky Storytelling Scene */}
      <HeroSceneCanvas pointerX={pointer.x} pointerY={pointer.y} />

      {/* Playful Wall-Peeking Cutout Emerging From Behind the Brick Wall (z-[7]) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 -bottom-1 right-[8px] sm:right-[11px] md:right-[13px] lg:right-[17px] xl:right-[19px] min-[1400px]:right-[55px] 2xl:right-[73px] z-[7] flex items-end justify-end overflow-hidden pl-20 sm:pl-28 md:pl-36 lg:pl-44 xl:pl-56 select-none"
      >
        <div
          className="h-[46%] sm:h-[62%] md:h-[76%] lg:h-[88%] xl:h-[90%] 2xl:h-[91%] w-auto aspect-[486/666] will-change-transform origin-[91.8%_70.6%]"
          style={
            prefersReduced
              ? { transform: 'translate3d(0%, 2px, 0) rotate(-4.5deg)' }
              : {
                  animationName: 'hero-wall-peek',
                  animationDuration: '9.4s',
                  animationTimingFunction: 'cubic-bezier(0.37, 0, 0.24, 1)',
                  animationIterationCount: 'infinite',
                }
          }
        >
          <img
            src="/assets/aistudio/hero_peek_cutout.png"
            alt=""
            className="h-full w-full object-contain object-bottom"
            style={{
              filter: 'drop-shadow(-10px 14px 24px rgba(15, 23, 42, 0.22))',
            }}
          />
        </div>
      </div>

      {/* Right-Side Full-Height Sunlit Brick Wall in Far-Right Corner (z-[8]) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 bottom-0 z-[8] w-7 sm:w-10 md:w-12 lg:w-14 xl:w-16 min-[1400px]:w-[104px] 2xl:w-[124px] overflow-hidden select-none"
        style={{
          borderLeft: '2.5px solid #8c5308',
          boxShadow:
            '-16px 0 36px rgba(15, 23, 42, 0.24), -4px 0 12px rgba(92, 48, 4, 0.22)',
        }}
      >
        {/* Staggered Golden Brick Pattern SVG */}
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="brick-sun-wash" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fde047" stopOpacity="0.34" />
              <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#78350f" stopOpacity="0.32" />
            </linearGradient>
            <pattern id="hero-brick-wall" width="92" height="56" patternUnits="userSpaceOnUse">
              {/* Mortar Base */}
              <rect width="92" height="56" fill="#9a5b0c" />

              {/* Row 1 Bricks */}
              <rect x="2" y="2" width="42" height="24" rx="2" fill="#e5a71f" />
              <rect x="2" y="2" width="42" height="4" rx="1" fill="#fad25a" opacity="0.7" />
              <rect x="2" y="22" width="42" height="4" rx="1" fill="#b46e0e" opacity="0.75" />

              <rect x="48" y="2" width="42" height="24" rx="2" fill="#d89416" />
              <rect x="48" y="2" width="42" height="4" rx="1" fill="#f6c744" opacity="0.65" />
              <rect x="48" y="22" width="42" height="4" rx="1" fill="#a8630a" opacity="0.75" />

              {/* Row 2 Staggered Bricks */}
              <rect x="-20" y="30" width="42" height="24" rx="2" fill="#d89416" />
              <rect x="-20" y="30" width="42" height="4" rx="1" fill="#f6c744" opacity="0.65" />
              <rect x="-20" y="50" width="42" height="4" rx="1" fill="#a8630a" opacity="0.75" />

              <rect x="26" y="30" width="42" height="24" rx="2" fill="#eab328" />
              <rect x="26" y="30" width="42" height="4" rx="1" fill="#fde068" opacity="0.75" />
              <rect x="26" y="50" width="42" height="4" rx="1" fill="#b46e0e" opacity="0.75" />

              <rect x="72" y="30" width="42" height="24" rx="2" fill="#ce8912" />
              <rect x="72" y="30" width="42" height="4" rx="1" fill="#f3be3b" opacity="0.6" />
              <rect x="72" y="50" width="42" height="4" rx="1" fill="#9c5a08" opacity="0.75" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-brick-wall)" />
          {/* Warm Diagonal Sunlight Bands Across Brick Wall */}
          <rect width="100%" height="100%" fill="url(#brick-sun-wash)" />
          <path
            d="M0 90 L140 20 L140 120 L0 190 Z M0 310 L140 240 L140 340 L0 410 Z M0 540 L140 470 L140 580 L0 650 Z"
            fill="#fef08a"
            opacity="0.18"
          />
        </svg>

        {/* Left 3D Wall Edge Bevel & Ambient Depth */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-2.5"
          style={{
            background:
              'linear-gradient(90deg, rgba(254, 240, 138, 0.55) 0%, rgba(180, 83, 9, 0.18) 100%)',
          }}
        />
      </div>

      {/* Synchronized Gripping Hand & Fingers Layer Wrapping Around Brick Wall Corner (z-[9]) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 -bottom-1 right-[8px] sm:right-[11px] md:right-[13px] lg:right-[17px] xl:right-[19px] min-[1400px]:right-[55px] 2xl:right-[73px] z-[9] flex items-end justify-end pl-20 sm:pl-28 md:pl-36 lg:pl-44 xl:pl-56 select-none"
      >
        <div
          className="h-[46%] sm:h-[62%] md:h-[76%] lg:h-[88%] xl:h-[90%] 2xl:h-[91%] w-auto aspect-[486/666] will-change-transform origin-[91.8%_70.6%]"
          style={
            prefersReduced
              ? { transform: 'translate3d(0%, 2px, 0) rotate(-4.5deg)' }
              : {
                  animationName: 'hero-wall-peek-fingers',
                  animationDuration: '9.4s',
                  animationTimingFunction: 'cubic-bezier(0.37, 0, 0.24, 1)',
                  animationIterationCount: 'infinite',
                }
          }
        >
          <img
            src="/assets/aistudio/hero_peek_fingers.png"
            alt=""
            className="h-full w-full object-contain object-bottom"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between px-5 pt-10 pb-10 sm:px-8 lg:pt-16 lg:pb-12">
        {/* Top Editorial Metadata Strip */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-5 text-xs font-semibold tracking-wider uppercase"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-code" style={{ color: 'var(--accent-primary)' }}>
              00
            </span>
            <span aria-hidden="true" className="h-px w-7" style={{ backgroundColor: 'var(--border-strong)' }} />
            <span style={{ color: 'var(--text-primary)' }}>{brand.college}</span>
            <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>
              /
            </span>
            <span style={{ color: 'var(--text-secondary)' }}>{brand.course}</span>
          </div>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="inline-flex min-h-[36px] items-center gap-2 rounded-lg border px-3 py-1 text-xs font-medium normal-case tracking-normal cursor-pointer transition-colors"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
            aria-label="Open command palette"
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Command Menu</span>
            <kbd
              className="font-mono-code rounded border px-1.5 py-0.5 text-[10px]"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}
            >
              Ctrl+K
            </kbd>
          </button>
        </motion.div>

        {/* Centerpiece Monumental Typographic Statement */}
        <motion.div
          variants={heroContainerVariants}
          initial={prefersReduced ? false : 'hidden'}
          animate="visible"
          className="my-auto py-10 lg:py-14 space-y-10"
        >
          <div className="space-y-4">
            <h1
              className="select-none leading-[1.06] tracking-[-0.03em]"
              style={{ color: 'var(--text-primary)' }}
            >
              <div ref={nameFirstRef}>
                <MaskedLineReveal delay={0.08} className="pb-[0.18em] pr-[0.14em] -mb-[0.12em]">
                  <span
                    className="block font-serif-editorial italic font-semibold leading-[1.05] text-[clamp(3.3rem,9.2vw,7.4rem)]"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    BASAVARAJ
                  </span>
                </MaskedLineReveal>
              </div>
              <div ref={nameLastRef} className="lg:pl-20">
                <MaskedLineReveal delay={0.2} className="pb-[0.06em] pr-[0.06em]">
                  <span className="block font-display font-extrabold leading-[0.98] text-[clamp(3.1rem,8.4vw,6.8rem)]">
                    B GOWDA
                  </span>
                </MaskedLineReveal>
              </div>
            </h1>

            {/* Role Lockup */}
            <motion.div
              variants={heroItemVariants}
              className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 text-sm font-semibold sm:text-base lg:pl-20"
              style={{ color: 'var(--text-primary)' }}
            >
              <span>Computer Science Student</span>
              <span aria-hidden="true" style={{ color: 'var(--accent-primary)' }}>
                ·
              </span>
              <span>AI &amp; ML Enthusiast</span>
              <span aria-hidden="true" style={{ color: 'var(--accent-primary)' }}>
                ·
              </span>
              <span>Project Builder</span>
            </motion.div>
          </div>

          {/* Asymmetric Bottom Split: Editorial Intro & Magnetic Actions */}
          <div className="grid grid-cols-1 items-end gap-8 pt-2 lg:grid-cols-12">
            <motion.div variants={heroItemVariants} className="lg:col-span-7 flex items-start gap-4 max-w-2xl">
              <span
                aria-hidden="true"
                className="hidden sm:block mt-3 h-px w-10 shrink-0"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              />
              <p
                className="text-base leading-relaxed sm:text-lg"
                style={{ color: 'var(--text-secondary)' }}
              >
                {brand.heroIntro}
              </p>
            </motion.div>

            <motion.div
              variants={heroItemVariants}
              className="lg:col-span-5 flex flex-wrap items-center gap-3 lg:justify-end"
            >
              <MagneticButton
                onClick={() => scrollTo('about')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer shadow-sm"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--accent-contrast-text)',
                }}
              >
                <span>Meet Basavaraj</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo('projects')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <span>Explore Work</span>
              </MagneticButton>
            </motion.div>
          </div>

          {linkNotice && (
            <div
              role="status"
              className="max-w-md rounded-xl border px-4 py-2.5 text-xs"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--accent-border)',
                color: 'var(--text-secondary)',
              }}
            >
              {linkNotice}
            </div>
          )}
        </motion.div>

        {/* Bottom Creative Scroll Story Indicator & Social Links */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.48 }}
          className="flex flex-wrap items-center justify-between gap-4 border-t pt-5"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <button
            type="button"
            onClick={() => scrollTo('about')}
            className="group inline-flex min-h-[40px] items-center gap-3 text-xs font-semibold tracking-wide cursor-pointer transition-opacity hover:opacity-80"
            style={{ color: 'var(--text-primary)' }}
          >
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-9 w-9 items-center justify-center rounded-full border"
              style={{
                borderColor: 'var(--accent-primary)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--accent-primary)',
              }}
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.span>
            <span>Scroll to enter · About Me next</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {socials.map((social) => {
              const Icon =
                social.id === 'github'
                  ? Github
                  : social.id === 'linkedin'
                  ? Linkedin
                  : social.id === 'instagram'
                  ? Instagram
                  : Mail;
              return (
                <MagneticButton
                  key={social.id}
                  strength={0.14}
                  onClick={() => handleSocialClick(social.id, social.url, social.label)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{social.label}</span>
                </MagneticButton>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
