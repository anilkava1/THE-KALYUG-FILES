import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import script from './data/script.json';
import type {ScriptFile} from './types';
import {layout} from './lib/timing';
import {SceneFrame} from './components/SceneFrame';

const data = script as unknown as ScriptFile;

/** Renders ONE scene (0-based sceneIndex). Used for fast previews / stills. */
export const ScenePreview: React.FC<{sceneIndex: number}> = ({sceneIndex}) => {
  const scene = data.scenes[sceneIndex];
  const t = layout(data)[sceneIndex];
  if (!scene || !t) return <AbsoluteFill style={{background: '#300'}} />;
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <SceneFrame scene={scene} meta={data.meta} lead={0} isFirst={false} durationFrames={t.base} />
      {scene.audio ? <Audio src={staticFile(`audio/${scene.audio}`)} /> : null}
    </AbsoluteFill>
  );
};
