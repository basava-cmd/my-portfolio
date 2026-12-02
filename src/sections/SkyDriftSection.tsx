import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/**
 * Tileable 1440px-wide pink cloud SVG rendered side-by-side twice inside a 200% wrapper
 * so translating -50% produces a mathematically seamless infinite horizontal flow.
 */
function CloudRibbon({
  idPrefix,
  topColor,
  bottomColor,
  highlightColor,
  heightClass,
  pathD,
  highlightD,
}: {
  idPrefix: string;
  topColor: string;
  bottomColor: string;
  highlightColor: string;
  heightClass: string;
  pathD: string;
  highlightD: string;
}) {
  const renderTile = (suffix: string) => (
    <svg
      key={suffix}
      viewBox="0 0 1440 280"
      preserveAspectRatio="none"
      className={`w-1/2 shrink-0 ${heightClass}`}
    >
      <defs>
        <linearGradient id={`${idPrefix}-grad-${suffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={topColor} />
          <stop offset="100%" stopColor={bottomColor} />
        </linearGradient>
      </defs>
      <path d={pathD} fill={`url(#${idPrefix}-grad-${suffix})`} />
      <path d={highlightD} fill={highlightColor} opacity="0.55" />
    </svg>
  );

  return (
    <div className="flex w-[200%] will-change-transform">
      {renderTile('a')}
      {renderTile('b')}
    </div>
  );
}

/**
 * High-detail 3D-shaded layered SVG character suspended beneath a 7-panel pink parachute.
 * All suspension lines connect directly between canopy eyelets and shoulder carabiners.
 */
function ParachuteBoyIllustration({ reduced }: { reduced: boolean }) {
  return (
    <div
      style={
        reduced
          ? undefined
          : {
              animationName: 'parachute-drift',
              animationDuration: '11.5s',
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
            }
      }
      className="relative mx-auto w-[285px] sm:w-[335px] lg:w-[375px] select-none will-change-transform"
    >
      <svg
        viewBox="0 0 380 475"
        fill="none"
        className="h-auto w-full drop-shadow-[0_28px_45px_rgba(12,56,118,0.28)]"
        aria-label="Animated boy floating beneath a pink parachute"
      >
        <defs>
          {/* Canopy 3D Shaded Fabric Gradients */}
          <linearGradient id="canopy-under" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#831843" />
            <stop offset="100%" stopColor="#be185d" />
          </linearGradient>
          <linearGradient id="panel-deep" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#fb71ab" />
            <stop offset="55%" stopColor="#f43f8e" />
            <stop offset="100%" stopColor="#be185d" />
          </linearGradient>
          <linearGradient id="panel-mid" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#ffc2df" />
            <stop offset="55%" stopColor="#ff85bc" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
          <linearGradient id="panel-bright" x1="25%" y1="0%" x2="75%" y2="100%">
            <stop offset="0%" stopColor="#fff0f7" />
            <stop offset="50%" stopColor="#ffb3d7" />
            <stop offset="100%" stopColor="#f472b6" />
          </linearGradient>

          {/* Character 3D Skin & Clothing Gradients */}
          <radialGradient id="boy-skin" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#fbd3b4" />
            <stop offset="65%" stopColor="#eab086" />
            <stop offset="100%" stopColor="#cf885a" />
          </radialGradient>
          <linearGradient id="boy-hoodie" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
          <linearGradient id="boy-pants" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="boy-scarf" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f43f8e" />
            <stop offset="100%" stopColor="#fb7185" />
          </linearGradient>
          <radialGradient id="cheek-blush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fb7185" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Suspension Ropes (taut, connected directly from canopy skirt eyelets to harness carabiners) */}
        <g stroke="#fff1f7" strokeWidth="1.7" strokeOpacity="0.88" strokeLinecap="round">
          <line x1="68" y1="176" x2="167" y2="294" />
          <line x1="110" y1="184" x2="168" y2="294" />
          <line x1="156" y1="188" x2="170" y2="294" />
          <line x1="224" y1="188" x2="210" y2="294" />
          <line x1="270" y1="184" x2="212" y2="294" />
          <line x1="312" y1="176" x2="213" y2="294" />
        </g>

        {/* Detailed 7-Panel Pink Parachute Canopy with subtle breathing fabric motion */}
        <g
          style={
            reduced
              ? undefined
              : {
                  transformOrigin: '190px 44px',
                  animationName: 'canopy-breathe',
                  animationDuration: '4.4s',
                  animationTimingFunction: 'ease-in-out',
                  animationIterationCount: 'infinite',
                }
          }
        >
          {/* Concave Underside Shadow Dome */}
          <path
            d="M46 172 C 95 144, 285 144, 334 172 C 300 194, 80 194, 46 172 Z"
            fill="url(#canopy-under)"
          />

          {/* Panel 1 (Far Left) */}
          <path
            d="M46 172 C 44 102, 102 42, 190 42 C 138 52, 92 104, 86 178 C 72 178, 56 175, 46 172 Z"
            fill="url(#panel-deep)"
          />
          {/* Panel 2 */}
          <path
            d="M86 178 C 92 104, 138 52, 190 42 C 158 58, 130 108, 128 184 C 112 183, 98 181, 86 178 Z"
            fill="url(#panel-mid)"
          />
          {/* Panel 3 */}
          <path
            d="M128 184 C 130 108, 158 58, 190 42 C 176 62, 168 112, 168 188 C 154 188, 140 186, 128 184 Z"
            fill="url(#panel-bright)"
          />
          {/* Panel 4 (Center Crown) */}
          <path
            d="M168 188 C 168 112, 176 62, 190 42 C 204 62, 212 112, 212 188 C 198 189, 182 189, 168 188 Z"
            fill="url(#panel-mid)"
          />
          {/* Panel 5 */}
          <path
            d="M212 188 C 212 112, 204 62, 190 42 C 222 58, 250 108, 252 184 C 240 186, 226 188, 212 188 Z"
            fill="url(#panel-bright)"
          />
          {/* Panel 6 */}
          <path
            d="M252 184 C 250 108, 222 58, 190 42 C 242 52, 288 104, 294 178 C 282 181, 268 183, 252 184 Z"
            fill="url(#panel-mid)"
          />
          {/* Panel 7 (Far Right) */}
          <path
            d="M294 178 C 288 104, 242 52, 190 42 C 278 42, 336 102, 334 172 C 324 175, 308 178, 294 178 Z"
            fill="url(#panel-deep)"
          />

          {/* Top Canopy Crown Cap & Specular Sunlit Rim */}
          <ellipse cx="190" cy="44" rx="14" ry="5" fill="#fff0f7" opacity="0.9" />
          <path
            d="M54 152 C 62 94, 114 48, 190 44"
            stroke="#ffffff"
            strokeOpacity="0.48"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Rib Seam Highlights & Skirt Eyelets */}
          <g stroke="#ffffff" strokeOpacity="0.38" strokeWidth="1.2">
            <path d="M86 178 C 92 104, 138 52, 190 42" />
            <path d="M128 184 C 130 108, 158 58, 190 42" />
            <path d="M168 188 C 168 112, 176 62, 190 42" />
            <path d="M212 188 C 212 112, 204 62, 190 42" />
            <path d="M252 184 C 250 108, 222 58, 190 42" />
            <path d="M294 178 C 288 104, 242 52, 190 42" />
          </g>
          {[
            [68, 176],
            [110, 184],
            [156, 188],
            [224, 188],
            [270, 184],
            [312, 176],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="2.6" fill="#fff0f7" stroke="#be185d" strokeWidth="1" />
          ))}
        </g>

        {/* Cute 3D-Shaded Parachute Boy */}
        <g>
          {/* Fluttering Coral-Pink Scarf Trailing in the Breeze */}
          <g
            style={
              reduced
                ? undefined
                : {
                    transformOrigin: '176px 314px',
                    animationName: 'sky-scarf-wave',
                    animationDuration: '2.8s',
                    animationTimingFunction: 'ease-in-out',
                    animationIterationCount: 'infinite',
                  }
            }
          >
            <path
              d="M174 313 C 154 310, 134 318, 122 308 C 117 314, 119 322, 128 326 C 142 332, 158 325, 175 322 Z"
              fill="url(#boy-scarf)"
            />
          </g>

          {/* Left Dangling Leg & Sneaker */}
          <g
            style={
              reduced
                ? undefined
                : {
                    transformOrigin: '178px 368px',
                    animationName: 'sky-leg-swing',
                    animationDuration: '3.6s',
                    animationTimingFunction: 'ease-in-out',
                    animationIterationCount: 'infinite',
                  }
            }
          >
            <path
              d="M170 366 L 164 408 C 163 414, 175 416, 179 410 L 186 368 Z"
              fill="url(#boy-pants)"
            />
            {/* Sneaker */}
            <path
              d="M161 407 C 157 412, 158 421, 166 422 L 184 422 C 188 422, 190 417, 186 413 L 178 408 Z"
              fill="#f43f8e"
            />
            <path d="M160 419 L 187 419 L 185 423 L 163 423 Z" fill="#ffffff" />
          </g>

          {/* Right Dangling Leg & Sneaker (phase-offset swing) */}
          <g
            style={
              reduced
                ? undefined
                : {
                    transformOrigin: '202px 368px',
                    animationName: 'sky-leg-swing',
                    animationDuration: '3.6s',
                    animationDelay: '-1.5s',
                    animationTimingFunction: 'ease-in-out',
                    animationIterationCount: 'infinite',
                  }
            }
          >
            <path
              d="M194 368 L 198 411 C 200 417, 212 415, 213 409 L 210 366 Z"
              fill="url(#boy-pants)"
            />
            {/* Sneaker */}
            <path
              d="M196 409 C 194 415, 196 422, 204 423 L 222 423 C 226 423, 227 418, 223 414 L 212 409 Z"
              fill="#ec4899"
            />
            <path d="M197 420 L 224 420 L 222 424 L 200 424 Z" fill="#ffffff" />
          </g>

          {/* Arms Reaching Up to Hold Harness Risers */}
          <path
            d="M170 318 C 154 312, 152 298, 165 292 C 170 290, 174 295, 172 301 L 166 307 Z"
            fill="url(#boy-hoodie)"
          />
          <circle cx="167" cy="294" r="6.5" fill="url(#boy-skin)" />

          <path
            d="M210 318 C 226 312, 228 298, 215 292 C 210 290, 206 295, 208 301 L 214 307 Z"
            fill="url(#boy-hoodie)"
          />
          <circle cx="213" cy="294" r="6.5" fill="url(#boy-skin)" />

          {/* Rounded 3D-Shaded Jacket Torso */}
          <path
            d="M167 314 C 167 305, 213 305, 213 314 L 216 364 C 216 372, 164 372, 164 364 Z"
            fill="url(#boy-hoodie)"
          />

          {/* Parachute Chest & Shoulder Harness + Metal Carabiners */}
          <path d="M168 295 L 176 368" stroke="#be185d" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M212 295 L 204 368" stroke="#be185d" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="165" y="340" width="50" height="7" rx="3.5" fill="#9d174d" />
          <rect x="184" y="339" width="12" height="9" rx="2.5" fill="#e2e8f0" />
          <circle cx="168" cy="294" r="4" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          <circle cx="212" cy="294" r="4" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />

          {/* Scarf Collar Wrap */}
          <rect x="172" y="308" width="36" height="11" rx="5.5" fill="url(#boy-scarf)" />

          {/* Head, Ears & Joyful Expression */}
          <circle cx="164" cy="283" r="6.5" fill="url(#boy-skin)" />
          <circle cx="216" cy="283" r="6.5" fill="url(#boy-skin)" />
          <circle cx="190" cy="280" r="27" fill="url(#boy-skin)" />

          {/* Rosy Cheek Blush */}
          <circle cx="176" cy="287" r="7.5" fill="url(#cheek-blush)" />
          <circle cx="204" cy="287" r="7.5" fill="url(#cheek-blush)" />

          {/* Expressive Blinking Eyes */}
          <g
            style={
              reduced
                ? undefined
                : {
                    transformOrigin: '190px 279px',
                    animationName: 'sky-eye-blink',
                    animationDuration: '4.8s',
                    animationTimingFunction: 'ease-in-out',
                    animationIterationCount: 'infinite',
                  }
            }
          >
            <ellipse cx="180" cy="279" rx="3.3" ry="4" fill="#1e293b" />
            <ellipse cx="200" cy="279" rx="3.3" ry="4" fill="#1e293b" />
            <circle cx="181.2" cy="277.6" r="1.2" fill="#ffffff" />
            <circle cx="201.2" cy="277.6" r="1.2" fill="#ffffff" />
          </g>

          {/* Soft Brows & Joyful Smile */}
          <path d="M175 271 Q 180 268.5 184 271" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M196 271 Q 200 268.5 205 271" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M183 291 Q 190 298 197 291" stroke="#9a3412" strokeWidth="2.1" strokeLinecap="round" />

          {/* Wind-Swept Curly Hair Tufts */}
          <path
            d="M161 278 C 157 262, 168 246, 186 245 C 198 242, 215 247, 220 262 C 223 269, 221 276, 217 280 C 213 268, 204 263, 195 266 C 186 268, 178 263, 169 271 C 166 274, 164 277, 161 278 Z"
            fill="#1e293b"
          />
          <circle cx="177" cy="252" r="9" fill="#1e293b" />
          <circle cx="192" cy="249" r="10.5" fill="#1e293b" />
          <circle cx="207" cy="253" r="8.5" fill="#1e293b" />
          <path d="M182 248 Q 192 243 203 249" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
        </g>
      </svg>
    </div>
  );
}

export function SkyDriftSection() {
  const prefersReduced = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const cloudsFarY = useTransform(scrollYProgress, [0, 1], [-24, 24]);
  const cloudsMidY = useTransform(scrollYProgress, [0, 1], [-42, 42]);
  const cloudsNearY = useTransform(scrollYProgress, [0, 1], [-64, 52]);
  const boyScrollY = useTransform(scrollYProgress, [0, 1], [38, -54]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.sky-reveal-item', {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.11,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 72%',
          once: true,
        },
      });
    }, el);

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
      id="motion-scene"
      onPointerMove={handlePointerMove}
      aria-label="Dreamy animated sky scene"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-b select-none"
      style={{
        borderColor: 'var(--border-subtle)',
        background:
          'linear-gradient(180deg, #1d70e8 0%, #3d95f7 34%, #6ec0ff 68%, #b9e5ff 100%)',
      }}
    >
      {/* Luminous Sunlit Atmospheric Sky Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 48% at 72% 20%, rgba(255, 240, 248, 0.52) 0%, rgba(255, 198, 226, 0.2) 45%, transparent 72%), radial-gradient(ellipse 65% 45% at 22% 82%, rgba(255, 182, 217, 0.35) 0%, transparent 70%)',
        }}
      />

      {/* CLOUD LAYER 1: Far High-Altitude Flowing Pink Clouds (slowest parallax) */}
      <motion.div
        aria-hidden="true"
        style={{
          y: prefersReduced ? 0 : cloudsFarY,
          x: prefersReduced ? 0 : pointer.x * -10,
        }}
        className="pointer-events-none absolute inset-x-0 top-[4%] opacity-75"
      >
        <div
          style={
            prefersReduced
              ? undefined
              : {
                  animationName: 'sky-cloud-marquee',
                  animationDuration: '74s',
                  animationTimingFunction: 'linear',
                  animationIterationCount: 'infinite',
                }
          }
        >
          <CloudRibbon
            idPrefix="far-pink"
            topColor="#ffeef6"
            bottomColor="#ffc8e2"
            highlightColor="#ffffff"
            heightClass="h-36 sm:h-48 lg:h-56"
            pathD="M0,180 C90,150 140,105 230,115 C285,68 385,68 445,112 C515,92 590,122 650,155 C720,120 800,82 900,102 C970,58 1090,68 1155,118 C1230,98 1315,125 1375,160 C1405,170 1425,176 1440,180 L1440,280 L0,280 Z"
            highlightD="M240,120 C300,78 375,80 430,116 C370,110 300,112 240,120 Z M910,106 C975,68 1075,74 1135,118 C1065,112 975,110 910,106 Z"
          />
        </div>
      </motion.div>

      {/* CLOUD LAYER 2: Midground Soft Cotton-Candy Pink Cloud Banks */}
      <motion.div
        aria-hidden="true"
        style={{
          y: prefersReduced ? 0 : cloudsMidY,
          x: prefersReduced ? 0 : pointer.x * -20,
        }}
        className="pointer-events-none absolute inset-x-0 bottom-[12%] opacity-90"
      >
        <div
          style={
            prefersReduced
              ? undefined
              : {
                  animationName: 'sky-cloud-marquee',
                  animationDuration: '46s',
                  animationTimingFunction: 'linear',
                  animationIterationCount: 'infinite',
                }
          }
        >
          <CloudRibbon
            idPrefix="mid-pink"
            topColor="#ffd9ec"
            bottomColor="#ff8dc2"
            highlightColor="#fff7fb"
            heightClass="h-44 sm:h-60 lg:h-72"
            pathD="M0,195 C85,155 170,118 270,132 C345,70 480,68 565,125 C645,98 730,122 795,158 C865,100 985,82 1085,122 C1165,78 1285,88 1365,148 C1400,170 1422,185 1440,195 L1440,280 L0,280 Z"
            highlightD="M348,118 C405,78 485,80 548,124 C480,112 405,110 348,118 Z M890,124 C955,90 1030,92 1080,125 C1015,116 945,116 890,124 Z"
          />
        </div>
      </motion.div>

      {/* Main Responsive Stage: Non-Colliding Expressive Typography (Left) & Parachute Boy (Right) */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between px-5 py-14 sm:px-8 lg:py-20">
        <div aria-hidden="true" />

        <div className="my-auto grid grid-cols-1 items-center gap-6 py-6 lg:grid-cols-12 lg:gap-10">
          {/* Expressive Typography Safe Zone */}
          <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
            <h2
              className="leading-[0.98] tracking-[-0.03em] text-white"
              style={{
                textShadow: '0 14px 40px rgba(13, 56, 122, 0.34)',
                textWrap: 'balance',
              }}
            >
              <span className="sky-reveal-item block">
                <motion.span
                  animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
                  transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-block font-serif-editorial italic font-semibold text-[clamp(3rem,6.8vw,5.8rem)]"
                >
                  dream.
                </motion.span>
              </span>
              <span className="sky-reveal-item block">
                <motion.span
                  animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
                  transition={{ duration: 5.8, delay: 0.65, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-block font-display font-extrabold text-[clamp(2.85rem,6.4vw,5.45rem)]"
                >
                  design.
                </motion.span>
              </span>
              <span className="sky-reveal-item block">
                <motion.span
                  animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
                  transition={{ duration: 6.2, delay: 1.3, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-block font-serif-editorial italic font-semibold text-[clamp(3rem,6.8vw,5.8rem)]"
                >
                  develop.
                </motion.span>
              </span>
            </h2>
          </div>

          {/* Cute 3D-Styled Animated Parachute Boy */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <motion.div
              style={{
                y: prefersReduced ? 0 : boyScrollY,
                x: prefersReduced ? 0 : pointer.x * 18,
              }}
            >
              <ParachuteBoyIllustration reduced={prefersReduced} />
            </motion.div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="relative z-30 flex justify-center lg:justify-start pt-2">
          <a
            href="#journey"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="group inline-flex min-h-[42px] items-center gap-3 text-xs font-semibold tracking-wide text-white drop-shadow-sm transition-opacity hover:opacity-85"
          >
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-white/20 backdrop-blur-xs"
            >
              <ArrowDown className="h-3.5 w-3.5 text-white" aria-hidden="true" />
            </motion.span>
            <span>Scroll to my journey</span>
          </a>
        </div>
      </div>

      {/* CLOUD LAYER 3: Foreground Lush Pink Billows Along Lower Horizon (fastest parallax) */}
      <motion.div
        aria-hidden="true"
        style={{
          y: prefersReduced ? 0 : cloudsNearY,
          x: prefersReduced ? 0 : pointer.x * -32,
        }}
        className="pointer-events-none absolute inset-x-0 -bottom-4 z-10 opacity-95"
      >
        <div
          style={
            prefersReduced
              ? undefined
              : {
                  animationName: 'sky-cloud-marquee',
                  animationDuration: '30s',
                  animationTimingFunction: 'linear',
                  animationIterationCount: 'infinite',
                }
          }
        >
          <CloudRibbon
            idPrefix="near-pink"
            topColor="#ffb8db"
            bottomColor="#ff74b4"
            highlightColor="#ffeef6"
            heightClass="h-32 sm:h-44 lg:h-52"
            pathD="M0,188 C75,130 165,98 260,126 C350,62 490,64 585,124 C670,84 780,104 865,152 C955,88 1095,74 1195,128 C1275,96 1375,122 1440,188 L1440,280 L0,280 Z"
            highlightD="M360,112 C425,74 505,78 570,120 C495,108 420,106 360,112 Z M965,122 C1040,86 1130,90 1185,128 C1110,116 1030,114 965,122 Z"
          />
        </div>
      </motion.div>
    </section>
  );
}
