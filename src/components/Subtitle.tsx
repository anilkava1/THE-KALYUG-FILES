import React from 'react';
import {FONT} from '../fonts';
import {clamp} from '../lib/math';

export const Subtitle: React.FC<{text: string; frame: number}> = ({text, frame}) => {
  const o = clamp(frame / 6);
  return (
    <div
      style={{
        position: 'absolute', left: 0, right: 0, bottom: 44,
        display: 'flex', justifyContent: 'center',
        opacity: o, transform: `translateY(${(1 - o) * 14}px)`,
      }}
    >
      <div
        style={{
          maxWidth: 1560, padding: '14px 36px', borderRadius: 24,
          background: 'rgba(10,10,22,0.78)', color: '#fff',
          fontFamily: FONT, fontWeight: 700, fontSize: 54, lineHeight: 1.35, textAlign: 'center',
        }}
      >
        {text}
      </div>
    </div>
  );
};
