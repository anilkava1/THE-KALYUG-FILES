import type {CameraSpec} from '../types';
import {clamp, easeInOut, lerp} from './math';

export const cameraTransform = (cam: CameraSpec | undefined, t: number, dur: number) => {
  const c = cam ?? {};
  const k = easeInOut(clamp(t / Math.max(0.1, dur)));
  const z = lerp(c.zoomFrom ?? 1.0, c.zoomTo ?? 1.05, k);
  const f = c.focus ?? {x: 960, y: 540};
  const a = c.panFrom ?? {x: 0, y: 0}, b = c.panTo ?? {x: 0, y: 0};
  const px = lerp(a.x, b.x, k), py = lerp(a.y, b.y, k);
  return `translate(${f.x + px} ${f.y + py}) scale(${z}) translate(${-f.x} ${-f.y})`;
};
