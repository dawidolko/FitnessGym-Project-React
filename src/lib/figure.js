/*
 * The moving figure that shows how an exercise goes. Each exercise gives the
 * hips, the lean of the back and the hands for a moment of the repetition
 * (0 is the start, 1 is the other end); knees and elbows follow from the
 * lengths of the limbs. Side view, facing right, y grows downwards.
 */
export const FLOOR = 400;
const L = { shin: 82, thigh: 84, torso: 104, upper: 56, fore: 54, neck: 34 };
const RAD = Math.PI / 180;
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/* Joint between two points for two limb lengths; side picks which way it bends. */
export function joint(a, b, first, second, side) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const reach = Math.min(first + second - 0.01, Math.max(Math.abs(first - second) + 0.01, Math.hypot(dx, dy)));
  const along = (first * first - second * second + reach * reach) / (2 * reach);
  const off = Math.sqrt(Math.max(0, first * first - along * along)) * side;
  const ux = dx / (Math.hypot(dx, dy) || 1);
  const uy = dy / (Math.hypot(dx, dy) || 1);
  return [a[0] + ux * along - uy * off, a[1] + uy * along + ux * off];
}

const from = ([x, y], length, degrees) => [x + Math.sin(degrees * RAD) * length, y - Math.cos(degrees * RAD) * length];

/* Standing, squatting and hinging all share one build-up from the feet. */
function upright({ hip, lean, ankle = [300, 384], backAnkle, hand, backHand, bend = 1, head = 0 }) {
  const shoulder = from(hip, L.torso, lean);
  const knee = joint(hip, ankle, L.thigh, L.shin, -1);
  const back = backAnkle || [ankle[0] - 10, ankle[1]];
  const grip = typeof hand === "function" ? hand(shoulder) : hand;
  return {
    hip,
    shoulder,
    head: from(shoulder, L.neck, lean * 0.55 + head),
    knee,
    ankle,
    kneeBack: joint(hip, back, L.thigh, L.shin, -1),
    ankleBack: back,
    hand: grip,
    elbow: joint(shoulder, grip, L.upper, L.fore, bend),
    handBack: backHand || grip,
    toe: 0,
  };
}

const hang = (x) => (shoulder) => [x, shoulder[1] + Math.sqrt(Math.max(1, (L.upper + L.fore - 2) ** 2 - (x - shoulder[0]) ** 2))];

const MOVES = {
  squat: (t) => {
    const pose = upright({ hip: [mix(296, 236, t), mix(222, 318, t)], lean: mix(5, 38, t), hand: (s) => [s[0] - 4, s[1] - 2], bend: -1, head: -8 * t });
    const bar = [pose.shoulder[0] - 14, pose.shoulder[1] - 6];
    return { ...pose, hand: [bar[0] + 16, bar[1] + 8], elbow: [pose.shoulder[0] - 22, pose.shoulder[1] + 46], bar };
  },
  deadlift: (t) => {
    const pose = upright({ hip: [mix(228, 297, t), mix(292, 222, t)], lean: mix(60, 0, t), hand: hang(mix(326, 316, t)), bend: -1, head: -26 * (1 - t) });
    return { ...pose, bar: pose.hand };
  },
  press: (t) => {
    const pose = upright({ hip: [298, 222], lean: mix(-4, 1, t), hand: (s) => [mix(s[0] + 24, s[0] + 2, t), mix(s[1] - 6, s[1] - 108, t)], bend: 1 });
    return { ...pose, bar: pose.hand };
  },
  row: (t) => {
    const pose = upright({ hip: [262, 246], lean: 62, hand: (s) => [mix(s[0] + 2, s[0] - 40, t), mix(s[1] + 108, s[1] + 40, t)], bend: 1, head: -24 });
    return { ...pose, bar: pose.hand };
  },
  curl: (t) => {
    const pose = upright({ hip: [298, 222], lean: mix(0, -3, t), hand: [0, 0] });
    const elbow = [pose.shoulder[0] + 4, pose.shoulder[1] + L.upper];
    const angle = mix(168, 28, t);
    const hand = from(elbow, L.fore, angle);
    return { ...pose, elbow, hand, handBack: hand, bar: hand };
  },
  lunge: (t) => {
    const hip = [mix(286, 282, t), mix(236, 304, t)];
    const pose = upright({ hip, lean: 4, ankle: [350, 384], backAnkle: [206, 376], hand: (s) => [s[0] + 2, s[1] + 109], bend: -1 });
    return { ...pose, toe: 38, dumbbell: pose.hand };
  },
  pushup: (t) => {
    const ankle = [138, 377];
    const hand = [404, 392];
    const shoulder = [mix(388, 396, t), mix(286, 358, t)];
    const length = Math.hypot(shoulder[0] - ankle[0], shoulder[1] - ankle[1]);
    const at = (share) => [mix(ankle[0], shoulder[0], share), mix(ankle[1], shoulder[1], share)];
    const lean = Math.atan2(shoulder[0] - ankle[0], ankle[1] - shoulder[1]) / RAD;
    return { ankle, knee: at(L.shin / length), hip: at((L.shin + L.thigh) / length), shoulder, head: from(shoulder, L.neck, lean - 12), kneeBack: at(L.shin / length), ankleBack: ankle, hand, handBack: hand, elbow: joint(shoulder, hand, L.upper, L.fore, 1).map((v, i) => (i ? Math.min(v, 384) : v)), toe: 62 };
  },
  plank: (t) => {
    const ankle = [150, 377];
    const shoulder = [392, mix(330, 327, t)];
    const at = (share) => [mix(ankle[0], shoulder[0], share), mix(ankle[1], shoulder[1], share)];
    const length = Math.hypot(shoulder[0] - ankle[0], shoulder[1] - ankle[1]);
    return { ankle, knee: at(L.shin / length), hip: at((L.shin + L.thigh) / length), shoulder, head: from(shoulder, L.neck, 74), kneeBack: at(L.shin / length), ankleBack: ankle, elbow: [394, 390], hand: [444, 392], handBack: [444, 392], toe: 62 };
  },
  pullup: (t) => {
    const bar = [312, 62];
    const shoulder = [mix(306, 292, t), mix(172, 96, t)];
    const lean = mix(2, 8, t);
    const hip = [shoulder[0] - Math.sin(lean * RAD) * L.torso, shoulder[1] + Math.cos(lean * RAD) * L.torso];
    const ankle = [hip[0] - 72, hip[1] + mix(104, 98, t)];
    return { hip, shoulder, head: from(shoulder, L.neck, 4), knee: joint(hip, ankle, L.thigh, L.shin, -1), ankle, kneeBack: joint(hip, [ankle[0] - 14, ankle[1] - 6], L.thigh, L.shin, -1), ankleBack: [ankle[0] - 14, ankle[1] - 6], hand: bar, handBack: bar, elbow: joint(shoulder, bar, L.upper, L.fore, 1), toe: 64, rail: bar };
  },
  bench: (t) => {
    const hip = [250, 312];
    const shoulder = [354, 306];
    const ankle = [186, 384];
    const hand = [mix(352, 336, t), mix(198, 280, t)];
    return { hip, shoulder, head: [388, 300], knee: joint(hip, ankle, L.thigh, L.shin, 1), ankle, kneeBack: joint(hip, [176, 384], L.thigh, L.shin, 1), ankleBack: [176, 384], hand, handBack: hand, elbow: joint(shoulder, hand, L.upper, L.fore, -1), toe: 0, bar: hand, seat: true };
  },
};

/* These start at the far end: the bar on the floor, the arms stretched. */
export function pose(id, t) {
  return MOVES[id](Math.min(1, Math.max(0, t)));
}

/*
 * Where a repetition stands after some seconds. The tempo lists the seconds
 * of: way there, pause, way back, pause.
 */
export function repAt(tempo, seconds) {
  if (!tempo) return { t: (1 - Math.cos(seconds * 1.6)) / 2, rep: 0, phase: "Hold", share: 0 };
  const total = tempo.reduce((sum, part) => sum + part, 0);
  const rep = Math.floor(seconds / total + 1e-9);
  let rest = seconds - rep * total;
  const share = rest / total;
  const [there, top, back] = tempo;
  if (rest < there) return { t: ease(rest / there), rep, phase: "there", share };
  rest -= there;
  if (rest < top) return { t: 1, rep, phase: "hold", share };
  rest -= top;
  if (rest < back) return { t: 1 - ease(rest / back), rep, phase: "back", share };
  return { t: 0, rep, phase: "reset", share };
}

/* What the two halves of a repetition are called for the person training. */
export const PHASES = {
  squat: { there: "Down", hold: "Hold", back: "Drive up", reset: "Breathe" },
  deadlift: { there: "Lift", hold: "Stand tall", back: "Lower", reset: "Brace" },
  bench: { there: "Lower", hold: "Touch", back: "Press", reset: "Breathe" },
  press: { there: "Press", hold: "Lock out", back: "Lower", reset: "Breathe" },
  row: { there: "Pull", hold: "Squeeze", back: "Lower", reset: "Reach" },
  curl: { there: "Curl", hold: "Squeeze", back: "Lower slowly", reset: "Breathe" },
  pushup: { there: "Down", hold: "Hold", back: "Push", reset: "Breathe" },
  pullup: { there: "Pull", hold: "Chin over", back: "Lower slowly", reset: "Hang" },
  lunge: { there: "Down", hold: "Hold", back: "Drive up", reset: "Breathe" },
};
