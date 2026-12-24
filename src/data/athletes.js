/* The cut-out photographs that stand on the page heads. */
import trx from "../assets/cut/trx.webp";
import deadlift from "../assets/cut/deadlift.webp";
import cable from "../assets/cut/cable.webp";
import dips from "../assets/cut/dips.webp";
import curl from "../assets/cut/curl.webp";
import bench from "../assets/cut/bench.webp";
import squat from "../assets/cut/squat.webp";

export const athletes = {
  trx: { src: trx, width: 479, height: 639, alt: "Man leaning into a suspension trainer push-up" },
  deadlift: { src: deadlift, width: 520, height: 746, alt: "Woman at the start of a deadlift behind a large black plate" },
  cable: { src: cable, width: 467, height: 766, alt: "Smiling man pressing cable handles in front of the chest" },
  dips: { src: dips, width: 523, height: 710, alt: "Man in a bandana seen from behind while doing dips" },
  curl: { src: curl, width: 302, height: 1001, alt: "Man in a black vest curling a barbell" },
  bench: { src: bench, width: 619, height: 924, alt: "Woman in red leggings rowing a dumbbell on a bench" },
  squat: { src: squat, width: 560, height: 1040, alt: "Woman holding a barbell on the shoulders, ready to squat" },
};
