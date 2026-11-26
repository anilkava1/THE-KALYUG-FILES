import React from 'react';
import {SceneProp} from './types';

export const Prop: React.FC<{prop: SceneProp; fg: string}> = ({prop, fg}) => {
  const common = {stroke: fg, strokeWidth: 8};
  let shape: React.ReactNode = null;

  switch (prop.type) {
    case 'phone':
      shape = <rect x={-60} y={-100} width={120} height={200} rx={18} fill="#BDBDBD" {...common} />;
      break;
    case 'book':
      shape = <rect x={-80} y={-55} width={160} height={110} rx={6} fill="#1E88E5" {...common} />;
      break;
    case 'globe':
      shape = <circle r={70} fill="#43A047" {...common} />;
      break;
    case 'bulb':
      shape = (
        <>
          <circle cy={-20} r={45} fill="#FDD835" {...common} />
          <rect x={-22} y={20} width={44} height={28} fill="#9E9E9E" {...common} />
        </>
      );
      break;
    case 'clock':
      shape = (
        <>
          <circle r={70} fill="#FFFFFF" {...common} />
          <line x1={0} y1={0} x2={0} y2={-45} {...common} />
          <line x1={0} y1={0} x2={35} y2={0} {...common} />
        </>
      );
      break;
  }

  const s = prop.scale ?? 1;
  return <g transform={`translate(${prop.x} ${prop.y}) scale(${s})`}>{shape}</g>;
};
