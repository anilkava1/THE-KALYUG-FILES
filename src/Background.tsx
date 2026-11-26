import React from 'react';
import {Environment, Theme, palette} from './types';

const GROUND = 900;
const W = 1920;
const H = 1080;

// deterministic pseudo-random so every frame renders identically
const rnd = (i: number) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

export const Background: React.FC<{env: Environment; theme: Theme}> = ({env, theme}) => {
  const {fg, bg} = palette(theme);
  const ground = <line x1={0} y1={GROUND} x2={W} y2={GROUND} stroke={fg} strokeWidth={6} />;
  let content: React.ReactNode = null;

  switch (env) {
    case 'space':
      content = Array.from({length: 140}, (_, i) => (
        <circle key={i} cx={rnd(i) * W} cy={rnd(i + 500) * H} r={1 + rnd(i + 900) * 2.5} fill="#FFFFFF" />
      ));
      break;
    case 'planet':
      content = (
        <>
          <circle cx={1550} cy={260} r={150} fill="#2E86DE" stroke={fg} strokeWidth={8} />
          <path d="M1430 230 Q1550 180 1660 260 Q1600 300 1500 290 Z" fill="#43A047" />
          {ground}
        </>
      );
      break;
    case 'city':
      content = (
        <>
          {Array.from({length: 9}, (_, i) => {
            const h = 150 + rnd(i + 40) * 250;
            return (
              <rect key={i} x={i * 210} y={GROUND - h} width={150 + rnd(i + 70) * 60} height={h}
                fill="#CFD8DC" stroke={fg} strokeWidth={6} />
            );
          })}
          {ground}
        </>
      );
      break;
    case 'nature':
      content = (
        <>
          <circle cx={1650} cy={200} r={90} fill="#FFC107" />
          {Array.from({length: 5}, (_, i) => {
            const x = i * 380 + 120;
            return (
              <g key={i}>
                <rect x={x - 10} y={GROUND - 120} width={20} height={120} fill="#6D4C41" />
                <polygon points={`${x},${GROUND - 300} ${x - 70},${GROUND - 110} ${x + 70},${GROUND - 110}`}
                  fill="#2E7D32" />
              </g>
            );
          })}
          {ground}
        </>
      );
      break;
    default:
      content = ground;
  }

  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill={bg} />
      {content}
    </g>
  );
};
