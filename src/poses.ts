import {Pose, PoseName, Vec} from './types';

// Distance from hip to ground-level feet and from hip to neck
const HIP_TO_GROUND = 180;
const HIP_TO_NECK = 120;

type Offsets = {
  lE: Vec; lH: Vec; rE: Vec; rH: Vec; // arms, relative to neck
  lK: Vec; lF: Vec; rK: Vec; rF: Vec; // legs, relative to hip
};

const base: Offsets = {
  lE: [-40, 50], lH: [-45, 100], rE: [40, 50], rH: [45, 100],
  lK: [-22, 90], lF: [-28, 180], rK: [22, 90], rF: [28, 180],
};

const POSES: Record<PoseName, Offsets> = {
  standing: base,
  pointing_right: {...base, rE: [60, -5], rH: [120, -10]},
  pointing_left: {...base, lE: [-60, -5], lH: [-120, -10]},
  thinking: {...base, rE: [35, 45], rH: [5, -5]},
  arms_up: {...base, lE: [-45, -45], lH: [-60, -100], rE: [45, -45], rH: [60, -100]},
  hands_on_head: {...base, lE: [-50, -20], lH: [-22, -60], rE: [50, -20], rH: [22, -60]},
  walk_a: {...base, lK: [-35, 88], lF: [-60, 176], rK: [35, 92], rF: [50, 184]},
  walk_b: {...base, lK: [35, 92], lF: [50, 184], rK: [-35, 88], rF: [-60, 176]},
};

const add = (a: Vec, b: Vec): Vec => [a[0] + b[0], a[1] + b[1]];

export function makePose(name: PoseName, x: number, groundY: number): Pose {
  const o = POSES[name];
  const hip: Vec = [x, groundY - HIP_TO_GROUND];
  const neck: Vec = [x, hip[1] - HIP_TO_NECK];
  return {
    neck,
    hip,
    lElbow: add(neck, o.lE),
    lHand: add(neck, o.lH),
    rElbow: add(neck, o.rE),
    rHand: add(neck, o.rH),
    lKnee: add(hip, o.lK),
    lFoot: add(hip, o.lF),
    rKnee: add(hip, o.rK),
    rFoot: add(hip, o.rF),
  };
}
