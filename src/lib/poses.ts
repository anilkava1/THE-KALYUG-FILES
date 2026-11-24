import type {Action, Pose} from '../types';

const S = Math.sin;
const C = Math.cos;

export const BASE: Pose = {
  lean: 0, headTilt: 0, drop: 0, bob: 0, dx: 0,
  fUA: -6, fEL: 10, nUA: 6, nEL: 10,
  fTh: -3, fKn: 2, nTh: 3, nKn: 2,
};

const breathe = (t: number) => S(t * 2.2) * 1.6;

type Fn = (t: number) => Partial<Pose>;

const ACTIONS: Record<Action, Fn> = {
  idle: (t) => ({bob: breathe(t), fUA: -6 + S(t * 1.7) * 2, nUA: 6 + S(t * 1.7 + 1) * 2}),

  talk: (t) => ({
    bob: breathe(t),
    nUA: 30 + 22 * S(t * 3.4), nEL: 35 + 25 * S(t * 3.4 + 1.2),
    fUA: -8 + 4 * S(t * 2.1),
    lean: 2 + S(t * 1.3) * 1.5, headTilt: S(t * 2.2) * 3,
  }),

  walk: (t) => {
    const p = t * Math.PI * 2 * 0.95;
    return {
      bob: 7 * Math.abs(S(p)) - 3,
      nTh: 30 * S(p), fTh: -30 * S(p),
      nKn: 8 + 38 * Math.max(0, C(p)), fKn: 8 + 38 * Math.max(0, -C(p)),
      nUA: -26 * S(p), fUA: 26 * S(p), nEL: 18, fEL: 18,
      lean: 4,
    };
  },

  run: (t) => {
    const p = t * Math.PI * 2 * 1.6;
    return {
      bob: -12 * Math.abs(C(p)) + 6,
      nTh: 52 * S(p), fTh: -52 * S(p),
      nKn: 20 + 70 * Math.max(0, C(p)), fKn: 20 + 70 * Math.max(0, -C(p)),
      nUA: -58 * S(p), fUA: 58 * S(p), nEL: 95, fEL: 95,
      lean: 14,
    };
  },

  wave: (t) => ({
    bob: breathe(t), nUA: 166, nEL: 24 * S(t * 9), fUA: -8, lean: -1, headTilt: 3,
  }),

  point: (t) => ({
    bob: breathe(t), nUA: 88, nEL: 3 * S(t * 2), fUA: -8, lean: 3, headTilt: 2,
  }),

  point_up: (t) => ({
    bob: breathe(t), nUA: 172, nEL: 0, fUA: -8, lean: -2, headTilt: -10,
  }),

  think: (t) => ({
    bob: breathe(t), nUA: 85, nEL: 155, fUA: -8, fEL: 12,
    headTilt: 6 + S(t * 1.1) * 3, lean: 2,
  }),

  shocked: (t) => ({
    dx: 1.5 * S(t * 38), bob: -2,
    nUA: 62, fUA: -62, nEL: 30, fEL: -30,
    fTh: -12, nTh: 12, lean: -8, headTilt: -4,
  }),

  celebrate: (t) => {
    const j = Math.abs(S(t * 5.5));
    return {
      bob: -46 * j,
      nUA: 166 + 8 * S(t * 11), fUA: -166 - 8 * S(t * 11 + 1), nEL: 10, fEL: -10,
      nKn: 35 * (1 - j), fKn: 35 * (1 - j), nTh: 14 * (1 - j), fTh: -14 * (1 - j),
      headTilt: -4,
    };
  },

  present: (t) => ({
    bob: breathe(t), nUA: 105 + 6 * S(t * 2.4), nEL: 12,
    fUA: -14, fEL: 20, lean: 2, headTilt: 3,
  }),

  shrug: (t) => ({
    bob: breathe(t), fUA: -48, nUA: 48, fEL: -70, nEL: 70,
    headTilt: 8 + S(t * 1.5) * 2, lean: 1,
  }),

  look_up: (t) => ({bob: breathe(t), headTilt: -20, lean: -3, nUA: 6, fUA: -6}),

  sit: (t) => ({
    drop: 42, bob: breathe(t) * 0.5,
    fTh: 82, nTh: 88, fKn: 82, nKn: 88,
    nUA: 28, nEL: 70, fUA: 10, fEL: 60, lean: 3,
  }),

  sad: (t) => ({
    lean: 9, headTilt: 14, bob: breathe(t) * 0.5 + 2,
    nUA: 4, nEL: 6, fUA: -4, fEL: 6 + S(t * 0.8) * 2,
  }),

  float: (t) => ({
    bob: 14 * S(t * 1.4),
    fUA: -40 + 8 * S(t * 1.4), nUA: 44 + 8 * S(t * 1.4 + 1),
    fEL: -12, nEL: 12, fTh: -14, fKn: 30, nTh: 16, nKn: 24,
    lean: S(t * 0.9) * 3,
  }),
};

export const poseFor = (action: Action, t: number): Pose => ({
  ...BASE,
  ...(ACTIONS[action] ?? ACTIONS.idle)(t),
});

export const lerpPose = (a: Pose, b: Pose, k: number): Pose => {
  const out = {} as Pose;
  (Object.keys(a) as (keyof Pose)[]).forEach((key) => {
    out[key] = a[key] + (b[key] - a[key]) * k;
  });
  return out;
};
