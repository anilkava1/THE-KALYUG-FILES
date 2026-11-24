import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Meta, Scene} from '../types';
import {SceneSVG} from './SceneSVG';
import {Subtitle} from './Subtitle';
import {FONT} from '../fonts';
import {clamp, easeOut} from '../lib/math';

export const SceneFrame: React.FC<{
  scene: Scene;
  meta: Meta;
  lead: number;
  isFirst: boolean;
  durationFrames: number;
}> = ({scene, meta, lead, isFirst, durationFrames}) => {
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  const T = meta.transitionFrames ?? 10;
  const t = frame / fps;

  const style: React.CSSProperties = {};
  if (isFirst) {
    style.opacity = clamp(frame / 10);
  } else if (lead > 0) {
    const e = easeOut(clamp(frame / T));
    const kind = scene.transition ?? 'fade';
    if (kind === 'fade') style.opacity = e;
    if (kind === 'slide') style.transform = `translateX(${(1 - e) * width}px)`;
    if (kind === 'zoom') {
      style.opacity = e;
      style.transform = `scale(${1.18 - 0.18 * e})`;
    }
  }

  const showSub = (meta.showSubtitles ?? true) && scene.subtitle !== false;
  const subText = typeof scene.subtitle === 'string' ? scene.subtitle : scene.text;

  return (
    <AbsoluteFill style={style}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{display: 'block'}}>
        <SceneSVG scene={scene} t={t} frame={frame} duration={durationFrames / fps} fontFamily={FONT} />
      </svg>
      {showSub && <Subtitle text={subText} frame={Math.max(0, frame - lead)} />}
    </AbsoluteFill>
  );
};
