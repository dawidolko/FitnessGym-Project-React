/* The example catalogue of the shop. Names and prices are made up, nothing here is for sale. */
import protein1 from "../assets/protein1.webp";
import protein2 from "../assets/protein2.webp";
import protein3 from "../assets/protein3.webp";
import protein4 from "../assets/protein4.webp";
import protein5 from "../assets/protein5.webp";
import protein6 from "../assets/protein6.webp";
import protein7 from "../assets/protein7.webp";
import creatine1 from "../assets/creatine1.webp";
import creatine2 from "../assets/creatine2.webp";
import creatine3 from "../assets/creatine3.webp";
import creatine4 from "../assets/creatine4.webp";
import creatine5 from "../assets/creatine5.webp";
import creatine6 from "../assets/creatine6.webp";
import preworkout1 from "../assets/preworkout1.webp";
import preworkout2 from "../assets/preworkout2.webp";
import preworkout3 from "../assets/preworkout3.webp";
import preworkout4 from "../assets/preworkout4.webp";
import preworkout5 from "../assets/preworkout5.webp";

export const CATEGORIES = ["Protein", "Creatine", "Pre-Workout"];

export const PRODUCTS = [
  { id: 1, img: protein1, name: "Advanced Whey Protein", grams: 750, price: 23.99, category: "Protein" },
  { id: 2, img: protein2, name: "Protein Max", grams: 850, price: 16.49, category: "Protein" },
  { id: 3, img: protein3, name: "Whey Pro Elite", grams: 2100, price: 51.99, category: "Protein" },
  { id: 4, img: protein4, name: "PureIsolate Protein", grams: 550, price: 9.99, category: "Protein" },
  { id: 5, img: protein5, name: "Deluxe Protein Blend", grams: 750, price: 18.49, category: "Protein" },
  { id: 6, img: protein6, name: "NitroFuel Protein", grams: 1900, price: 39.99, category: "Protein" },
  { id: 7, img: protein7, name: "OrganicWhey Protein", grams: 950, price: 29.99, category: "Protein" },
  { id: 8, img: creatine1, name: "Platinum Micronized Creatine", grams: 450, price: 10.99, category: "Creatine" },
  { id: 9, img: creatine2, name: "Ultra Creatine", grams: 350, price: 7.99, category: "Creatine" },
  { id: 10, img: creatine3, name: "Explosive Creatine", grams: 550, price: 15.99, category: "Creatine" },
  { id: 11, img: creatine4, name: "Swedish Pure Creatine", grams: 350, price: 10.49, category: "Creatine" },
  { id: 12, img: creatine5, name: "CellFusion Creatine", grams: 2800, price: 62.99, category: "Creatine" },
  { id: 13, img: creatine6, name: "MuscleBoost Creatine", grams: 450, price: 14.99, category: "Creatine" },
  { id: 14, img: preworkout1, name: "Intensity Pre-Workout", grams: 300, price: 15.99, category: "Pre-Workout" },
  { id: 15, img: preworkout2, name: "C4 Ultimate Pre-Workout", grams: 350, price: 19.99, category: "Pre-Workout" },
  { id: 16, img: preworkout3, name: "Explosive Pre-Workout", grams: 600, price: 16.99, category: "Pre-Workout" },
  { id: 17, img: preworkout4, name: "PumpMax Pre-Workout", grams: 320, price: 18.79, category: "Pre-Workout" },
  { id: 18, img: preworkout5, name: "Extreme Assault Pre-Workout", grams: 420, price: 22.99, category: "Pre-Workout" },
];

export const productOf = (id) => PRODUCTS.find((product) => product.id === Number(id));
export const money = (value) => `$${value.toFixed(2)}`;
