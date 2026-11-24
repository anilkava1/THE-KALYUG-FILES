import React from 'react';
import {Composition} from 'remotion';
import script from './data/script.json';
import type {ScriptFile} from './types';
import {layout, totalFrames} from './lib/timing';
import {DocuVideo} from './DocuVideo';
import {ScenePreview} from './ScenePreview';

const data = script as unknown as ScriptFile;
const {fps, width, height} = data.meta;

export const Root: React.FC = () => (
  <>
    <Composition
      id="DocuVideo"
      component={DocuVideo}
      width={width}
      height={height}
      fps={fps}
      durationInFrames={totalFrames(data)}
      calculateMetadata={() => ({durationInFrames: totalFrames(data)})}
    />
    <Composition
      id="ScenePreview"
      component={ScenePreview}
      width={width}
      height={height}
      fps={fps}
      durationInFrames={90}
      defaultProps={{sceneIndex: 0}}
      calculateMetadata={({props}) => ({
        durationInFrames: layout(data)[props.sceneIndex]?.base ?? 90,
      })}
    />
  </>
);
