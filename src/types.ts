export type Mood =
  | 'neutral' | 'happy' | 'sad' | 'shocked'
  | 'thinking' | 'angry' | 'excited' | 'worried';

export type Action =
  | 'idle' | 'talk' | 'walk' | 'run' | 'wave' | 'point' | 'point_up'
  | 'think' | 'shocked' | 'celebrate' | 'present' | 'shrug'
  | 'look_up' | 'sit' | 'sad' | 'float';

export type Facing = 'left' | 'right';
export type PropAnim = 'none' | 'float' | 'spin' | 'pulse' | 'shake';
export type Transition = 'fade' | 'slide' | 'zoom' | 'none';

/** Joint angles in degrees. Limb angles are measured from "straight down",
 *  positive = toward the direction the character faces. */
export interface Pose {
  lean: number;      // torso rotation about the hip
  headTilt: number;  // head rotation about the neck
  drop: number;      // hip lowered by px (sitting)
  bob: number;       // vertical offset px (+ = down)
  dx: number;        // horizontal jitter px
  fUA: number; fEL: number; // far arm: upper arm angle, elbow flex
  nUA: number; nEL: number; // near arm
  fTh: number; fKn: number; // far leg: thigh angle, knee bend
  nTh: number; nKn: number; // near leg
}

export interface CharKey {
  at?: number;          // seconds from scene start
  x?: number;
  y?: number;           // lift above ground in px (float / jump scenes)
  scale?: number;
  action?: Action;
  mood?: Mood;
  facing?: Facing;
  talking?: boolean;
}
export interface CharacterSpec extends CharKey {
  moves?: CharKey[];
}

export interface PropSpec {
  type: string;
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  color?: string;
  flip?: boolean;
  at?: number;          // appear time (s)
  until?: number;       // disappear time (s)
  anim?: PropAnim;
  to?: {x: number; y: number}; // move to this point
  dur?: number;         // seconds for the `to` movement
  front?: boolean;      // draw in front of the character
}

export interface LabelSpec {
  text: string;
  x: number;
  y: number;
  size?: number;
  color?: string;
  at?: number;
}

export interface CameraSpec {
  zoomFrom?: number;
  zoomTo?: number;
  focus?: {x: number; y: number};
  panFrom?: {x: number; y: number};
  panTo?: {x: number; y: number};
}

export interface Scene {
  id?: string;
  text: string;                 // exact Hindi narration line
  durationSec?: number;
  audio?: string;               // file inside public/audio
  background: string;
  character?: CharacterSpec | null;
  props?: PropSpec[];
  labels?: LabelSpec[];
  camera?: CameraSpec;
  transition?: Transition;
  subtitle?: string | false;
}

export interface Meta {
  title?: string;
  fps: number;
  width: number;
  height: number;
  voice?: string;
  rate?: string;
  showSubtitles?: boolean;
  transitionFrames?: number;
}

export interface ScriptFile {
  meta: Meta;
  scenes: Scene[];
}
