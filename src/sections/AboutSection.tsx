import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'motion/react';
import { User } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { usePortfolioStore } from '../context/PortfolioStoreContext';
import { ParallaxLayer, TiltSpotlightCard } from '../components/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

const REFERENCE_PORTRAIT_ASSET = '/assets/aistudio/Dream._Design._Develop_7f497980.png';

/**
 * Tileable soft lavender & orchid cloud layer along the lower horizon of the About section.
 */
function AboutLavenderClouds({
  idPrefix,
  topColor,
  midColor,
  bottomColor,
  highlightColor,
  heightClass,
  puffCenters,
  baseWavePath,
}: {
  idPrefix: string;
  topColor: string;
  midColor: string;
  bottomColor: string;
  highlightColor: string;
  heightClass: string;
  puffCenters: Array<{ cx: number; cy: number; r: number }>;
  baseWavePath: string;
}) {
  const renderTile = (suffix: string) => (
    <svg
      key={suffix}
      viewBox="0 0 1440 240"
      preserveAspectRatio="none"
      className={`w-1/2 shrink-0 ${heightClass}`}
    >
      <defs>
        <linearGradient id={`${idPrefix}-grad-${suffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={topColor} />
          <stop offset="55%" stopColor={midColor} />
          <stop offset="100%" stopColor={bottomColor} />
        </linearGradient>
        <radialGradient id={`${idPrefix}-puff-${suffix}`} cx="42%" cy="28%" r="68%">
          <stop offset="0%" stopColor={highlightColor} />
          <stop offset="58%" stopColor={topColor} />
          <stop offset="100%" stopColor={midColor} />
        </radialGradient>
      </defs>

      {puffCenters.map((puff, i) => (
        <circle
          key={i}
          cx={puff.cx}
          cy={puff.cy}
          r={puff.r}
          fill={`url(#${idPrefix}-puff-${suffix})`}
        />
      ))}
      <path d={baseWavePath} fill={`url(#${idPrefix}-grad-${suffix})`} />
    </svg>
  );

  return (
    <div className="flex w-[200%] will-change-transform">
      {renderTile('a')}
      {renderTile('b')}
    </div>
  );
}

export function AboutSection() {
  const { brand, aboutContent } = usePortfolioStore();
  const prefersReduced = useReducedMotion() ?? false;
  const [photoError, setPhotoError] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const sectionRef = useRef<HTMLElement>(null);
  const photoFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (photoFrameRef.current) {
        gsap.fromTo(
          photoFrameRef.current,
          { y: 34, scale: 0.96, opacity: 0.35 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              end: 'top 25%',
              scrub: 0.65,
            },
          },
        );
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

  return (
    <section
      ref={sectionRef}
      id="about"
      onPointerMove={handlePointerMove}
      className="relative min-h-[90vh] overflow-hidden border-b pt-20 pb-28 lg:pt-24 lg:pb-36"
      style={{
        borderColor: 'rgba(139, 92, 246, 0.22)',
        background:
          'linear-gradient(145deg, #fcfaff 0%, #f5eeff 46%, #ece0ff 100%)',
      }}
    >
      {/* Luminous Soft Lavender Atmospheric Blooms */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 58% at 26% 48%, rgba(196, 165, 255, 0.52) 0%, rgba(233, 213, 255, 0.24) 48%, transparent 76%), radial-gradient(ellipse 50% 44% at 82% 24%, rgba(255, 255, 255, 0.85) 0%, transparent 72%)',
        }}
      />

      {/* Subtle Ambient Lavender Dot Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: 'radial-gradient(rgba(124, 58, 237, 0.2) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      <div className="relative z-30 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT 6 Cols: Large Sharp Portrait Composition Framed Cleanly Without Reference Text */}
          <ParallaxLayer offset={20} className="lg:col-span-6">
            <div
              ref={photoFrameRef}
              className="relative mx-auto w-full max-w-[540px] lg:mx-0"
            >
              {/* Soft Translucent Circular Lavender Halo Behind Portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-5 sm:-inset-7 rounded-[2.75rem]"
                style={{
                  background:
                    'radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.82) 0%, rgba(233, 213, 255, 0.45) 56%, transparent 78%)',
                  filter: 'blur(18px)',
                }}
              />

              <TiltSpotlightCard
                maxTilt={2.6}
                className="group relative overflow-hidden rounded-[2.25rem] border-2 border-white/90 bg-[#f6efff]"
                style={{
                  boxShadow: '0 32px 72px -18px rgba(91, 33, 182, 0.3)',
                }}
              >
                {/* Exact 952:841 frame displaying only the portrait, orbital ring, 3D tech icons, and clouds (zero navbar/text) */}
                <div
                  data-cursor-label="Portrait"
                  className="relative aspect-[952/841] w-full overflow-hidden"
                >
                  {!photoError ? (
                    <img
                      src={REFERENCE_PORTRAIT_ASSET}
                      alt={`${brand.fullName} — ${brand.shortRole}`}
                      referrerPolicy="no-referrer"
                      onError={() => setPhotoError(true)}
                      className="absolute left-[-75.63%] top-[-11.89%] h-[111.89%] w-[175.63%] max-w-none select-none transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-purple-50 to-purple-100 p-8 text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-200 bg-white text-purple-600">
                        <User className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <p className="font-display text-lg font-bold text-[#18122b]">
                        {brand.fullName}
                      </p>
                    </div>
                  )}
                </div>
              </TiltSpotlightCard>
            </div>
          </ParallaxLayer>

          {/* RIGHT 6 Cols: Original About Section Content Preserved Intact */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <p
                className="text-xs font-semibold tracking-wider uppercase"
                style={{ color: '#7c3aed' }}
              >
                01. About Me
              </p>
              <h2
                className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08]"
                style={{ color: '#18122b', textWrap: 'balance' }}
              >
                {aboutContent.headline.includes('engineering') ? (
                  <>
                    Curious by nature,{' '}
                    <span
                      className="font-serif-editorial italic font-semibold"
                      style={{ color: '#7c3aed' }}
                    >
                      engineering
                    </span>{' '}
                    with purpose.
                  </>
                ) : (
                  aboutContent.headline
                )}
              </h2>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5 text-base leading-relaxed sm:text-[1.06rem]"
              style={{ color: '#4c3d6b' }}
            >
              {aboutContent.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </motion.div>

            {/* Hairline Personal Focus Specification Grid */}
            <div
              className="grid grid-cols-1 gap-x-8 gap-y-5 border-t pt-7 sm:grid-cols-2"
              style={{ borderColor: 'rgba(124, 58, 237, 0.16)' }}
            >
              {portfolioData.about.focusAreas.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.06 * idx, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-1.5 border-b pb-4"
                  style={{ borderColor: 'rgba(124, 58, 237, 0.14)' }}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: '#6b5a8e' }}>
                    <span className="font-mono-code" style={{ color: '#7c3aed' }}>
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  <div className="text-sm font-semibold leading-snug" style={{ color: '#18122b' }}>
                    {item.value}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM LAYER 1: Soft Distant Lavender Clouds */}
      <motion.div
        aria-hidden="true"
        style={{ x: prefersReduced ? 0 : pointer.x * -10 }}
        className="pointer-events-none absolute inset-x-0 bottom-2 z-10 opacity-85"
      >
        <div
          style={
            prefersReduced
              ? undefined
              : {
                  animationName: 'sky-cloud-marquee',
                  animationDuration: '64s',
                  animationTimingFunction: 'linear',
                  animationIterationCount: 'infinite',
                }
          }
        >
          <AboutLavenderClouds
            idPrefix="about-far"
            topColor="#f5e9ff"
            midColor="#e4ccff"
            bottomColor="#d5b3ff"
            highlightColor="#ffffff"
            heightClass="h-28 sm:h-36 lg:h-44"
            puffCenters={[
              { cx: 110, cy: 165, r: 78 },
              { cx: 245, cy: 145, r: 90 },
              { cx: 410, cy: 162, r: 82 },
              { cx: 585, cy: 140, r: 96 },
              { cx: 760, cy: 158, r: 84 },
              { cx: 935, cy: 144, r: 92 },
              { cx: 1110, cy: 160, r: 82 },
              { cx: 1290, cy: 142, r: 94 },
              { cx: 1410, cy: 168, r: 76 },
            ]}
            baseWavePath="M0,175 C180,142 380,182 580,152 C780,126 980,174 1180,148 C1310,134 1385,155 1440,175 L1440,240 L0,240 Z"
          />
        </div>
      </motion.div>

      {/* BOTTOM LAYER 2: Foreground Soft Orchid-Purple Atmospheric Clouds */}
      <motion.div
        aria-hidden="true"
        style={{ x: prefersReduced ? 0 : pointer.x * -20 }}
        className="pointer-events-none absolute inset-x-0 -bottom-4 z-20 opacity-95"
      >
        <div
          style={
            prefersReduced
              ? undefined
              : {
                  animationName: 'sky-cloud-marquee',
                  animationDuration: '40s',
                  animationTimingFunction: 'linear',
                  animationIterationCount: 'infinite',
                }
          }
        >
          <AboutLavenderClouds
            idPrefix="about-near"
            topColor="#fdf4ff"
            midColor="#f0abfc"
            bottomColor="#d8b4fe"
            highlightColor="#ffffff"
            heightClass="h-24 sm:h-32 lg:h-40"
            puffCenters={[
              { cx: 80, cy: 180, r: 76 },
              { cx: 225, cy: 158, r: 88 },
              { cx: 385, cy: 178, r: 78 },
              { cx: 545, cy: 156, r: 92 },
              { cx: 710, cy: 176, r: 80 },
              { cx: 885, cy: 154, r: 94 },
              { cx: 1055, cy: 174, r: 82 },
              { cx: 1230, cy: 158, r: 90 },
              { cx: 1385, cy: 178, r: 78 },
            ]}
            baseWavePath="M0,186 C160,158 350,194 540,168 C730,144 930,186 1140,164 C1280,148 1375,170 1440,186 L1440,240 L0,240 Z"
          />
        </div>
      </motion.div>
    </section>
  );
}
