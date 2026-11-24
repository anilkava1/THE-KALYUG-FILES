import React from 'react';
import {rng} from '../lib/math';
import {INK} from './Stickman';

const W = 1920, H = 1080, GY = 800;

type BG = React.FC<{t: number}>;

const Grad: React.FC<{id: string; top: string; bot: string; h?: number}> = ({id, top, bot, h = H}) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} />
      </linearGradient>
    </defs>
    <rect width={W} height={h} fill={`url(#${id})`} />
  </>
);

const Ground: React.FC<{color: string; stripe?: string}> = ({color, stripe}) => (
  <g>
    <rect y={GY} width={W} height={H - GY} fill={color} />
    {stripe && <rect y={GY} width={W} height={16} fill={stripe} />}
    <line x1={0} y1={GY} x2={W} y2={GY} stroke={INK} strokeWidth={5} />
  </g>
);

const Stars: React.FC<{n: number; seed: number; t: number; maxY?: number}> = ({n, seed, t, maxY = H}) => {
  const r = rng(seed);
  return (
    <g fill="#fff">
      {Array.from({length: n}, (_, i) => {
        const x = r() * W, y = r() * maxY, s = r() * 2 + 0.9, p = r() * 6;
        return <circle key={i} cx={x} cy={y} r={s * (0.85 + 0.25 * Math.sin(t * 2 + p))} opacity={0.65 + 0.35 * Math.sin(t + p)} />;
      })}
    </g>
  );
};

const Cloud: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" opacity={0.95}>
    <circle cx={-40} cy={6} r={28} /><circle cx={0} cy={-12} r={40} /><circle cx={44} cy={4} r={30} />
    <rect x={-40} y={0} width={86} height={34} rx={16} />
  </g>
);

const Skyline: React.FC<{seed: number; base: number; color: string; win: string; minH: number; maxH: number; step?: number}> = ({seed, base, color, win, minH, maxH, step = 120}) => {
  const r = rng(seed);
  const out: React.ReactNode[] = [];
  for (let x = -20, i = 0; x < W + 20; i++) {
    const w = 80 + r() * (step - 50), h = minH + r() * (maxH - minH);
    out.push(
      <g key={i}>
        <rect x={x} y={base - h} width={w} height={h} fill={color} stroke={INK} strokeWidth={4} />
        {Array.from({length: Math.floor(h / 46)}, (_, j) =>
          Array.from({length: Math.floor((w - 14) / 28)}, (_, k) => (
            <rect key={j + '-' + k} x={x + 12 + k * 28} y={base - h + 16 + j * 46} width={14} height={20} fill={win} opacity={0.85} />
          )))}
      </g>,
    );
    x += w + 6;
  }
  return <g>{out}</g>;
};

const Trees: React.FC<{seed: number; color: string}> = ({seed, color}) => {
  const r = rng(seed);
  return (
    <g>
      {Array.from({length: 14}, (_, i) => {
        const x = i * 150 + r() * 60, h = 150 + r() * 120;
        return (
          <g key={i} stroke={INK} strokeWidth={4}>
            <rect x={x - 10} y={GY - 60} width={20} height={60} fill="#7A4E26" />
            <ellipse cx={x} cy={GY - 60 - h / 2.4} rx={58} ry={h / 2} fill={color} />
          </g>
        );
      })}
    </g>
  );
};

const plain: BG = () => (
  <g><rect width={W} height={H} fill="#FFF8EC" /><Ground color="#EADFC8" stripe="#DCCDB0" /></g>
);

const grid: BG = () => (
  <g>
    <rect width={W} height={H} fill="#F6FAFF" />
    {Array.from({length: 40}, (_, i) => <line key={'v' + i} x1={i * 60} y1={0} x2={i * 60} y2={H} stroke="#DCE6F5" strokeWidth={2} />)}
    {Array.from({length: 19}, (_, i) => <line key={'h' + i} x1={0} y1={i * 60} x2={W} y2={i * 60} stroke="#DCE6F5" strokeWidth={2} />)}
    <Ground color="#E3ECF8" stripe="#CFDCF0" />
  </g>
);

const sky_day: BG = ({t}) => (
  <g>
    <Grad id="bg_sky_day" top="#6FC3F7" bot="#E4F5FF" h={GY} />
    <g transform={`translate(1580 170)`}>
      <circle r={64} fill="#FFD23F" stroke={INK} strokeWidth={5} />
    </g>
    <Cloud x={(260 + t * 10) % 2100 - 100} y={170} s={1.3} />
    <Cloud x={(900 + t * 6) % 2100 - 100} y={250} />
    <Cloud x={(1350 + t * 8) % 2100 - 100} y={120} s={0.9} />
    <path d="M0 800 Q300 660 640 780 T1300 760 T1920 790 V800 H0Z" fill="#5FB35A" stroke={INK} strokeWidth={4} />
    <Ground color="#7BCB6A" stripe="#5DB04A" />
  </g>
);

const sunset: BG = () => (
  <g>
    <Grad id="bg_sunset" top="#5B3FA0" bot="#FFB26B" h={GY} />
    <circle cx={1450} cy={640} r={110} fill="#FFE29A" stroke={INK} strokeWidth={5} />
    <path d="M0 800 L300 560 L560 800Z M400 800 L760 520 L1100 800Z M1000 800 L1400 600 L1800 800Z" fill="#3B2A63" stroke={INK} strokeWidth={4} />
    <Ground color="#2C2147" stripe="#241B3B" />
  </g>
);

const night: BG = ({t}) => (
  <g>
    <Grad id="bg_night" top="#080C2B" bot="#2B3A7A" h={GY} />
    <Stars n={110} seed={7} t={t} maxY={GY - 80} />
    <circle cx={1560} cy={170} r={62} fill="#F4EBC1" stroke={INK} strokeWidth={5} />
    <Ground color="#1F3B30" stripe="#17302A" />
  </g>
);

const space: BG = ({t}) => (
  <g>
    <Grad id="bg_space" top="#04050F" bot="#1C1450" />
    <circle cx={420} cy={300} r={260} fill="#6A2FB0" opacity={0.18} />
    <circle cx={1500} cy={760} r={320} fill="#1F7FBF" opacity={0.14} />
    <Stars n={190} seed={3} t={t} />
  </g>
);

const earth_orbit: BG = ({t}) => (
  <g>
    <Grad id="bg_orbit" top="#02030C" bot="#0E1440" />
    <Stars n={150} seed={11} t={t} maxY={760} />
    <circle cx={960} cy={1650} r={900} fill="#2F7CF0" stroke="#8FD3FF" strokeWidth={14} />
    <path d="M360 900 q140 -70 260 -10 q60 60 -40 120 q-160 30 -220 -110Z M1000 780 q180 -40 300 30 q40 70 -90 90 q-200 0 -210 -120Z M1500 930 q120 -30 210 40 q-60 80 -170 50Z" fill="#4CBF5A" opacity={0.95} />
  </g>
);

const moon_surface: BG = ({t}) => (
  <g>
    <Grad id="bg_moon" top="#03040C" bot="#14183F" h={GY} />
    <Stars n={150} seed={5} t={t} maxY={GY - 40} />
    <circle cx={1500} cy={260} r={96} fill="#3D8BFF" stroke={INK} strokeWidth={5} />
    <path d="M1450 230 q30 -26 60 -4 q10 30 -22 42 q-34 6 -38 -38Z" fill="#4CBF5A" />
    <path d="M0 800 Q420 740 900 790 T1920 770 V800Z" fill="#9FA3B5" stroke={INK} strokeWidth={4} />
    <Ground color="#B5B8C8" stripe="#A0A4B6" />
    {[[260, 880, 90], [820, 940, 120], [1400, 890, 80], [1700, 980, 100]].map(([x, y, r], i) => (
      <ellipse key={i} cx={x} cy={y} rx={r} ry={r / 4} fill="#9296AA" stroke={INK} strokeWidth={3} />
    ))}
  </g>
);

const city_day: BG = ({t}) => (
  <g>
    <Grad id="bg_city_day" top="#7EC8F8" bot="#EAF7FF" h={GY} />
    <Cloud x={(300 + t * 8) % 2100 - 100} y={140} s={1.2} />
    <Cloud x={(1300 + t * 6) % 2100 - 100} y={210} />
    <Skyline seed={21} base={GY} color="#AFC5DA" win="#EAF4FF" minH={220} maxH={470} />
    <Skyline seed={5} base={GY} color="#8CA6BF" win="#FFF3B0" minH={120} maxH={300} step={170} />
    <Ground color="#4B4F58" />
    <rect y={GY} width={W} height={26} fill="#C9CDD6" stroke={INK} strokeWidth={4} />
    {Array.from({length: 12}, (_, i) => <rect key={i} x={i * 180 + 20} y={930} width={90} height={10} fill="#F5F5F5" />)}
  </g>
);

const city_future: BG = ({t}) => (
  <g>
    <Grad id="bg_city_future" top="#2B1B6B" bot="#16C7D8" h={GY} />
    <Stars n={50} seed={9} t={t} maxY={400} />
    <Skyline seed={41} base={GY} color="#5A4CC2" win="#6CFFF0" minH={300} maxH={620} step={150} />
    <Skyline seed={13} base={GY} color="#2F8FE0" win="#FFFFFF" minH={160} maxH={380} step={190} />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${((t * (60 + i * 25)) + i * 700) % 2200 - 150} ${150 + i * 90 + Math.sin(t * 2 + i) * 8})`}>
        <ellipse rx={54} ry={20} fill="#fff" stroke={INK} strokeWidth={4} />
        <ellipse cy={-10} rx={26} ry={16} fill="#7FDBFF" stroke={INK} strokeWidth={4} />
      </g>
    ))}
    <Ground color="#22224F" />
    <rect y={GY} width={W} height={10} fill="#6CFFF0" />
  </g>
);

const room: BG = () => (
  <g>
    <rect width={W} height={GY} fill="#F4D9B5" />
    <rect x={1280} y={120} width={380} height={300} fill="#BFE6FF" stroke={INK} strokeWidth={6} />
    <path d="M1470 120 V420 M1280 270 H1660" stroke={INK} strokeWidth={5} />
    <rect y={GY - 30} width={W} height={30} fill="#E7C79B" stroke={INK} strokeWidth={4} />
    <Ground color="#A9744F" stripe="#936340" />
  </g>
);

const lab: BG = () => (
  <g>
    <rect width={W} height={GY} fill="#E8F1F8" />
    {Array.from({length: 17}, (_, i) => <line key={i} x1={i * 120} y1={0} x2={i * 120} y2={GY} stroke="#CBDCE9" strokeWidth={3} />)}
    {Array.from({length: 7}, (_, i) => <line key={'h' + i} x1={0} y1={i * 120} x2={W} y2={i * 120} stroke="#CBDCE9" strokeWidth={3} />)}
    <rect x={200} y={90} width={400} height={26} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <rect x={1300} y={90} width={400} height={26} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <rect x={1250} y={300} width={560} height={26} fill="#9FB4C7" stroke={INK} strokeWidth={4} />
    <Ground color="#C8D3DC" stripe="#B3C0CC" />
  </g>
);

const forest: BG = () => (
  <g>
    <Grad id="bg_forest" top="#A8E0F5" bot="#E9FAE8" h={GY} />
    <Trees seed={4} color="#2F9A47" />
    <Ground color="#4FB04B" stripe="#3C9A3C" />
  </g>
);

const desert: BG = () => (
  <g>
    <Grad id="bg_desert" top="#FFC27A" bot="#FFF0C9" h={GY} />
    <circle cx={1500} cy={210} r={90} fill="#FFE066" stroke={INK} strokeWidth={5} />
    <path d="M0 800 Q380 560 760 800Z M500 800 Q980 520 1460 800Z M1200 800 Q1560 620 1920 800Z" fill="#F0B35C" stroke={INK} strokeWidth={4} />
    <Ground color="#F2C57B" stripe="#E5B166" />
  </g>
);

const ocean: BG = ({t}) => (
  <g>
    <Grad id="bg_ocean" top="#7EC8F8" bot="#E4F5FF" h={640} />
    <rect y={640} width={W} height={GY - 640} fill="#2E86DE" />
    {Array.from({length: 9}, (_, i) => (
      <path key={i} d={`M${i * 240 - 40 + Math.sin(t * 1.5 + i) * 14} 700 q30 -24 60 0 q30 24 60 0`} fill="none" stroke="#BFE6FF" strokeWidth={5} strokeLinecap="round" />
    ))}
    <Ground color="#F2DDA4" stripe="#E6CB86" />
  </g>
);

const mountain: BG = () => (
  <g>
    <Grad id="bg_mountain" top="#8FD0F7" bot="#EAF7FF" h={GY} />
    <path d="M-40 800 L360 340 L760 800Z M500 800 L960 260 L1420 800Z M1160 800 L1560 400 L1960 800Z" fill="#7F8FA9" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M360 340 L290 424 L340 410 L370 450 L420 410 L450 424Z M960 260 L870 372 L930 356 L970 410 L1030 356 L1060 372Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <Ground color="#6FBF5E" stripe="#58A94B" />
  </g>
);

const factory_bg: BG = ({t}) => (
  <g>
    <Grad id="bg_factory" top="#9AA3AF" bot="#D7DCE3" h={GY} />
    {[260, 560, 1500].map((x, i) => (
      <g key={x}>
        <rect x={x} y={300} width={70} height={500} fill="#8A91A0" stroke={INK} strokeWidth={5} />
        <circle cx={x + 36 + Math.sin(t + i) * 10} cy={250 - ((t * 25 + i * 40) % 90)} r={34} fill="#C8CDD4" opacity={0.85} />
      </g>
    ))}
    <rect x={700} y={420} width={700} height={380} fill="#A0A7B4" stroke={INK} strokeWidth={5} />
    <Ground color="#7B8290" stripe="#6C7381" />
  </g>
);

const void_bg: BG = () => <rect width={W} height={H} fill="#0C0F1E" />;

export const BACKGROUNDS: Record<string, BG> = {
  plain, grid, sky_day, sunset, night, space, earth_orbit, moon_surface, city_day,
  city_future, room, lab, forest, desert, ocean, mountain, factory: factory_bg, void: void_bg,
};

/** Backgrounds with no ground line – the character floats there. */
export const NO_GROUND = new Set(['space', 'earth_orbit', 'void']);
