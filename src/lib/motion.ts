/** Shared timing for every animation in the app. Springs use motion's
 * `visualDuration`, which says when the movement *looks* finished: the old
 * stiffness/damping pairs kept settling for 0.5-0.8s, so each tap felt like
 * waiting for the UI to catch up. */
export const SNAP = { type: "spring", visualDuration: 0.2, bounce: 0 } as const;
/** Slightly longer, for things that travel far (sheets, month slide). */
export const GLIDE = { type: "spring", visualDuration: 0.28, bounce: 0 } as const;
/** A selection mark hopping between cells — a hint of overshoot. */
export const HOP = { type: "spring", visualDuration: 0.16, bounce: 0.1 } as const;
/** Plain fades. */
export const FADE = { duration: 0.14, ease: [0.2, 0.8, 0.2, 1] } as const;
