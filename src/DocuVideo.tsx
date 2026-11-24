import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import script from './data/script.json';
import type {ScriptFile} from './types';
import {layout} from './lib/timing';
import {SceneFrame} from './components/SceneFrame';

const data = script as unknown as ScriptFile;

export const DocuVideo: React.FC = () => {
  const timing = layout(data);
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {data.scenes.map((scene, i) => (
        <Sequence key={'v' + i} from={timing[i].from} durationInFrames={timing[i].duration}>
          <SceneFrame
            scene={scene}
            meta={data.meta}
            lead={timing[i].lead}
            isFirst={i === 0}
            durationFrames={timing[i].duration}
          />
        </Sequence>
      ))}
      {data.scenes.map((scene, i) =>
        scene.audio ? (
          <Sequence key={'a' + i} from={timing[i].start} durationInFrames={timing[i].base}>
            <Audio src={staticFile(`audio/${scene.audio}`)} />
          </Sequence>
        ) : null,
      )}
    </AbsoluteFill>
  );
};
