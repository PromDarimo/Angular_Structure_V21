import { trigger, state, style, animate, transition } from '@angular/animations';

const EASE_IN_OUT_150MS = '150ms ease-in-out';
const HIDE_TO_SHOW = 'hide <=> show';
const SHOW_TO_HIDE = 'show <=> hide';

export const SHOW = 'show';
export const HIDE = 'hide';

export const shortScaleAnimation = trigger('animation', [
  state(HIDE, style({
    opacity: 0,
    transform: 'scale(0.8)'
  })),
  state(SHOW, style({
    opacity: 1,
    transform: 'scale(1)'
  })),
  transition(HIDE_TO_SHOW, animate(EASE_IN_OUT_150MS)),
  transition(SHOW_TO_HIDE, animate(EASE_IN_OUT_150MS))
]);
