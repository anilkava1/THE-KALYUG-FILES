import React from 'react';
import type {Mood, Pose} from '../types';

/**
 * THE LOCKED CHARACTER. Do not restyle.
 * White round head, two dot eyes, small black mouth, thin black body,
 * one red baseball cap. No clothes, shoes or accessories.
 */
export const INK = '#111111';
export const CAP_RED = '#E5231B';
const CAP_DARK = '#B3150F';
const LW = 6;

const UPPER_ARM = 46, FOREARM = 42, THIGH = 48, SHIN = 46;
export const TORSO = 70, SHOULDER = 58, HEAD_R = 28;
export const HIP_HEIGHT = 88; // hip -> ground distance when standing

const d2r = Math.PI / 180;
const dir = (a: number): [number, number] => [Math.sin(a * d2r), Math.cos(a * d2r)];

const limb = (x: number, y: number, a1: number, a2: number, l1: number, l2: number) => {
  const [dx1, dy1] = dir(a1);
  const ex = x + dx1 * l1, ey = y + dy1 * l1;
  const [dx2, dy2] = dir(a2);
  return `${x},${y} ${ex},${ey} ${ex + dx2 * l2},${ey + dy2 * l2}`;
};

const line = {
  fill: 'none', stroke: INK, strokeWidth: LW,
  strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
};

const MOUTH: Record<Mood, string> = {
  neutral: 'M -3 17 Q 5 19 13 17',
  happy: 'M -4 14 Q 5 26 14 14',
  sad: 'M -3 21 Q 5 13 13 21',
  shocked: '',
  thinking: 'M -2 18 L 12 16',
  angry: 'M -3 19 L 1 16 L 5 19 L 9 16 L 13 19',
  excited: '',
  worried: 'M -3 18 Q 0 15 3 18 T 9 18 T 15 18',
};

const EYE_LOOK: Record<Mood, [number, number]> = {
  neutral: [0, 0], happy: [0, 0], sad: [0, 2], shocked: [0, 0],
  thinking: [2, -3], angry: [0, 0], excited: [0, 0], worried: [0, 1],
};

export interface StickmanProps {
  pose: Pose;
  mood: Mood;
  mouthOpen?: number; // 0..1 while talking
  blink?: boolean;
}

export const Stickman: React.FC<StickmanProps> = ({pose, mood, mouthOpen = 0, blink = false}) => {
  const p = pose;
  const talk = mouthOpen > 0.02 && mood !== 'shocked';
  const [lx, ly] = EYE_LOOK[mood];
  const eyeR = mood === 'shocked' ? 4.6 : mood === 'angry' ? 3.1 : 3.7;
  const eyeRy = blink ? 0.7 : eyeR;

  const farArm = limb(0, -SHOULDER, p.fUA, p.fUA + p.fEL, UPPER_ARM, FOREARM);
  const nearArm = limb(0, -SHOULDER, p.nUA, p.nUA + p.nEL, UPPER_ARM, FOREARM);
  const farLeg = limb(0, 0, p.fTh, p.fTh - p.fKn, THIGH, SHIN);
  const nearLeg = limb(0, 0, p.nTh, p.nTh - p.nKn, THIGH, SHIN);

  return (
    <g transform={`translate(${p.dx} ${p.bob + p.drop})`}>
      <polyline points={farLeg} {...line} />
      <g transform={`rotate(${p.lean})`}>
        <polyline points={farArm} {...line} />
        <line x1={0} y1={0} x2={0} y2={-TORSO} {...line} />
      </g>
      <polyline points={nearLeg} {...line} />
      <g transform={`rotate(${p.lean})`}>
        <polyline points={nearArm} {...line} />
        <g transform={`translate(0 ${-TORSO}) rotate(${p.headTilt})`}>
          <g transform={`translate(0 ${-HEAD_R + 3})`}>
            <circle r={HEAD_R} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
            {/* face */}
            <ellipse cx={-3 + lx} cy={6 + ly} rx={eyeR} ry={eyeRy} fill={INK} />
            <ellipse cx={13 + lx} cy={6 + ly} rx={eyeR} ry={eyeRy} fill={INK} />
            {talk ? (
              <ellipse cx={5} cy={18} rx={6} ry={1.5 + mouthOpen * 6} fill={INK} />
            ) : mood === 'shocked' ? (
              <ellipse cx={5} cy={19} rx={5} ry={7} fill={INK} />
            ) : mood === 'excited' ? (
              <path d="M -4 14 Q 5 31 14 14 Z" fill={INK} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
            ) : (
              <path d={MOUTH[mood]} fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" />
            )}
            {/* red baseball cap */}
            <path d="M 12 -6 C 30 -13 48 -9 54 -1 C 42 4 26 3 12 -1 Z" fill={CAP_DARK} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M -30 -4 A 30 30 0 0 1 30 -4 Z" fill={CAP_RED} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
            <circle cx={0} cy={-33} r={3.6} fill={CAP_RED} stroke={INK} strokeWidth={2.5} />
          </g>
        </g>
      </g>
    </g>
  );
};
