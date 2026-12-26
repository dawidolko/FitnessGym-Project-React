/* The home page.
   Skip-link target: the first real content after the hero banner. */
import AnimatedPage from "../components/AnimatedPage/AnimatedPage";
import MainBackground from "../components/MainBackground/MainBackground";
import Fitness from "../components/Fitness/Fitness";
import FixedBg from "../components/FixedBg/FixedBg";
import Pricing from "../components/Pricing/Pricing";
import Counter from "../components/Counter/Counter";
import Team from "../components/Team/Team";
import Testimonials from "../components/Testimonials/Testimonials";
import CallBack from "../components/CallBack/CallBack";
import NewProducts from "../components/NewProducts/NewProducts";

const Home = () => {
  return (
    <AnimatedPage>
      <MainBackground />
      <div id="main-start" tabIndex={-1}>
        <Fitness />
      </div>
      <FixedBg
        cName="fixed"
        text="Whatever your mood is"
        title="We have a class made for it"
      />
      <NewProducts />
      <Counter />
      <Team />
      <FixedBg
        cName="fixed__secondary"
        text="Welcome to FitnessGym"
        title="Train with coaches who know you"
      />
      <Pricing />
      <Testimonials />
      <CallBack />
    </AnimatedPage>
  );
};

export default Home;
