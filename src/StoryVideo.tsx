import React from 'react';
import {
  AbsoluteFill, Audio, Sequence, interpolate, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion';
import data from './data/scenes.json';
import {JointName, Keyframe, Pose, Scene, StoryData, palette} from './types';
import {makePose} from './poses';
import {Stickman} from './Stickman';
import {Background} from './Background';
import {Prop} from './Prop';

const GROUND = 900;
const story = data as StoryData;

const ease = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

const lerpPose = (a: Pose, b: Pose, t: number): Pose => {
  const out = {} as Pose;
  (Object.keys(a) as JointName[]).forEach((j) => {
    out[j] = [a[j][0] + (b[j][0] - a[j][0]) * t, a[j][1] + (b[j][1] - a[j][1]) * t];
  });
  return out;
};

const sceneFrames = (s: Scene, fps: number) => Math.max(1, Math.round(s.durationSec * fps));

export const totalFrames = (fps: number) =>
  story.scenes.reduce((n, s) => n + sceneFrames(s, fps), 0);

const SceneView: React.FC<{scene: Scene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const dur = sceneFrames(scene, fps);
  const t = dur <= 1 ? 1 : Math.min(1, frame / (dur - 1));

  const kfs = scene.keyframes.map((k: Keyframe) => ({
    at: k.at,
    pose: makePose(k.pose, k.x, k.groundY ?? GROUND),
    expression: k.expression ?? 'neutral',
  }));

  // find the last keyframe that has started, then blend toward the next one
  let i = 0;
  for (let k = 0; k < kfs.length; k++) if (kfs[k].at <= t) i = k;
  const a = kfs[i];
  const b = kfs[i + 1];
  const pose = b ? lerpPose(a.pose, b.pose, ease((t - a.at) / Math.max(1e-6, b.at - a.at))) : a.pose;

  const opacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const {fg} = palette(scene.theme);

  return (
    <AbsoluteFill style={{opacity}}>
      <svg width={width} height={height} viewBox="0 0 1920 1080">
        <Background env={scene.environment} theme={scene.theme} />
        {scene.props?.map((p, idx) => <Prop key={idx} prop={p} fg={fg} />)}
        <Stickman pose={pose} expression={a.expression} theme={scene.theme} />
      </svg>
      {scene.caption && (
        <div style={{
          position: 'absolute', bottom: 40, left: 0, right: 0, textAlign: 'center',
          fontFamily: "'Noto Sans Devanagari', 'Mangal', sans-serif",
          fontSize: 46, fontWeight: 600, color: '#FFFFFF',
        }}>
          <span style={{background: 'rgba(0,0,0,0.6)', padding: '8px 24px', borderRadius: 12}}>
            {scene.caption}
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const StoryVideo: React.FC = () => {
  const {fps} = useVideoConfig();
  let start = 0;
  return (
    <AbsoluteFill style={{backgroundColor: '#FFFFFF'}}>
      {story.scenes.map((s) => {
        const d = sceneFrames(s, fps);
        const el = (
          <Sequence key={s.id} from={start} durationInFrames={d}>
            <SceneView scene={s} />
          </Sequence>
        );
        start += d;
        return el;
      })}
      {story.audio ? <Audio src={staticFile(story.audio)} /> : null}
    </AbsoluteFill>
  );
};
