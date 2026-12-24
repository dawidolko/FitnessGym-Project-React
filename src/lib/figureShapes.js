/*
 * Turns a pose into outlines: tapered limbs, trunk, clothes, shoes, the bar
 * with its plates. Every shape has a fixed name, so the drawing can be
 * updated in place while the figure moves.
 */
import { FLOOR } from "./figure";

const n = (value) => value.toFixed(1);

/* Outline of a limb between two points with its own radius at each end. */
export function limb([ax, ay], [bx, by], ra, rb) {
  const angle = Math.atan2(by - ay, bx - ax);
  const length = Math.hypot(bx - ax, by - ay) || 1;
  const turn = Math.acos(Math.max(-1, Math.min(1, (ra - rb) / length)));
  const at = (x, y, r, a) => `${n(x + Math.cos(a) * r)} ${n(y + Math.sin(a) * r)}`;
  return `M${at(ax, ay, ra, angle + turn)}A${ra} ${ra} 0 1 1 ${at(ax, ay, ra, angle - turn)}L${at(bx, by, rb, angle - turn)}A${rb} ${rb} 0 0 1 ${at(bx, by, rb, angle + turn)}Z`;
}

const circle = ([x, y], r) => `M${n(x - r)} ${n(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const part = (a, b, share) => [a[0] + (b[0] - a[0]) * share, a[1] + (b[1] - a[1]) * share];

function shoe([x, y], degrees) {
  const a = (degrees * Math.PI) / 180;
  const p = (dx, dy) => `${n(x + dx * Math.cos(a) - dy * Math.sin(a))} ${n(y + dx * Math.sin(a) + dy * Math.cos(a))}`;
  return `M${p(-13, -8)}L${p(9, -9)}Q${p(18, -2)} ${p(33, 3)}Q${p(39, 7)} ${p(38, 15)}L${p(-14, 15)}Q${p(-18, 2)} ${p(-13, -8)}Z`;
}

/* The trunk: hips, waist, chest and shoulder as one outline, chest on the front side. */
function trunk(hip, shoulder) {
  const dx = shoulder[0] - hip[0];
  const dy = shoulder[1] - hip[1];
  const length = Math.hypot(dx, dy) || 1;
  const u = [dx / length, dy / length];
  const f = [-u[1], u[0]];
  const p = (along, front) => `${n(hip[0] + u[0] * along * length + f[0] * front)} ${n(hip[1] + u[1] * along * length + f[1] * front)}`;
  return `M${p(-0.06, -21)}C${p(0.2, -22)} ${p(0.38, -15)} ${p(0.55, -19)}S${p(0.98, -24)} ${p(1.1, -10)}C${p(1.16, 0)} ${p(1.12, 12)} ${p(1.02, 17)}C${p(0.88, 28)} ${p(0.7, 27)} ${p(0.56, 20)}S${p(0.25, 17)} ${p(-0.06, 19)}Z`;
}

/* Head in profile with a cap of hair and a band. */
function face([x, y], lean) {
  const a = (lean * Math.PI) / 180;
  const p = (dx, dy) => `${n(x + dx * Math.cos(a) - dy * Math.sin(a))} ${n(y + dx * Math.sin(a) + dy * Math.cos(a))}`;
  return {
    head: `M${p(-17, -6)}C${p(-17, -26)} ${p(14, -28)} ${p(16, -8)}L${p(20, 1)}L${p(16, 4)}C${p(17, 14)} ${p(10, 19)} ${p(1, 17)}L${p(-9, 16)}Q${p(-18, 8)} ${p(-17, -6)}Z`,
    hair: `M${p(-18, 3)}C${p(-24, -30)} ${p(12, -34)} ${p(17, -11)}C${p(6, -14)} ${p(-3, -13)} ${p(-6, -5)}Q${p(-9, 6)} ${p(-15, 8)}Z`,
    band: `M${p(-20, -7)}L${p(17, -13)}L${p(17.5, -7)}L${p(-20, -1)}Z`,
  };
}

const PLATE_SIZE = { 25: 45, 20: 45, 15: 40, 10: 34, 5: 25, 2.5: 20, 1.25: 16 };
const angleOf = (a, b) => (Math.atan2(b[0] - a[0], a[1] - b[1]) * 180) / Math.PI;

export const ORDER = ["seat", "rail", "plate", "ring", "armBackUpper", "armBackFore", "legBackThigh", "legBackShin", "shoeBack", "shinSkin", "shoe", "thighSkin", "trunk", "neck", "head", "hair", "band", "shorts", "armUpper", "armFore", "sleeve", "hub", "bell", "handDot"];

export function shapes(p, plate = 0) {
  const lean = angleOf(p.shoulder, p.head) * 0.75;
  const radius = PLATE_SIZE[plate] || 0;
  const elbowBack = p.elbowBack || [p.elbow[0] - 7, p.elbow[1] - 2];
  return {
    seat: p.seat ? "M214 332h176q8 0 8 8v6q0 8-8 8H214q-8 0-8-8v-6q0-8 8-8ZM236 354h12v44h-12ZM356 354h12v44h-12Z" : "",
    rail: p.rail ? `M${p.rail[0] - 7} ${p.rail[1] - 7}h14v14h-14ZM${p.rail[0] - 3} 0h6v${p.rail[1]}h-6Z` : "",
    plate: p.bar && radius ? circle(p.bar, radius) : "",
    ring: p.bar && radius ? circle(p.bar, radius * 0.7) : "",
    armBackUpper: limb([p.shoulder[0] - 3, p.shoulder[1] + 4], elbowBack, 12, 9),
    armBackFore: limb(elbowBack, p.handBack, 9, 7),
    legBackThigh: limb(p.hip, p.kneeBack, 20, 13),
    legBackShin: limb(p.kneeBack, p.ankleBack, 13, 8),
    shoeBack: shoe(p.ankleBack, p.toe),
    shinSkin: limb(p.knee, p.ankle, 14, 8.5),
    shoe: shoe(p.ankle, p.ankle[0] > p.hip[0] + 40 ? 0 : p.toe),
    thighSkin: limb(p.hip, p.knee, 21, 14),
    trunk: trunk(p.hip, p.shoulder),
    neck: limb(p.shoulder, part(p.shoulder, p.head, 0.8), 13, 9),
    ...face(p.head, lean),
    shorts: limb([p.hip[0], p.hip[1] - 2], part(p.hip, p.knee, 0.56), 23, 20),
    armUpper: limb([p.shoulder[0], p.shoulder[1] + 5], p.elbow, 14, 10),
    armFore: limb(p.elbow, p.hand, 10, 7.5),
    sleeve: circle([p.shoulder[0], p.shoulder[1] + 5], 15.5),
    hub: p.bar ? circle(p.bar, 7) : "",
    bell: p.dumbbell ? `M${n(p.dumbbell[0] - 26)} ${n(p.dumbbell[1] - 11)}h14v7h24v-7h14v22h-14v-7h-24v7h-14Z` : "",
    handDot: circle(p.hand, 8.5),
  };
}

export { FLOOR };
