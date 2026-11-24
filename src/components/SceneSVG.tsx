import React from 'react';
import type {PropSpec, Scene} from '../types';
import {BACKGROUNDS, NO_GROUND} from './backgrounds';
import {PROPS} from './props';
import {CharacterView} from './Character';
import {cameraTransform} from '../lib/camera';
import {clamp, easeInOut, easeOutBack, lerp} from '../lib/math';
import {INK} from './Stickman';

const PropView: React.FC<{p: PropSpec; t: number}> = ({p, t}) => {
  const Comp = PROPS[p.type];
  const appear = p.at ?? 0;
  const local = t - appear;
  if (!Comp || local < 0 || (p.until !== undefined && t > p.until)) return null;

  const pop = easeOutBack(clamp(local / 0.45));
  let x = p.x, y = p.y;
  if (p.to) {
    const k = easeInOut(clamp(local / (p.dur ?? 2)));
    x = lerp(p.x, p.to.x, k);
    y = lerp(p.y, p.to.y, k);
  }
  let s = (p.scale ?? 1) * pop;
  let rot = p.rotate ?? 0;
  if (p.anim === 'float') y += 12 * Math.sin(t * 2 + p.x * 0.01);
  if (p.anim === 'spin') rot += t * 60;
  if (p.anim === 'pulse') s *= 1 + 0.06 * Math.sin(t * 4);
  if (p.anim === 'shake') x += 4 * Math.sin(t * 40);

  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${p.flip ? -s : s} ${s})`}>
      <Comp color={p.color} t={t} />
    </g>
  );
};

export const SceneSVG: React.FC<{
  scene: Scene;
  t: number;
  frame: number;
  duration: number;
  fontFamily?: string;
}> = ({scene, t, frame, duration, fontFamily = 'sans-serif'}) => {
  const Bg = BACKGROUNDS[scene.background] ?? BACKGROUNDS.plain;
  const props = scene.props ?? [];
  return (
    <g>
      <g transform={cameraTransform(scene.camera, t, duration)}>
        <Bg t={t} />
        {props.filter((p) => !p.front).map((p, i) => <PropView key={'b' + i} p={p} t={t} />)}
        {scene.character && (
          <CharacterView spec={scene.character} t={t} frame={frame} hasGround={!NO_GROUND.has(scene.background)} />
        )}
        {props.filter((p) => p.front).map((p, i) => <PropView key={'f' + i} p={p} t={t} />)}
        {(scene.labels ?? []).map((l, i) => {
          const local = t - (l.at ?? 0);
          if (local < 0) return null;
          const k = easeOutBack(clamp(local / 0.4));
          return (
            <text
              key={i} x={l.x} y={l.y} textAnchor="middle" fontFamily={fontFamily} fontWeight={700}
              fontSize={l.size ?? 80} fill={l.color ?? '#FFFFFF'} stroke={INK} strokeWidth={(l.size ?? 80) / 9}
              paintOrder="stroke" strokeLinejoin="round" opacity={clamp(local / 0.2)}
              transform={`translate(${l.x} ${l.y}) scale(${k}) translate(${-l.x} ${-l.y})`}
            >
              {l.text}
            </text>
          );
        })}
      </g>
    </g>
  );
};
