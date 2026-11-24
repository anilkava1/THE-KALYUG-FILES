import {loadFont} from '@remotion/google-fonts/NotoSansDevanagari';

export const {fontFamily: FONT} = loadFont('normal', {
  weights: ['700'],
  subsets: ['devanagari', 'latin'],
});
