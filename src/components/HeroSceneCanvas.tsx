import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

interface HeroSceneCanvasProps {
  pointerX: number;
  pointerY: number;
}

interface BirdSpec {
  id: string;
  size: number;
  variant: 'black' | 'white';
  direction: 'ltr' | 'rtl';
  top: string;
  duration: number;
  delay: number;
  flapDuration: number;
  arcAmplitude: number;
  opacity: number;
}

const SKY_FLOCK: BirdSpec[] = [
  // Big Hero Birds (Fuller Black & Soft White silhouettes, light atmospheric opacity)
  {
    id: 'hero-black-1',
    size: 106,
    variant: 'black',
    direction: 'ltr',
    top: '13%',
    duration: 27,
    delay: -6,
    flapDuration: 1.65,
    arcAmplitude: 22,
    opacity: 0.72,
  },
  {
    id: 'hero-white-1',
    size: 100,
    variant: 'white',
    direction: 'rtl',
    top: '21%',
    duration: 30,
    delay: -11,
    flapDuration: 1.75,
    arcAmplitude: 20,
    opacity: 0.86,
  },
  {
    id: 'hero-black-2',
    size: 92,
    variant: 'black',
    direction: 'rtl',
    top: '46%',
    duration: 33,
    delay: -20,
    flapDuration: 1.82,
    arcAmplitude: 18,
    opacity: 0.65,
  },
  {
    id: 'hero-white-2',
    size: 96,
    variant: 'white',
    direction: 'ltr',
    top: '35%',
    duration: 29,
    delay: -16,
    flapDuration: 1.7,
    arcAmplitude: 20,
    opacity: 0.82,
  },

  // Midground Birds (Mixed Black & White)
  {
    id: 'mid-white-1',
    size: 62,
    variant: 'white',
    direction: 'ltr',
    top: '17%',
    duration: 24,
    delay: -3,
    flapDuration: 1.38,
    arcAmplitude: 14,
    opacity: 0.76,
  },
  {
    id: 'mid-black-1',
    size: 66,
    variant: 'black',
    direction: 'ltr',
    top: '27%',
    duration: 26,
    delay: -14,
    flapDuration: 1.44,
    arcAmplitude: 16,
    opacity: 0.58,
  },
  {
    id: 'mid-white-2',
    size: 58,
    variant: 'white',
    direction: 'rtl',
    top: '41%',
    duration: 28,
    delay: -7,
    flapDuration: 1.32,
    arcAmplitude: 14,
    opacity: 0.72,
  },
  {
    id: 'mid-black-2',
    size: 60,
    variant: 'black',
    direction: 'rtl',
    top: '11%',
    duration: 25,
    delay: -18,
    flapDuration: 1.38,
    arcAmplitude: 15,
    opacity: 0.56,
  },

  // Small Distant High-Altitude Flock
  {
    id: 'small-black-1',
    size: 38,
    variant: 'black',
    direction: 'ltr',
    top: '8%',
    duration: 32,
    delay: -9,
    flapDuration: 1.05,
    arcAmplitude: 10,
    opacity: 0.44,
  },
  {
    id: 'small-white-1',
    size: 36,
    variant: 'white',
    direction: 'ltr',
    top: '11%',
    duration: 32,
    delay: -10.2,
    flapDuration: 1.02,
    arcAmplitude: 10,
    opacity: 0.64,
  },
  {
    id: 'small-black-2',
    size: 34,
    variant: 'black',
    direction: 'rtl',
    top: '29%',
    duration: 35,
    delay: -24,
    flapDuration: 0.98,
    arcAmplitude: 9,
    opacity: 0.42,
  },
  {
    id: 'small-white-2',
    size: 40,
    variant: 'white',
    direction: 'rtl',
    top: '33%',
    duration: 35,
    delay: -25.1,
    flapDuration: 1.06,
    arcAmplitude: 10,
    opacity: 0.62,
  },
];

function FlyingBird({ bird }: { bird: BirdSpec }) {
  const isLtr = bird.direction === 'ltr';
  const bodyFill = bird.variant === 'black' ? '#242b3a' : 'rgba(255, 255, 255, 0.94)';
  const farWingFill = bird.variant === 'black' ? '#3b4459' : 'rgba(226, 232, 240, 0.88)';
  const outlineStroke =
    bird.variant === 'black' ? 'rgba(255, 255, 255, 0.16)' : 'rgba(51, 65, 85, 0.2)';
  const height = Math.round(bird.size * 0.68);

  return (
    <div
      style={{
        top: bird.top,
        opacity: bird.opacity,
        animationName: isLtr ? 'bird-fly-ltr' : 'bird-fly-rtl',
        animationDuration: `${bird.duration}s`,
        animationDelay: `${bird.delay}s`,
        animationTimingFunction: 'linear',
        animationIterationCount: 'infinite',
      }}
      className="absolute left-0 will-change-transform"
    >
      <div style={{ transform: isLtr ? 'none' : 'scaleX(-1)' }}>
        <svg
          width={bird.size}
          height={height}
          viewBox="0 0 140 96"
          fill="none"
          overflow="visible"
        >
          {/* Far Wing (broad, feathered depth layer) */}
          <g
            style={{
              transformOrigin: '72px 52px',
              animationName: 'bird-wing-far',
              animationDuration: `${bird.flapDuration}s`,
              animationDelay: `${bird.delay * 0.17}s`,
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
            }}
          >
            <path
              d="M66 52 C 70 30, 86 12, 114 8 C 110 18, 104 26, 97 34 C 92 40, 84 48, 76 53 Z"
              fill={farWingFill}
              stroke={outlineStroke}
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </g>

          {/* Fuller Plump Body, Rounded Chest, Head, Beak & Fanned Tail */}
          <path
            d="M15 48 L 40 46 C 52 40, 72 38, 88 41 C 95 36, 104 35, 110 40 C 113 42, 115 44, 123 46 L 113 51 C 107 57, 94 62, 76 62 C 59 62, 46 58, 37 55 L 13 60 L 21 53 Z"
            fill={bodyFill}
            stroke={outlineStroke}
            strokeWidth="1.05"
            strokeLinejoin="round"
          />

          {/* Broad Feathered Near Wing */}
          <g
            style={{
              transformOrigin: '66px 51px',
              animationName: 'bird-wing-near',
              animationDuration: `${bird.flapDuration}s`,
              animationDelay: `${bird.delay * 0.17}s`,
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
            }}
          >
            <path
              d="M48 51 C 52 25, 68 8, 98 3 C 96 13, 91 21, 86 28 L 93 26 C 88 35, 82 42, 75 48 C 68 53, 58 55, 48 51 Z"
              fill={bodyFill}
              stroke={outlineStroke}
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * Cohesive living horizon & atmospheric storytelling environment for the Hero opening screen.
 * Features drifting translucent clouds, realistic black & white flying birds across 3 depth tiers,
 * and layered parallax horizon ridges calibrated dynamically to all 5 CSS theme palettes.
 */
export function HeroSceneCanvas({ pointerX, pointerY }: HeroSceneCanvasProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const ridgeFarY = useTransform(scrollY, [0, 700], [0, 50]);
  const ridgeMidY = useTransform(scrollY, [0, 700], [0, 85]);
  const ridgeNearY = useTransform(scrollY, [0, 700], [0, 120]);
  const sunScale = useTransform(scrollY, [0, 600], [1, 1.18]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Multi-layered Luminous Atmospheric Sky Gradients */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 55% at 74% 24%, var(--accent-secondary-soft) 0%, transparent 66%), radial-gradient(ellipse 64% 52% at 18% 30%, var(--accent-soft) 0%, transparent 68%)',
        }}
      />

      {/* Soft Solar Glow Orb on Horizon */}
      <motion.div
        style={{
          scale: prefersReduced ? 1 : sunScale,
          x: prefersReduced ? 0 : pointerX * -14,
          y: prefersReduced ? 0 : pointerY * -10,
          background:
            'radial-gradient(circle, var(--accent-tertiary) 0%, var(--accent-secondary-soft) 45%, transparent 72%)',
        }}
        className="absolute right-[10%] top-[14%] h-56 w-56 sm:h-80 sm:w-80 rounded-full opacity-55 blur-2xl"
      />

      {/* Drifting Painterly Cloud Layer 1 */}
      <motion.svg
        viewBox="0 0 1440 320"
        className="absolute top-[8%] left-0 w-[130%] max-w-none opacity-45"
        animate={prefersReduced ? undefined : { x: ['-4%', '3%', '-4%'] }}
        transition={{ duration: 36, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M120,160 Q180,110 260,130 Q320,85 410,120 Q480,105 530,150 Q580,175 490,185 L150,185 Q95,180 120,160 Z"
          fill="var(--bg-elevated)"
        />
        <path
          d="M840,120 Q900,70 990,95 Q1070,55 1160,95 Q1230,85 1270,130 Q1310,160 1210,165 L870,165 Q810,155 840,120 Z"
          fill="var(--bg-elevated)"
        />
      </motion.svg>

      {/* Drifting Painterly Cloud Layer 2 */}
      <motion.svg
        viewBox="0 0 1440 240"
        className="absolute top-[24%] -left-[12%] w-[128%] max-w-none opacity-35"
        animate={prefersReduced ? undefined : { x: ['3%', '-5%', '3%'] }}
        transition={{ duration: 44, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M460,135 Q530,85 620,108 Q695,70 785,105 Q845,98 880,138 Q915,165 820,170 L495,170 Q430,162 460,135 Z"
          fill="var(--bg-elevated)"
        />
      </motion.svg>

      {/* Realistic Flying Birds (Big Black & White Hero Flyers, Midground, & Small Distant Flock) */}
      {!prefersReduced && (
        <motion.div
          style={{
            x: pointerX * 12,
            y: pointerY * 8,
          }}
          className="absolute inset-x-0 top-[6%] h-[62%] overflow-hidden"
        >
          {SKY_FLOCK.map((bird) => (
            <FlyingBird key={bird.id} bird={bird} />
          ))}
        </motion.div>
      )}

      {/* Layered Topographic Horizon Ridges (scroll + pointer parallax) */}
      <motion.svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        style={{
          y: prefersReduced ? 0 : ridgeFarY,
          x: prefersReduced ? 0 : pointerX * 8,
        }}
        className="absolute bottom-0 left-[-4%] w-[108%] h-44 sm:h-60 opacity-45"
      >
        <path
          d="M0,180 C240,95 460,220 740,145 C1010,72 1230,185 1440,120 L1440,320 L0,320 Z"
          fill="var(--accent-secondary-soft)"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        style={{
          y: prefersReduced ? 0 : ridgeMidY,
          x: prefersReduced ? 0 : pointerX * 15,
        }}
        className="absolute bottom-0 left-[-4%] w-[108%] h-36 sm:h-48 opacity-65"
      >
        <path
          d="M0,210 C310,125 560,245 860,165 C1120,96 1280,205 1440,175 L1440,320 L0,320 Z"
          fill="var(--bg-secondary)"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        style={{
          y: prefersReduced ? 0 : ridgeNearY,
          x: prefersReduced ? 0 : pointerX * 22,
        }}
        className="absolute -bottom-2 left-[-4%] w-[108%] h-24 sm:h-32 opacity-90"
      >
        <path
          d="M0,130 C360,70 680,175 1040,105 C1240,68 1360,120 1440,100 L1440,220 L0,220 Z"
          fill="var(--bg-primary)"
        />
        <path
          d="M0,130 C360,70 680,175 1040,105 C1240,68 1360,120 1440,100"
          fill="none"
          stroke="var(--accent-border)"
          strokeWidth="1.5"
        />
      </motion.svg>
    </div>
  );
}
