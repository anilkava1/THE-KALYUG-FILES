export type Vec = [number, number];

export type JointName =
  | 'neck' | 'hip'
  | 'lElbow' | 'lHand' | 'rElbow' | 'rHand'
  | 'lKnee' | 'lFoot' | 'rKnee' | 'rFoot';

export type Pose = Record<JointName, Vec>;

export type PoseName =
  | 'standing' | 'pointing_right' | 'pointing_left' | 'thinking'
  | 'arms_up' | 'hands_on_head' | 'walk_a' | 'walk_b';

export type Expression = 'neutral' | 'happy' | 'sad' | 'surprised' | 'thinking';
export type Environment = 'plain' | 'space' | 'planet' | 'city' | 'nature';
export type Theme = 'light' | 'dark';
export type PropType = 'phone' | 'book' | 'globe' | 'bulb' | 'clock';

export interface Keyframe {
  at: number;            // 0 to 1, position inside the scene
  pose: PoseName;
  x: number;             // horizontal position of the hip (0 to 1920)
  groundY?: number;      // default 900
  expression?: Expression;
}

export interface SceneProp {
  type: PropType;
  x: number;
  y: number;
  scale?: number;
}

export interface Scene {
  id: string;
  scriptLine: string;
  visualPrompt: string;
  durationSec: number;
  environment: Environment;
  theme: Theme;
  keyframes: Keyframe[];
  props?: SceneProp[];
  caption?: string;
}

export interface StoryData {
  title: string;
  audio?: string;        // file inside /public, e.g. "voiceover.mp3"
  scenes: Scene[];
}

export const palette = (theme: Theme) =>
  theme === 'dark'
    ? {fg: '#FFFFFF', bg: '#0B0D1A'}
    : {fg: '#111111', bg: '#FFFFFF'};
