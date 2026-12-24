/* The shell of the site and its pages. */
import { Route, Routes } from "react-router-dom";
import { useHead } from "./lib/useHead";
import { CartProvider } from "./lib/cart";
import Header from "./ui/Header";
import Footer from "./ui/Footer";
import Home from "./pages/Home";
import Workouts from "./pages/Workouts";
import OneRepMax from "./pages/OneRepMax";
import Calories from "./pages/Calories";
import Timetable from "./pages/Timetable";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Post from "./pages/Post";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Faq from "./pages/Faq";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const skip = (event) => {
  event.preventDefault();
  const main = document.getElementById("main-content");
  main.focus();
  main.scrollIntoView();
};

export default function App() {
  useHead();
  return (
    <CartProvider>
      <a className="skip" href="#main-content" onClick={skip}>
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/workouts" element={<Workouts />} />
          <Route path="/one-rep-max" element={<OneRepMax />} />
          <Route path="/calories" element={<Calories />} />
          <Route path="/timetable" element={<Timetable />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<Post />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </CartProvider>
  );
}
