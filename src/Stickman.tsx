import React from 'react';
import {Expression, Pose, Theme, palette} from './types';

// LOCKED CHARACTER: white round head, dot eyes, thin black body, RED cap.
// Do not change these values per scene.
export const HEAD_R = 44;
export const LIMB_W = 12;
const CAP_RED = '#E53935';

export const Stickman: React.FC<{pose: Pose; expression: Expression; theme: Theme}> = ({
  pose,
  expression,
  theme,
}) => {
  const {fg, bg} = palette(theme);
  const [hx, hy] = [pose.neck[0], pose.neck[1] - HEAD_R - 6];

  const limb = (a: Vec, b: Vec) => (
    <line
      x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]}
      stroke={fg} strokeWidth={LIMB_W} strokeLinecap="round"
    />
  );

  const mouth = () => {
    switch (expression) {
      case 'happy':
        return (
          <path d={`M ${hx - 14} ${hy + 14} Q ${hx} ${hy + 30} ${hx + 14} ${hy + 14}`}
            stroke={fg} strokeWidth={5} fill="none" strokeLinecap="round" />
        );
      case 'sad':
        return (
          <path d={`M ${hx - 14} ${hy + 24} Q ${hx} ${hy + 10} ${hx + 14} ${hy + 24}`}
            stroke={fg} strokeWidth={5} fill="none" strokeLinecap="round" />
        );
      case 'surprised':
        return <circle cx={hx} cy={hy + 22} r={7} fill={fg} />;
      default:
        return (
          <line x1={hx - 12} y1={hy + 18} x2={hx + 12} y2={hy + 18}
            stroke={fg} strokeWidth={5} strokeLinecap="round" />
        );
    }
  };

  return (
    <g>
      {limb(pose.neck, pose.hip)}
      {limb(pose.neck, pose.lElbow)}{limb(pose.lElbow, pose.lHand)}
      {limb(pose.neck, pose.rElbow)}{limb(pose.rElbow, pose.rHand)}
      {limb(pose.hip, pose.lKnee)}{limb(pose.lKnee, pose.lFoot)}
      {limb(pose.hip, pose.rKnee)}{limb(pose.rKnee, pose.rFoot)}

      <circle cx={hx} cy={hy} r={HEAD_R} fill={bg} stroke={fg} strokeWidth={LIMB_W} />

      {/* red cap (identity marker) */}
      <path
        d={`M ${hx - HEAD_R - 3} ${hy - 4} A ${HEAD_R + 3} ${HEAD_R + 3} 0 0 1 ${hx + HEAD_R + 3} ${hy - 4} Z`}
        fill={CAP_RED}
      />
      <rect x={hx + HEAD_R - 6} y={hy - 10} width={36} height={12} rx={6} fill={CAP_RED} />

      <circle cx={hx - 15} cy={hy - 2} r={5.5} fill={fg} />
      <circle cx={hx + 15} cy={hy - 2} r={5.5} fill={fg} />
      {mouth()}
    </g>
  );
};
