/**
 * Runs before the page is drawn: tells the stylesheet that scroll scenes may use their tall
 * layouts, so nothing changes height once the motion engine arrives.
 */
export const MOTION_FLAG = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.motion="on"`;
