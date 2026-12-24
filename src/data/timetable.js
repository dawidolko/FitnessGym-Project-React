/* The example week of classes and the filters over it. Times are minutes after midnight. */
export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const KINDS = [
  { id: "strength", name: "Strength" },
  { id: "engine", name: "Conditioning" },
  { id: "combat", name: "Boxing" },
  { id: "mobility", name: "Mobility" },
];
export const PARTS = [
  { id: "morning", name: "Morning", from: 0, to: 720 },
  { id: "afternoon", name: "Afternoon", from: 720, to: 1020 },
  { id: "evening", name: "Evening", from: 1020, to: 1440 },
];
export const TRAINERS = ["John Carter", "Emily Brown", "Mia Green"];

const c = (day, start, minutes, name, kind, trainer, level, room) => ({ id: `${day}-${start}`, day, start, minutes, name, kind, trainer, level, room });
const [JOHN, EMILY, MIA] = TRAINERS;

export const CLASSES = [
  c(0, 420, 50, "Barbell basics", "strength", EMILY, "Beginner", "Platform"),
  c(0, 540, 45, "Morning mobility", "mobility", MIA, "All levels", "Studio"),
  c(0, 1050, 60, "Squat and press", "strength", EMILY, "Intermediate", "Platform"),
  c(0, 1140, 60, "Boxing technique", "combat", JOHN, "Beginner", "Ring"),
  c(1, 390, 40, "Ropes and rower", "engine", JOHN, "All levels", "Main hall"),
  c(1, 720, 45, "Lunch lift", "strength", MIA, "All levels", "Platform"),
  c(1, 1080, 50, "Suspension training", "engine", JOHN, "Intermediate", "Main hall"),
  c(1, 1170, 45, "Stretch and breathe", "mobility", MIA, "All levels", "Studio"),
  c(2, 420, 50, "Barbell basics", "strength", EMILY, "Beginner", "Platform"),
  c(2, 960, 45, "After-school boxing", "combat", JOHN, "13 to 17", "Ring"),
  c(2, 1050, 60, "Deadlift day", "strength", EMILY, "Intermediate", "Platform"),
  c(2, 1140, 45, "Circuit", "engine", MIA, "All levels", "Main hall"),
  c(3, 390, 40, "Ropes and rower", "engine", JOHN, "All levels", "Main hall"),
  c(3, 540, 45, "Hips and back", "mobility", MIA, "All levels", "Studio"),
  c(3, 1080, 60, "Boxing rounds", "combat", JOHN, "Intermediate", "Ring"),
  c(3, 1170, 50, "Upper body", "strength", MIA, "All levels", "Platform"),
  c(4, 420, 50, "Squat and press", "strength", EMILY, "Intermediate", "Platform"),
  c(4, 720, 40, "Lunch circuit", "engine", MIA, "All levels", "Main hall"),
  c(4, 1050, 60, "Technique clinic", "strength", EMILY, "Beginner", "Platform"),
  c(5, 540, 60, "Open barbell", "strength", EMILY, "All levels", "Platform"),
  c(5, 630, 60, "Boxing for everyone", "combat", JOHN, "Beginner", "Ring"),
  c(5, 720, 50, "Long stretch", "mobility", MIA, "All levels", "Studio"),
];

export const time = (minutes) => `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

export function filterClasses(list, { kind = "", part = "", trainer = "", saved = null } = {}) {
  const span = PARTS.find((item) => item.id === part);
  return list.filter(
    (item) =>
      (!kind || item.kind === kind) &&
      (!span || (item.start >= span.from && item.start < span.to)) &&
      (!trainer || item.trainer === trainer) &&
      (!saved || saved.includes(item.id)),
  );
}

/* Pairs of saved classes that run at the same time. */
export function clashes(saved) {
  const mine = CLASSES.filter((item) => saved.includes(item.id));
  const out = [];
  mine.forEach((a, i) => mine.slice(i + 1).forEach((b) => a.day === b.day && a.start < b.start + b.minutes && b.start < a.start + a.minutes && out.push([a, b])));
  return out;
}
