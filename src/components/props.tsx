import React from 'react';
import {INK} from './Stickman';

type P = {color?: string; t: number};
type C = React.FC<P>;
const st = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

const starPts = (r1: number, r2: number) =>
  Array.from({length: 10}, (_, i) => {
    const r = i % 2 === 0 ? r1 : r2, a = (Math.PI / 5) * i - Math.PI / 2;
    return `${Math.cos(a) * r},${Math.sin(a) * r}`;
  }).join(' ');

const gearPath = (teeth: number, r1: number, r2: number) => {
  const pts: string[] = [];
  for (let i = 0; i < teeth * 4; i++) {
    const a = (Math.PI * 2 * i) / (teeth * 4);
    const r = i % 4 === 1 || i % 4 === 2 ? r2 : r1;
    pts.push(`${Math.cos(a) * r},${Math.sin(a) * r}`);
  }
  return pts.join(' ');
};

const Blob: React.FC<{items: [number, number, number][]; fill: string}> = ({items, fill}) => (
  <g>
    {items.map(([x, y, r], i) => <circle key={'s' + i} cx={x} cy={y} r={r} fill={fill} {...st} />)}
    {items.map(([x, y, r], i) => <circle key={'f' + i} cx={x} cy={y} r={r - 2.5} fill={fill} />)}
  </g>
);

const sun: C = ({color = '#FFC928', t}) => (
  <g>
    {Array.from({length: 12}).map((_, i) => (
      <line key={i} x1={0} y1={-64} x2={0} y2={-88} stroke={color} strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 30 + t * 10})`} />
    ))}
    <circle r={50} fill={color} {...st} />
  </g>
);
const moon: C = ({color = '#F4EBC1'}) => <path d="M0 -60 A60 60 0 0 0 0 60 A75 75 0 0 1 0 -60 Z" fill={color} {...st} />;
const star: C = ({color = '#FFD93D'}) => <polygon points={starPts(60, 26)} fill={color} {...st} />;
const cloud: C = ({color = '#FFFFFF'}) => (
  <g>
    <Blob fill={color} items={[[-48, 8, 30], [0, -14, 44], [50, 6, 32]]} />
    <rect x={-48} y={-8} width={98} height={46} rx={20} fill={color} />
    <path d="M-48 38 H50" stroke={INK} strokeWidth={5} strokeLinecap="round" />
  </g>
);
const planet: C = ({color = '#E8803A'}) => (
  <g>
    <circle r={62} fill={color} {...st} />
    <path d="M-52 -22 Q0 -10 52 -22 M-60 10 Q0 24 60 10" fill="none" stroke="#00000030" strokeWidth={8} />
    <ellipse rx={100} ry={22} transform="rotate(-18)" fill="none" stroke={INK} strokeWidth={6} />
    <ellipse rx={100} ry={22} transform="rotate(-18)" fill="none" stroke="#F4D58D" strokeWidth={2.5} />
  </g>
);
const earth: C = () => (
  <g>
    <circle r={74} fill="#3D8BFF" {...st} />
    <path d="M-40 -34 q22 -22 44 -4 q12 22 -12 34 q-30 6 -32 -30Z" fill="#4CBF5A" stroke={INK} strokeWidth={3} />
    <path d="M14 14 q26 -8 36 14 q-6 26 -28 24 q-14 -16 -8 -38Z" fill="#4CBF5A" stroke={INK} strokeWidth={3} />
    <path d="M-52 30 q16 -6 24 10 q-8 14 -22 6Z" fill="#4CBF5A" stroke={INK} strokeWidth={3} />
  </g>
);
const rocket: C = ({color = '#E5231B', t}) => (
  <g>
    <ellipse cx={0} cy={74} rx={16} ry={26 + 8 * Math.sin(t * 30)} fill="#FF9F1C" stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={68} rx={8} ry={14 + 5 * Math.sin(t * 34)} fill="#FFE066" />
    <path d="M-30 10 L-60 56 L-30 42Z M30 10 L60 56 L30 42Z" fill={color} {...st} />
    <path d="M0 -92 C34 -62 38 -12 32 44 L-32 44 C-38 -12 -34 -62 0 -92Z" fill="#FFFFFF" {...st} />
    <path d="M0 -92 C14 -78 21 -64 23 -54 L-23 -54 C-21 -64 -14 -78 0 -92Z" fill={color} {...st} />
    <circle cx={0} cy={-24} r={15} fill="#7FDBFF" {...st} />
  </g>
);
const satellite: C = () => (
  <g>
    <g transform="rotate(-30)">
      <rect x={-34} y={-20} width={68} height={40} rx={6} fill="#D9DEE8" {...st} />
      <rect x={-130} y={-24} width={84} height={48} fill="#3D6FE0" {...st} />
      <rect x={46} y={-24} width={84} height={48} fill="#3D6FE0" {...st} />
      <path d="M-102 -24 V24 M-74 -24 V24 M74 -24 V24 M102 -24 V24" stroke={INK} strokeWidth={3} />
      <path d="M0 -20 V-46 M-18 -62 Q0 -40 18 -62" fill="none" {...st} />
    </g>
  </g>
);
const tree: C = ({color = '#3FAE4B'}) => (
  <g>
    <rect x={-12} y={10} width={24} height={80} fill="#8B5A2B" {...st} />
    <Blob fill={color} items={[[-34, 0, 40], [34, 0, 40], [0, -36, 48]]} />
  </g>
);
const house: C = ({color = '#F2C48D'}) => (
  <g>
    <rect x={-70} y={-20} width={140} height={100} fill={color} {...st} />
    <polygon points="-88,-20 0,-88 88,-20" fill="#C0392B" {...st} />
    <rect x={-16} y={30} width={32} height={50} fill="#8B5A2B" {...st} />
    <rect x={-56} y={0} width={30} height={30} fill="#BFE6FF" {...st} />
    <rect x={26} y={0} width={30} height={30} fill="#BFE6FF" {...st} />
  </g>
);
const windowsGrid = (x0: number, y0: number, cols: number, rows: number, w: number, h: number, gx: number, gy: number, fill: string) =>
  Array.from({length: rows * cols}, (_, i) => (
    <rect key={i} x={x0 + (i % cols) * gx} y={y0 + Math.floor(i / cols) * gy} width={w} height={h} fill={fill} />
  ));
const building: C = ({color = '#7C9CC4'}) => (
  <g>
    <rect x={-60} y={-100} width={120} height={200} fill={color} {...st} />
    {windowsGrid(-44, -84, 3, 6, 20, 18, 38, 30, '#FFF3B0')}
  </g>
);
const skyscraper: C = ({color = '#5B7DB1'}) => (
  <g>
    <line x1={0} y1={-170} x2={0} y2={-130} {...st} />
    <rect x={-42} y={-130} width={84} height={260} fill={color} {...st} />
    {windowsGrid(-28, -114, 3, 8, 14, 18, 26, 30, '#FFF3B0')}
  </g>
);
const car: C = ({color = '#E5231B'}) => (
  <g>
    <path d="M-110 20 L-100 -10 Q-92 -20 -70 -20 L-40 -60 Q-34 -68 -22 -68 L40 -68 Q52 -68 58 -58 L80 -20 Q112 -16 114 10 L114 30 L-110 30Z" fill={color} {...st} />
    <path d="M-30 -56 L-52 -22 H0 V-56Z M10 -56 V-22 H62 L44 -56Z" fill="#BFE6FF" stroke={INK} strokeWidth={4} />
    <circle cx={-62} cy={32} r={24} fill="#333" {...st} />
    <circle cx={66} cy={32} r={24} fill="#333" {...st} />
    <circle cx={-62} cy={32} r={9} fill="#CCC" />
    <circle cx={66} cy={32} r={9} fill="#CCC" />
  </g>
);
const robot: C = ({color = '#9FB4C7'}) => (
  <g>
    <line x1={0} y1={-98} x2={0} y2={-76} {...st} />
    <circle cx={0} cy={-102} r={7} fill="#E5231B" {...st} />
    <rect x={-40} y={-78} width={80} height={60} rx={14} fill={color} {...st} />
    <circle cx={-15} cy={-50} r={9} fill="#7FDBFF" {...st} />
    <circle cx={15} cy={-50} r={9} fill="#7FDBFF" {...st} />
    <rect x={-46} y={-10} width={92} height={84} rx={12} fill={color} {...st} />
    <circle cx={0} cy={30} r={10} fill="#FFD93D" {...st} />
    <path d="M-46 0 L-76 40 M46 0 L76 40 M-22 74 V100 M22 74 V100" fill="none" {...st} />
  </g>
);
const laptop: C = () => (
  <g>
    <rect x={-80} y={-70} width={160} height={104} rx={8} fill="#CFD6DF" {...st} />
    <rect x={-68} y={-58} width={136} height={80} fill="#10213F" />
    <polyline points="-56,10 -30,-10 -10,2 18,-32 50,-24" fill="none" stroke="#4CE0A0" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-100 34 H100 L88 54 H-88Z" fill="#AEB7C2" {...st} />
  </g>
);
const phone: C = () => (
  <g>
    <rect x={-40} y={-76} width={80} height={152} rx={14} fill="#222" {...st} />
    <rect x={-32} y={-62} width={64} height={116} rx={4} fill="#7FDBFF" />
    <rect x={-22} y={-50} width={44} height={10} fill="#fff" /><rect x={-22} y={-30} width={30} height={10} fill="#fff" />
    <circle cx={0} cy={64} r={5} fill="#777" />
  </g>
);
const bulb: C = ({color = '#FFE066'}) => (
  <g>
    {[-60, -30, 0, 30, 60].map((a) => (
      <line key={a} x1={0} y1={-76} x2={0} y2={-96} stroke="#FFB400" strokeWidth={6} strokeLinecap="round" transform={`rotate(${a})`} />
    ))}
    <path d="M-26 40 Q-52 12 -52 -16 A52 52 0 0 1 52 -16 Q52 12 26 40 Z" fill={color} {...st} />
    <rect x={-24} y={40} width={48} height={14} rx={4} fill="#BBB" {...st} />
    <rect x={-18} y={54} width={36} height={12} rx={4} fill="#999" {...st} />
  </g>
);
const board: C = () => (
  <g>
    <rect x={-120} y={-80} width={240} height={150} fill="#FFFFFF" {...st} />
    <path d="M-92 -44 H40 M-92 -14 H80 M-92 16 H10" stroke="#3D6FE0" strokeWidth={6} strokeLinecap="round" />
    <path d="M-60 70 L-80 118 M60 70 L80 118" {...st} />
  </g>
);
const chartBase = (children: React.ReactNode) => (
  <g>
    <rect x={-100} y={-80} width={200} height={160} rx={10} fill="#FFFFFF" {...st} />
    <path d="M-76 -56 V56 H78" fill="none" {...st} />
    {children}
  </g>
);
const chart_up: C = ({color = '#2FBF71'}) =>
  chartBase(<><polyline points="-62,40 -22,10 6,22 54,-34" fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /><polygon points="46,-48 70,-44 58,-22" fill={color} /></>);
const chart_down: C = ({color = '#E5231B'}) =>
  chartBase(<><polyline points="-62,-34 -22,-6 6,-16 54,36" fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /><polygon points="46,50 70,46 58,24" fill={color} /></>);
const bars: C = ({color = '#3D6FE0'}) =>
  chartBase([0, 1, 2, 3].map((i) => <rect key={i} x={-60 + i * 36} y={44 - (i + 1) * 20} width={24} height={(i + 1) * 20} fill={color} {...st} strokeWidth={3} />));
const arrow: C = ({color = '#FF6B35'}) => <polygon points="-70,-22 20,-22 20,-52 76,0 20,52 20,22 -70,22" fill={color} {...st} />;
const question: C = ({color = '#3D6FE0'}) => (
  <g>
    <path d="M-34 -40 C-34 -96 42 -96 42 -46 C42 -14 2 -10 2 26" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
    <path d="M-34 -40 C-34 -96 42 -96 42 -46 C42 -14 2 -10 2 26" fill="none" stroke={color} strokeWidth={20} strokeLinecap="round" />
    <circle cx={2} cy={66} r={16} fill={color} {...st} />
  </g>
);
const exclamation: C = ({color = '#E5231B'}) => (
  <g>
    <rect x={-16} y={-84} width={32} height={100} rx={14} fill={color} {...st} />
    <circle cx={0} cy={52} r={17} fill={color} {...st} />
  </g>
);
const clock: C = ({t}) => (
  <g>
    <circle r={70} fill="#FFFFFF" {...st} />
    {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-60} x2={0} y2={-52} stroke={INK} strokeWidth={4} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={0} x2={0} y2={-48} {...st} transform={`rotate(${t * 90})`} />
    <line x1={0} y1={0} x2={0} y2={-32} {...st} transform={`rotate(${t * 7.5})`} />
    <circle r={6} fill={INK} />
  </g>
);
const coin: C = ({color = '#FFC928'}) => (
  <g>
    <circle r={56} fill={color} {...st} />
    <circle r={42} fill="none" stroke="#C99700" strokeWidth={4} />
    <text y={18} fontSize={54} fontWeight={800} textAnchor="middle" fill="#8A6500">₹</text>
  </g>
);
const gear: C = ({color = '#8E9AAF', t}) => (
  <g transform={`rotate(${t * 25})`}>
    <polygon points={gearPath(8, 62, 78)} fill={color} {...st} />
    <circle r={24} fill="#FFFFFF" {...st} />
  </g>
);
const drone: C = ({color = '#3D6FE0', t}) => (
  <g>
    <path d="M-70 -30 L-24 -8 M70 -30 L24 -8" {...st} fill="none" />
    {[-70, 70].map((x) => (
      <ellipse key={x} cx={x} cy={-36} rx={32} ry={6} fill="#999" stroke={INK} strokeWidth={4} transform={`scale(${0.7 + 0.3 * Math.abs(Math.sin(t * 40))} 1)`} style={{transformOrigin: `${x}px -36px`}} />
    ))}
    <rect x={-34} y={-20} width={68} height={36} rx={14} fill={color} {...st} />
    <circle cx={0} cy={24} r={11} fill="#222" {...st} />
  </g>
);
const solar_panel: C = () => (
  <g>
    <polygon points="-80,20 -40,-50 100,-50 60,20" fill="#2F5FD0" {...st} />
    <path d="M-60,-15 H80 M-20,-50 L-40,20 M20,-50 L0,20 M60,-50 L40,20" stroke="#BFD4FF" strokeWidth={3} />
    <path d="M-10 20 V70 M-40 70 H20" {...st} fill="none" />
  </g>
);
const wind_turbine: C = ({t}) => (
  <g>
    <path d="M-8 120 L-3 -60 H3 L8 120Z" fill="#F2F2F2" {...st} />
    <g transform={`translate(0 -64) rotate(${t * 100})`}>
      {[0, 120, 240].map((a) => <path key={a} d="M0 0 L-8 -90 L8 -90Z" fill="#FFFFFF" {...st} strokeWidth={4} transform={`rotate(${a})`} />)}
      <circle r={9} fill="#888" {...st} />
    </g>
  </g>
);
const chip: C = ({color = '#1E8E5A'}) => (
  <g>
    {[-36, -12, 12, 36].map((v) => <path key={v} d={`M${v} -62 V-46 M${v} 46 V62 M-62 ${v} H-46 M46 ${v} H62`} {...st} strokeWidth={6} />)}
    <rect x={-48} y={-48} width={96} height={96} rx={10} fill={color} {...st} />
    <text y={14} fontSize={40} fontWeight={800} textAnchor="middle" fill="#FFFFFF">AI</text>
  </g>
);
const book: C = ({color = '#3D6FE0'}) => (
  <g>
    <path d="M0 -50 Q-50 -66 -96 -50 V50 Q-50 34 0 50Z" fill="#FFFFFF" {...st} />
    <path d="M0 -50 Q50 -66 96 -50 V50 Q50 34 0 50Z" fill="#FFFFFF" {...st} />
    <path d="M-76 -24 H-20 M-76 0 H-20 M20 -24 H76 M20 0 H76" stroke={color} strokeWidth={5} strokeLinecap="round" />
  </g>
);
const flag: C = ({color = '#E5231B'}) => (
  <g>
    <line x1={-40} y1={-96} x2={-40} y2={96} {...st} />
    <path d="M-40 -96 H70 L50 -62 L70 -28 H-40Z" fill={color} {...st} />
  </g>
);
const magnifier: C = () => (
  <g>
    <circle cx={-14} cy={-14} r={52} fill="#DFF3FF" {...st} />
    <line x1={24} y1={24} x2={78} y2={78} stroke={INK} strokeWidth={16} strokeLinecap="round" />
  </g>
);
const battery: C = ({color = '#2FBF71'}) => (
  <g>
    <rect x={-70} y={-38} width={132} height={76} rx={10} fill="#FFFFFF" {...st} />
    <rect x={62} y={-16} width={14} height={32} rx={4} fill={INK} />
    {[0, 1, 2].map((i) => <rect key={i} x={-58 + i * 38} y={-26} width={30} height={52} rx={4} fill={color} />)}
  </g>
);
const wifi: C = ({color = '#3D6FE0'}) => (
  <g fill="none" stroke={color} strokeWidth={12} strokeLinecap="round">
    <path d="M-62 -18 A88 88 0 0 1 62 -18" /><path d="M-40 6 A56 56 0 0 1 40 6" /><path d="M-18 28 A24 24 0 0 1 18 28" />
    <circle cy={52} r={7} fill={color} stroke="none" />
  </g>
);
const factory: C = ({t}) => (
  <g>
    <rect x={-90} y={-10} width={180} height={90} fill="#A0A7B4" {...st} />
    <rect x={-70} y={-70} width={26} height={60} fill="#8A91A0" {...st} />
    <rect x={-26} y={-90} width={26} height={80} fill="#8A91A0" {...st} />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={-13 + Math.sin(t * 2 + i) * 8} cy={-110 - ((t * 30 + i * 28) % 84)} r={14 + i * 4} fill="#CFCFCF" opacity={0.85} />
    ))}
    <rect x={20} y={20} width={50} height={60} fill="#EEE" {...st} />
  </g>
);
const drop: C = ({color = '#3FA9F5'}) => <path d="M0 -70 C40 -16 52 4 52 28 A52 52 0 0 1 -52 28 C-52 4 -40 -16 0 -70Z" fill={color} {...st} />;
const fire: C = ({t}) => (
  <g transform={`scale(1 ${1 + 0.06 * Math.sin(t * 20)})`}>
    <path d="M0 -84 C30 -44 62 -22 54 24 A54 54 0 0 1 -54 24 C-60 -6 -26 -26 0 -84Z" fill="#FF7A18" {...st} />
    <path d="M0 -20 C20 0 32 14 26 34 A28 28 0 0 1 -26 34 C-30 14 -14 4 0 -20Z" fill="#FFD93D" />
  </g>
);
const tick: C = ({color = '#2FBF71'}) => (
  <g>
    <circle r={60} fill={color} {...st} />
    <polyline points="-30,2 -8,26 32,-22" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const cross: C = ({color = '#E5231B'}) => (
  <g>
    <circle r={60} fill={color} {...st} />
    <path d="M-26 -26 L26 26 M26 -26 L-26 26" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
  </g>
);

export const PROPS: Record<string, C> = {
  sun, moon, star, cloud, planet, earth, rocket, satellite, tree, house, building,
  skyscraper, car, robot, laptop, phone, bulb, board, chart_up, chart_down, bars,
  arrow, question, exclamation, clock, coin, gear, drone, solar_panel, wind_turbine,
  chip, book, flag, magnifier, battery, wifi, factory, drop, fire, tick, cross,
};
