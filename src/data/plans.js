/* Example memberships of the demonstration gym. The rows match the timetable; nobody can buy them. */
export const PLANS = [
  { id: "basic", name: "Basic", price: 59 },
  { id: "standard", name: "Standard", price: 99 },
  { id: "premium", name: "Premium", price: 156 },
];
export const ROWS = [
  ["Main hall and platform, open training", [true, true, true]],
  ["Strength and conditioning classes", ["2 a week", "All", "All"]],
  ["Boxing classes in the ring", [false, "All", "All"]],
  ["Mobility classes in the studio", [false, "All", "All"]],
  ["One hour with a trainer", [false, false, "Every month"]],
];
