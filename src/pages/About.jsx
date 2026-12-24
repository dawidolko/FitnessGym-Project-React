/* The hall and the trainers. Numbers come from the timetable, so they always fit it. */
import { Link } from "react-router-dom";
import { CLASSES, DAYS, time } from "../data/timetable";
import { PEOPLE } from "../data/trainers";
import { athletes } from "../data/athletes";
import PageHead from "../ui/PageHead";
import Plans from "../ui/Plans";
import hall from "../assets/bgc7.webp";
import platform from "../assets/blog_big4.webp";
import ring from "../assets/hero_blog.webp";
import studio from "../assets/blog4.webp";

const ROOMS = [
  { name: "Main hall", img: hall, width: 1280, height: 855, alt: "Two-storey training hall with machines and racks behind glass", text: "Machines, dumbbells, ropes and rowers on two floors. Open training all day." },
  { name: "Platform", img: platform, width: 728, height: 1092, alt: "Woman starting a deadlift on a dark rubber floor", text: "Racks, bars and plates for the heavy lifts, with a floor that forgives a dropped bar." },
  { name: "Ring", img: ring, width: 1280, height: 853, alt: "Boxer walking to a lit ring", text: "Where the boxing classes are. On other days it is quiet enough for footwork." },
  { name: "Studio", img: studio, width: 640, height: 427, alt: "Woman with a rolled mat under the arm", text: "Mats and warm light for mobility and long stretches." },
];
const inRoom = (name) => CLASSES.filter((item) => item.room === name).length;

export default function About() {
  return (
    <>
      <PageHead title="The hall and its trainers" lead="Four rooms, three trainers and twenty-two classes in the example week of FitnessGym." athlete={athletes.dips} court="key" />
      <section className="wrap rooms" aria-labelledby="rooms-title">
        <h2 id="rooms-title">Four rooms</h2>
        <ul>
          {ROOMS.map((room) => (
            <li key={room.name}>
              <img src={room.img} width={room.width} height={room.height} alt={room.alt} loading="lazy" />
              <div>
                <h3>{room.name}</h3>
                <p>{room.text}</p>
                <p>
                  <strong>{inRoom(room.name)} classes a week</strong>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="people" aria-labelledby="people-title">
        <div className="wrap">
          <h2 id="people-title">Three trainers</h2>
          <ul>
            {PEOPLE.map((person) => {
              const classes = CLASSES.filter((item) => item.trainer === person.name);
              return (
                <li key={person.name}>
                  <img src={person.img} width={person.width} height={person.height} alt={person.alt} loading="lazy" />
                  <div>
                    <h3>{person.name}</h3>
                    <p className="people__role">{person.role}</p>
                    <p>{person.text}</p>
                    <p>
                      First in the week: {classes[0].name}, {DAYS[classes[0].day]} at {time(classes[0].start)}.
                    </p>
                    <Link to={`/timetable/?trainer=${encodeURIComponent(person.name)}`}>
                      All {classes.length} classes with {person.name.split(" ")[0]}
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section className="wrap" aria-labelledby="plans-title">
        <h2 id="plans-title">Memberships</h2>
        <Plans />
      </section>
      <section className="wrap split">
        <h2>What is real here</h2>
        <div className="prose">
          <p>The hall, the names, the prices and the timetable are examples. The photographs show models, not staff. FitnessGym was made by Dawid Olko to show how a gym website can be useful before anybody signs up.</p>
          <p>
            Real are the tools: the <Link to="/workouts/">workout builder with its timer</Link>, the <Link to="/one-rep-max/">one-rep max</Link> and the <Link to="/calories/">calorie calculator</Link>. They run in your browser and keep what you enter on your device.
          </p>
          <p>
            It is a React application whose pages are written to HTML at build time. The code is open on <a href="https://github.com/dawidolko/FitnessGym-Project-React">GitHub</a>.
          </p>
        </div>
      </section>
    </>
  );
}
