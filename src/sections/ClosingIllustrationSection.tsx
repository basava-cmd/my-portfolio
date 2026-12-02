import React from 'react';
import { useReducedMotion } from 'motion/react';

interface FlowerSpec {
  id: string;
  x: number;
  y: number;
  scale: number;
  variant: 'daisy' | 'poppy' | 'buttercup' | 'lavender' | 'cornflower' | 'tulip';
  duration: number;
  delay: number;
}

const MEADOW_FLOWERS: FlowerSpec[] = [
  { id: 'f1', x: 48, y: 176, scale: 0.96, variant: 'daisy', duration: 4.8, delay: -0.4 },
  { id: 'f2', x: 112, y: 192, scale: 0.84, variant: 'poppy', duration: 5.2, delay: -1.6 },
  { id: 'f3', x: 174, y: 168, scale: 0.8, variant: 'buttercup', duration: 4.5, delay: -2.2 },
  { id: 'f4', x: 242, y: 186, scale: 0.96, variant: 'cornflower', duration: 5.4, delay: -0.9 },
  { id: 'f5', x: 316, y: 198, scale: 0.86, variant: 'tulip', duration: 4.9, delay: -3.1 },
  { id: 'f6', x: 392, y: 178, scale: 0.92, variant: 'daisy', duration: 5.1, delay: -1.2 },
  { id: 'f7', x: 472, y: 194, scale: 0.82, variant: 'lavender', duration: 4.6, delay: -2.7 },
  { id: 'f8', x: 548, y: 182, scale: 0.94, variant: 'poppy', duration: 5.5, delay: -0.6 },
  { id: 'f9', x: 626, y: 198, scale: 0.85, variant: 'buttercup', duration: 4.7, delay: -1.9 },
  { id: 'f10', x: 702, y: 180, scale: 0.96, variant: 'daisy', duration: 5.3, delay: -2.5 },
  { id: 'f11', x: 778, y: 196, scale: 0.88, variant: 'cornflower', duration: 4.9, delay: -0.3 },
  { id: 'f12', x: 856, y: 184, scale: 0.9, variant: 'tulip', duration: 5.1, delay: -1.5 },
  { id: 'f13', x: 934, y: 200, scale: 0.82, variant: 'buttercup', duration: 4.6, delay: -2.8 },
  { id: 'f14', x: 1014, y: 188, scale: 0.86, variant: 'lavender', duration: 5.2, delay: -1.0 },
  { id: 'f15', x: 1272, y: 182, scale: 0.94, variant: 'poppy', duration: 5.0, delay: -1.1 },
  { id: 'f16', x: 1342, y: 170, scale: 0.9, variant: 'daisy', duration: 4.7, delay: -2.3 },
  { id: 'f17', x: 1398, y: 190, scale: 0.84, variant: 'cornflower', duration: 5.4, delay: -0.7 },
];

const GRASS_TUFTS = [
  { x: 28, y: 194, scale: 0.96, duration: 4.2, delay: -0.5 },
  { x: 86, y: 206, scale: 0.86, duration: 4.6, delay: -1.7 },
  { x: 148, y: 198, scale: 1.0, duration: 4.1, delay: -2.4 },
  { x: 212, y: 208, scale: 0.92, duration: 4.9, delay: -0.9 },
  { x: 280, y: 200, scale: 1.06, duration: 4.3, delay: -1.3 },
  { x: 354, y: 210, scale: 0.9, duration: 4.7, delay: -2.9 },
  { x: 432, y: 202, scale: 0.98, duration: 4.4, delay: -0.2 },
  { x: 506, y: 212, scale: 0.92, duration: 5.0, delay: -2.1 },
  { x: 584, y: 204, scale: 1.02, duration: 4.2, delay: -1.1 },
  { x: 660, y: 210, scale: 0.9, duration: 4.8, delay: -2.6 },
  { x: 738, y: 202, scale: 0.98, duration: 4.5, delay: -0.8 },
  { x: 814, y: 212, scale: 0.94, duration: 4.9, delay: -1.9 },
  { x: 892, y: 204, scale: 1.02, duration: 4.3, delay: -2.3 },
  { x: 970, y: 212, scale: 0.9, duration: 4.6, delay: -0.4 },
  { x: 1236, y: 204, scale: 0.96, duration: 4.4, delay: -1.4 },
  { x: 1308, y: 198, scale: 1.04, duration: 4.8, delay: -2.2 },
  { x: 1372, y: 208, scale: 0.94, duration: 4.2, delay: -0.7 },
  { x: 1418, y: 198, scale: 0.9, duration: 4.7, delay: -1.6 },
];

function IllustratedFlower({ flower, reduced }: { flower: FlowerSpec; reduced: boolean }) {
  const swayStyle: React.CSSProperties | undefined = reduced
    ? undefined
    : {
        transformOrigin: '0px 0px',
        animationName: 'meadow-sway-wide',
        animationDuration: `${flower.duration}s`,
        animationDelay: `${flower.delay}s`,
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
      };

  return (
    <g transform={`translate(${flower.x}, ${flower.y}) scale(${flower.scale})`}>
      <g style={swayStyle}>
        <path
          d="M0 0 Q -3 -22, 0 -46"
          stroke="#27793d"
          strokeWidth="2.9"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M-1 -15 C -12 -19, -17 -28, -9 -30 C -2 -31, 0 -22, -1 -15 Z"
          fill="#49b656"
          stroke="#215e31"
          strokeWidth="1.2"
        />
        <path
          d="M1 -22 C 11 -26, 16 -34, 9 -36 C 2 -37, 0 -28, 1 -22 Z"
          fill="#5ec962"
          stroke="#215e31"
          strokeWidth="1.2"
        />

        {flower.variant === 'daisy' && (
          <g transform="translate(0, -49)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-10.5"
                rx="4.4"
                ry="8.4"
                transform={`rotate(${deg})`}
                fill="#ffffff"
                stroke="#364152"
                strokeWidth="1.15"
              />
            ))}
            <circle cx="0" cy="0" r="5.6" fill="#fbbf24" stroke="#b45309" strokeWidth="1.2" />
            <circle cx="-1.5" cy="-1.5" r="1.4" fill="#fef3c7" />
          </g>
        )}

        {flower.variant === 'poppy' && (
          <g transform="translate(0, -48)">
            <circle cx="-6" cy="-3" r="7.8" fill="#fb7185" stroke="#9f1239" strokeWidth="1.2" />
            <circle cx="6" cy="-3" r="7.8" fill="#f43f5e" stroke="#9f1239" strokeWidth="1.2" />
            <circle cx="0" cy="-9" r="7.8" fill="#fda4af" stroke="#9f1239" strokeWidth="1.2" />
            <circle cx="0" cy="2" r="7" fill="#fb7185" stroke="#9f1239" strokeWidth="1.2" />
            <circle cx="0" cy="-3" r="3.6" fill="#312e81" />
            <circle cx="-1" cy="-4.2" r="1" fill="#fde047" />
          </g>
        )}

        {flower.variant === 'buttercup' && (
          <g transform="translate(0, -47)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <circle
                key={deg}
                cx="0"
                cy="-7"
                r="5.8"
                transform={`rotate(${deg})`}
                fill="#fde047"
                stroke="#ca8a04"
                strokeWidth="1.15"
              />
            ))}
            <circle cx="0" cy="0" r="3.9" fill="#f97316" stroke="#9a3412" strokeWidth="1" />
          </g>
        )}

        {flower.variant === 'cornflower' && (
          <g transform="translate(0, -49)">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <path
                key={deg}
                d="M0 -3 L-4.8 -13.5 L0 -11.5 L4.8 -13.5 Z"
                transform={`rotate(${deg})`}
                fill="#60a5fa"
                stroke="#1d4ed8"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
            ))}
            <circle cx="0" cy="0" r="4.1" fill="#1e3a8a" />
            <circle cx="1" cy="-1" r="1.2" fill="#93c5fd" />
          </g>
        )}

        {flower.variant === 'tulip' && (
          <g transform="translate(0, -48)">
            <path
              d="M-9.5 -8.5 C -10.5 4.5, 10.5 4.5, 9.5 -8.5 C 7 -15.5, 3 -9.5, 0 -15.5 C -3 -9.5, -7 -15.5, -9.5 -8.5 Z"
              fill="#fb923c"
              stroke="#9a3412"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <path
              d="M-3 -2 C -2 -9, 2 -9, 3 -2"
              fill="none"
              stroke="#fed7aa"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>
        )}

        {flower.variant === 'lavender' && (
          <g transform="translate(0, -44)">
            {[
              [0, 0],
              [-4, -6],
              [4, -7],
              [-3, -13],
              [3, -14],
              [0, -20],
            ].map(([bx, by], idx) => (
              <ellipse
                key={idx}
                cx={bx}
                cy={by}
                rx="3.5"
                ry="4.6"
                fill={idx % 2 === 0 ? '#a78bfa' : '#c084fc'}
                stroke="#5b21b6"
                strokeWidth="1"
              />
            ))}
          </g>
        )}
      </g>
    </g>
  );
}

function GrassTuft({
  x,
  y,
  scale,
  duration,
  delay,
  reduced,
}: {
  x: number;
  y: number;
  scale: number;
  duration: number;
  delay: number;
  reduced: boolean;
}) {
  const swayStyle: React.CSSProperties | undefined = reduced
    ? undefined
    : {
        transformOrigin: '0px 0px',
        animationName: 'meadow-sway',
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
      };

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g style={swayStyle}>
        <path
          d="M-4 0 Q -12 -19, -18 -30 Q -7 -17, -1 0 Z"
          fill="#359b47"
          stroke="#1f5f2e"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M-1 0 Q 1 -26, 4 -38 Q 5 -19, 2 0 Z"
          fill="#4ec256"
          stroke="#1f5f2e"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M3 0 Q 12 -18, 18 -27 Q 10 -13, 6 0 Z"
          fill="#67d362"
          stroke="#1f5f2e"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}

function Butterfly({
  primary,
  secondary,
  stroke,
  reduced,
  duration,
  delay = 0,
  scale = 1,
}: {
  primary: string;
  secondary: string;
  stroke: string;
  reduced: boolean;
  duration: number;
  delay?: number;
  scale?: number;
}) {
  return (
    <div
      style={
        reduced
          ? undefined
          : {
              animationName: 'meadow-butterfly-float',
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
            }
      }
      className="pointer-events-none"
    >
      <svg viewBox="-26 -24 52 48" className="h-10 w-10 sm:h-12 sm:w-12" style={{ transform: `scale(${scale})` }}>
        <g
          style={
            reduced
              ? undefined
              : {
                  transformOrigin: '0px 0px',
                  animationName: 'meadow-wing-flutter',
                  animationDuration: '0.58s',
                  animationTimingFunction: 'ease-in-out',
                  animationIterationCount: 'infinite',
                }
          }
        >
          <path
            d="M0 0 C -14 -16, -24 -4, -10 6 C -18 12, -8 22, 0 8 Z"
            fill={primary}
            stroke={stroke}
            strokeWidth="1.3"
          />
          <path
            d="M0 0 C 14 -16, 24 -4, 10 6 C 18 12, 8 22, 0 8 Z"
            fill={secondary}
            stroke={stroke}
            strokeWidth="1.3"
          />
        </g>
        <line x1="0" y1="-6" x2="0" y2="9" stroke="#334155" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/**
 * Playful hand-drawn storybook character sitting cheerfully in the meadow,
 * waving with a friendly bird, open sketchbook, and paper airplane beside them.
 */
function PlayfulCharacterScene({ reduced }: { reduced: boolean }) {
  return (
    <svg
      viewBox="0 0 360 340"
      fill="none"
      className="block h-auto w-[285px] sm:w-[335px] md:w-[370px] lg:w-[405px]"
      role="img"
      aria-label="Playful illustrated character waving from a green grassy meadow"
    >
      <defs>
        <radialGradient id="meadow-char-halo" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="char-skin" cx="40%" cy="34%" r="68%">
          <stop offset="0%" stopColor="#f9c9a3" />
          <stop offset="68%" stopColor="#e39f72" />
          <stop offset="100%" stopColor="#c77b4c" />
        </radialGradient>
        <linearGradient id="char-sweater" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#ff8b6b" />
          <stop offset="55%" stopColor="#f45d48" />
          <stop offset="100%" stopColor="#c93b2b" />
        </linearGradient>
        <linearGradient id="char-overalls" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4f75c9" />
          <stop offset="60%" stopColor="#3657a6" />
          <stop offset="100%" stopColor="#263f7d" />
        </linearGradient>
        <radialGradient id="char-cheek" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fb7185" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft Sunlit Warm Glow Behind Character */}
      <circle cx="185" cy="155" r="145" fill="url(#meadow-char-halo)" />

      {/* Ground Contact Shadow */}
      <ellipse cx="185" cy="316" rx="122" ry="18" fill="#1e682d" opacity="0.28" />

      {/* Friendly Little Blue-Yellow Bird Perched Beside Character */}
      <g transform="translate(26, 275)">
        <g
          style={
            reduced
              ? undefined
              : {
                  transformOrigin: '16px 26px',
                  animationName: 'meadow-sway',
                  animationDuration: '3.6s',
                  animationTimingFunction: 'ease-in-out',
                  animationIterationCount: 'infinite',
                }
          }
        >
          <line x1="11" y1="22" x2="9" y2="31" stroke="#92400e" strokeWidth="2" strokeLinecap="round" />
          <line x1="19" y1="22" x2="20" y2="31" stroke="#92400e" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M-6 12 C 4 0, 26 2, 28 16 C 28 24, 14 27, 4 22 L -12 24 Z"
            fill="#60a5fa"
            stroke="#1e293b"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <ellipse cx="17" cy="18" rx="8" ry="6" fill="#fef08a" />
          <path
            d="M27 10 L35 12 L27 15 Z"
            fill="#f59e0b"
            stroke="#1e293b"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="22" cy="10" r="2" fill="#0f172a" />
          <circle cx="22.7" cy="9.4" r="0.7" fill="#ffffff" />
        </g>
      </g>

      {/* Open Blank Sketchbook & Pencil Resting on the Grass */}
      <g transform="translate(54, 294) rotate(-8)">
        <path
          d="M0 10 L36 0 L72 8 L38 22 Z"
          fill="#ffffff"
          stroke="#334155"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M36 0 L38 22" stroke="#94a3b8" strokeWidth="1.5" />
        <path
          d="M45 14 L78 2 L82 6 L49 18 Z"
          fill="#fbbf24"
          stroke="#78350f"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </g>

      {/* Folded Paper Airplane on Grass */}
      <g transform="translate(278, 292) rotate(12)">
        <path
          d="M0 12 L42 0 L28 22 L17 15 Z"
          fill="#ffffff"
          stroke="#334155"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M42 0 L17 15 L20 22"
          fill="#e2e8f0"
          stroke="#334155"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </g>

      {/* Left Extended Leg & Coral Sneaker */}
      <g>
        <path
          d="M150 250 C 122 256, 102 276, 86 296 L 106 308 C 124 290, 144 276, 166 272 Z"
          fill="url(#char-overalls)"
          stroke="#1e293b"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M84 294 L106 308 L112 301 L90 287 Z"
          fill="#93c5fd"
          stroke="#1e293b"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M84 294 C 72 294, 65 305, 72 313 L 100 318 C 106 318, 110 310, 105 305 Z"
          fill="#fb7185"
          stroke="#1e293b"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M71 311 L103 317" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Right Bent Knee Leg & Sunny Sneaker */}
      <g>
        <path
          d="M196 248 C 228 242, 250 258, 250 296 L 226 300 C 224 276, 212 272, 186 274 Z"
          fill="url(#char-overalls)"
          stroke="#1e293b"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <rect
          x="225"
          y="292"
          width="26"
          height="9"
          rx="3"
          fill="#93c5fd"
          stroke="#1e293b"
          strokeWidth="2"
        />
        <path
          d="M225 301 L252 300 C 266 301, 271 312, 263 318 L 226 319 C 221 319, 221 307, 225 301 Z"
          fill="#fbbf24"
          stroke="#1e293b"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M225 316 L264 316" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Support Arm Resting on Grass */}
      <g>
        <path
          d="M208 178 C 236 196, 252 228, 256 266 L 238 270 C 232 238, 220 214, 198 198 Z"
          fill="url(#char-sweater)"
          stroke="#1e293b"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="248" cy="274" r="11" fill="url(#char-skin)" stroke="#1e293b" strokeWidth="2.2" />
      </g>

      {/* Cheerfully Raised Waving Arm */}
      <g
        style={
          reduced
            ? undefined
            : {
                transformOrigin: '154px 180px',
                animationName: 'meadow-hand-wave',
                animationDuration: '2.6s',
                animationTimingFunction: 'ease-in-out',
                animationIterationCount: 'infinite',
              }
        }
      >
        <path
          d="M154 176 C 122 158, 102 130, 96 96 L 116 92 C 122 120, 138 142, 166 158 Z"
          fill="url(#char-sweater)"
          stroke="#1e293b"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M93 96 L118 90 L119 99 L94 104 Z"
          fill="#fed7aa"
          stroke="#1e293b"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M95 92 C 84 82, 82 68, 89 64 C 93 62, 97 68, 98 74 C 99 63, 103 58, 107 60 C 110 61, 110 70, 109 75 C 112 65, 117 62, 120 65 C 123 68, 118 78, 116 83 C 121 78, 125 80, 124 85 C 122 92, 114 96, 104 97 Z"
          fill="url(#char-skin)"
          stroke="#1e293b"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      </g>

      {/* Torso: Coral Sweater + Denim Overalls */}
      <path
        d="M148 164 C 148 150, 212 150, 214 166 L 222 252 C 222 268, 140 268, 140 252 Z"
        fill="url(#char-sweater)"
        stroke="#1e293b"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M152 162 L166 162 L168 194 L196 194 L198 162 L210 162 L218 254 C 218 268, 142 268, 144 254 Z"
        fill="url(#char-overalls)"
        stroke="#1e293b"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M170 206 L194 206 L193 224 C 193 229, 171 229, 171 224 Z"
        fill="#4f75c9"
        stroke="#1e293b"
        strokeWidth="1.8"
      />
      <circle cx="164" cy="196" r="3.4" fill="#fbbf24" stroke="#1e293b" strokeWidth="1.5" />
      <circle cx="198" cy="196" r="3.4" fill="#fbbf24" stroke="#1e293b" strokeWidth="1.5" />

      {/* Neck & Ears */}
      <rect
        x="171"
        y="140"
        width="20"
        height="20"
        rx="8"
        fill="url(#char-skin)"
        stroke="#1e293b"
        strokeWidth="2.2"
      />
      <circle cx="144" cy="112" r="8.5" fill="url(#char-skin)" stroke="#1e293b" strokeWidth="2.2" />
      <circle cx="218" cy="112" r="8.5" fill="url(#char-skin)" stroke="#1e293b" strokeWidth="2.2" />

      {/* Head & Cheek Blush */}
      <circle cx="181" cy="108" r="38" fill="url(#char-skin)" stroke="#1e293b" strokeWidth="2.5" />
      <circle cx="160" cy="118" r="10" fill="url(#char-cheek)" />
      <circle cx="202" cy="118" r="10" fill="url(#char-cheek)" />

      {/* Blinking Eyes */}
      <g
        style={
          reduced
            ? undefined
            : {
                transformOrigin: '181px 106px',
                animationName: 'sky-eye-blink',
                animationDuration: '5.2s',
                animationTimingFunction: 'ease-in-out',
                animationIterationCount: 'infinite',
              }
        }
      >
        <ellipse cx="167" cy="106" rx="4.2" ry="5.2" fill="#0f172a" />
        <ellipse cx="195" cy="106" rx="4.2" ry="5.2" fill="#0f172a" />
        <circle cx="168.5" cy="104" r="1.5" fill="#ffffff" />
        <circle cx="196.5" cy="104" r="1.5" fill="#ffffff" />
      </g>

      {/* Brows, Nose & Smile */}
      <path d="M159 95 Q 167 90 174 95" stroke="#1e293b" strokeWidth="2.3" strokeLinecap="round" fill="none" />
      <path d="M188 95 Q 195 90 203 95" stroke="#1e293b" strokeWidth="2.3" strokeLinecap="round" fill="none" />
      <path d="M180 110 Q 184 114 180 117" stroke="#a15935" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M170 123 Q 181 134 192 123" stroke="#7c2d12" strokeWidth="2.6" strokeLinecap="round" fill="none" />

      {/* Tousled Curly Hair */}
      <path
        d="M142 104 C 134 82, 146 58, 170 55 C 182 46, 206 49, 216 66 C 228 74, 226 94, 219 104 C 213 88, 202 82, 189 85 C 176 88, 166 80, 155 90 C 149 95, 146 100, 142 104 Z"
        fill="#1e293b"
        stroke="#0f172a"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="158" cy="64" r="12" fill="#1e293b" />
      <circle cx="180" cy="57" r="14" fill="#1e293b" />
      <circle cx="202" cy="64" r="12" fill="#1e293b" />
      <path
        d="M168 62 Q 182 54 198 63"
        stroke="#475569"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.6"
        fill="none"
      />
    </svg>
  );
}

export function ClosingIllustrationSection() {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section
      id="closing-scene"
      aria-label="Illustrated meadow closing scene"
      className="relative w-full overflow-hidden border-t bg-white select-none pt-14 sm:pt-20 lg:pt-24"
      style={{
        borderColor: 'rgba(148, 163, 184, 0.2)',
        backgroundColor: '#ffffff',
      }}
    >
      {/* Subtle Fluttering Butterflies Above the Meadow (Zero Text Anywhere) */}
      <div className="pointer-events-none mx-auto max-w-[1440px] relative h-0">
        <div className="absolute left-[14%] top-2 sm:left-[23%] sm:top-6">
          <Butterfly
            primary="#f472b6"
            secondary="#fbcfe8"
            stroke="#831843"
            reduced={prefersReduced}
            duration={7.5}
          />
        </div>
        <div className="hidden sm:block absolute left-[52%] top-0">
          <Butterfly
            primary="#fbbf24"
            secondary="#fef08a"
            stroke="#92400e"
            reduced={prefersReduced}
            duration={8.6}
            delay={-3.2}
            scale={0.86}
          />
        </div>
      </div>

      {/* Responsive Container Keeping Playful Character Prominent & Uncropped on Right (Desktop) & Centered (Mobile) */}
      <div className="relative z-10 mx-auto flex max-w-[1360px] justify-center md:justify-end px-4 sm:px-8 lg:px-14 pb-3 sm:pb-7 lg:pb-10">
        <PlayfulCharacterScene reduced={prefersReduced} />
      </div>

      {/* Full-Width Continuous Rolling Green Grassy Landscape + Swaying Flowers Across Bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mt-28 sm:-mt-32 lg:-mt-36 w-full"
      >
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="xMidYMax slice"
          className="block h-[155px] w-full sm:h-[195px] lg:h-[230px]"
        >
          <defs>
            <linearGradient id="meadow-hill-far" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#baf397" />
              <stop offset="100%" stopColor="#81dc6c" />
            </linearGradient>
            <linearGradient id="meadow-hill-mid" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#87e26e" />
              <stop offset="55%" stopColor="#59c452" />
              <stop offset="100%" stopColor="#3da348" />
            </linearGradient>
            <linearGradient id="meadow-hill-front" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#58c753" />
              <stop offset="60%" stopColor="#329c46" />
              <stop offset="100%" stopColor="#237a37" />
            </linearGradient>
          </defs>

          {/* Distant Soft Meadow Hill */}
          <path
            d="M-40 132 C 190 88, 420 124, 680 98 C 910 74, 1140 54, 1480 108 L 1480 250 L -40 250 Z"
            fill="url(#meadow-hill-far)"
          />

          {/* Midground Rolling Green Grass Slope */}
          <path
            d="M-40 156 C 230 124, 520 166, 820 136 C 1060 112, 1270 116, 1480 146 L 1480 250 L -40 250 Z"
            fill="url(#meadow-hill-mid)"
            stroke="#368c40"
            strokeOpacity="0.35"
            strokeWidth="2"
          />

          {/* Warm Sunlit Painterly Grass Highlights */}
          <path
            d="M 110 150 Q 310 134 510 156"
            stroke="#d9f99d"
            strokeOpacity="0.65"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 850 134 Q 1080 112 1340 136"
            stroke="#d9f99d"
            strokeOpacity="0.6"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />

          {/* Foreground Lush Grass Bank Overlapping Character Shadow Seamlessly */}
          <path
            d="M-40 182 C 170 154, 390 190, 660 170 C 920 150, 1180 156, 1480 180 L 1480 250 L -40 250 Z"
            fill="url(#meadow-hill-front)"
          />

          {/* Swaying Grass Tufts Extending Edge-to-Edge */}
          {GRASS_TUFTS.map((tuft, idx) => (
            <GrassTuft
              key={idx}
              x={tuft.x}
              y={tuft.y}
              scale={tuft.scale}
              duration={tuft.duration}
              delay={tuft.delay}
              reduced={prefersReduced}
            />
          ))}

          {/* Small Colourful Illustrated Swaying Flowers Across Entire Bottom */}
          {MEADOW_FLOWERS.map((flower) => (
            <IllustratedFlower key={flower.id} flower={flower} reduced={prefersReduced} />
          ))}
        </svg>
      </div>
    </section>
  );
}
