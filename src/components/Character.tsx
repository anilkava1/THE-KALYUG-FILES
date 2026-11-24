import React from 'react';
import type {CharacterSpec} from '../types';
import {resolveCharacter, mouthOpenAt} from '../lib/character';
import {Stickman, HIP_HEIGHT, INK} from './Stickman';

export const GROUND_Y = 800;

export const CharacterView: React.FC<{
  spec: CharacterSpec;
  t: number;
  frame: number;
  hasGround: boolean;
}> = ({spec, t, frame, hasGround}) => {
  const c = resolveCharacter(spec, t);
  const blink = frame % 96 < 4;
  const hipY = GROUND_Y - HIP_HEIGHT * c.scale - c.y;
  const flip = c.facing === 'left' ? -1 : 1;
  const air = Math.max(0, -c.pose.bob) + c.y / c.scale;
  const shadowK = Math.max(0.45, 1 - air / 160);

  return (
    <g>
      {hasGround && (
        <ellipse
          cx={c.x} cy={GROUND_Y + 6} rx={70 * c.scale * shadowK} ry={9 * c.scale * shadowK}
          fill="#000" opacity={0.18}
        />
      )}
      <g transform={`translate(${c.x} ${hipY}) scale(${c.scale * flip} ${c.scale})`}>
        {c.action === 'sit' && (
          <g stroke={INK} strokeWidth={5} strokeLinecap="round" fill="#C58A4B">
            <rect x={-34} y={c.pose.drop + 2} width={68} height={12} rx={4} />
            <line x1={-24} y1={c.pose.drop + 14} x2={-24} y2={HIP_HEIGHT + 4} />
            <line x1={24} y1={c.pose.drop + 14} x2={24} y2={HIP_HEIGHT + 4} />
          </g>
        )}
        <Stickman
          pose={c.pose}
          mood={c.mood}
          mouthOpen={c.talking ? mouthOpenAt(t) : 0}
          blink={blink}
        />
      </g>
    </g>
  );
};
