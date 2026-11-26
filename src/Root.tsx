import React from 'react';
import {Composition} from 'remotion';
import {StoryVideo, totalFrames} from './StoryVideo';

const FPS = 30;

export const Root: React.FC = () => (
  <Composition
    id="StickmanStory"
    component={StoryVideo}
    durationInFrames={totalFrames(FPS)}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
