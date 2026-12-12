// Gradient stops that follow a smoothstep curve instead of a straight line.
// A plain `color -> transparent` gradient has a visible start and end (Mach
// bands); easing both ends makes the fade impossible to pinpoint.

const STEPS = 12;

const alphaHex = (alpha: number) =>
  Math.round(Math.max(0, Math.min(1, alpha)) * 255)
    .toString(16)
    .padStart(2, "0");

const smooth = (t: number) => t * t * (3 - 2 * t);

/** Solid at `start`%, eased down to fully transparent at `end`%. */
export const fadeOut = (hex: string, max = 1, start = 0, end = 100) =>
  Array.from({ length: STEPS + 1 }, (_, i) => {
    const t = i / STEPS;
    return `${hex}${alphaHex(max * (1 - smooth(t)))} ${(start + (end - start) * t).toFixed(1)}%`;
  }).join(", ");

/** Fully transparent at `start`%, eased up to solid at `end`%. */
export const fadeIn = (hex: string, max = 1, start = 0, end = 100) =>
  Array.from({ length: STEPS + 1 }, (_, i) => {
    const t = i / STEPS;
    return `${hex}${alphaHex(max * smooth(t))} ${(start + (end - start) * t).toFixed(1)}%`;
  }).join(", ");
