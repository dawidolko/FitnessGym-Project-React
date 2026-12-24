/* Pictures and texts of the blog. Titles and dates are in posts.json, which the build reads as well. */
import { Link } from "react-router-dom";
import list from "./posts.json";
import one from "../assets/blog_big1.webp";
import two from "../assets/fitnessClass.webp";
import three from "../assets/blog_big3.webp";
import four from "../assets/blog4.webp";
import five from "../assets/blog_big5.webp";
import six from "../assets/testimonials.webp";

const PICTURES = {
  1: { img: one, width: 1280, height: 853, alt: "Woman standing in a rack with a loaded barbell on the shoulders" },
  2: { img: two, width: 1280, height: 950, alt: "Woman in red leggings rowing a dumbbell on a bench" },
  3: { img: three, width: 640, height: 800, alt: "Woman holding a barbell at shoulder height, eyes closed" },
  4: { img: four, width: 640, height: 427, alt: "Woman crossing a training hall with a rolled mat under the arm" },
  5: { img: five, width: 736, height: 919, alt: "Trainer correcting the position of a woman with battle ropes" },
  6: { img: six, width: 1280, height: 853, alt: "Hands closing around a barbell on the floor before a deadlift" },
};

const BODY = {
  1: (
    <>
      <p>Most useful sessions take between 45 and 70 minutes. Shorter is possible when you already know what you came for. Much longer usually means long talks, a queue for the rack, or a plan with too many exercises.</p>
      <h2>Where the time goes</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Part</th>
            <th scope="col">Minutes</th>
            <th scope="col">What you do</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Warm-up</th>
            <td>8 to 10</td>
            <td>Five minutes of easy movement, then lighter sets of the first lift</td>
          </tr>
          <tr>
            <th scope="row">Main lifts</th>
            <td>30 to 40</td>
            <td>Two or three exercises, three to five sets each, with full rest</td>
          </tr>
          <tr>
            <th scope="row">Smaller work</th>
            <td>10 to 15</td>
            <td>One or two exercises for arms, core or whatever is weak</td>
          </tr>
        </tbody>
      </table>
      <p>Rest is the biggest part. Three sets of eight squats are about a minute and a half of work and four minutes of standing next to the bar. That is not wasted time: it is why the third set is still a good one.</p>
      <h2>How to finish in 45 minutes</h2>
      <ul>
        <li>Write the plan before you leave home. Deciding between sets costs more than any exercise.</li>
        <li>Pair exercises that do not disturb each other, for example a press and a row, and rest once after both.</li>
        <li>Set a timer for the rest. Two minutes without one easily become four.</li>
        <li>Drop the last exercise, not the warm-up.</li>
      </ul>
      <p>
        The <Link to="/workouts/">workout builder</Link> adds up the time of a plan while you change it, so you can see at once what a fourth set or a longer rest costs.
      </p>
      <h2>When longer is fine</h2>
      <p>Heavy strength plans with three-minute rests can take 80 or 90 minutes with only three exercises. If the last sets are still as good as the first ones, the length is not a problem.</p>
    </>
  ),
  2: (
    <>
      <p>Sets, repetitions and rest are three dials for the same machine. Turn one, and another has to follow. The table is a safe place to start for people who train two to four times a week.</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Goal</th>
            <th scope="col">Sets</th>
            <th scope="col">Reps</th>
            <th scope="col">Share of the maximum</th>
            <th scope="col">Rest</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Strength</th>
            <td>3 to 5</td>
            <td>3 to 6</td>
            <td>80 to 90%</td>
            <td>2 to 4 min</td>
          </tr>
          <tr>
            <th scope="row">Muscle</th>
            <td>3 to 4</td>
            <td>8 to 12</td>
            <td>65 to 75%</td>
            <td>1 to 2 min</td>
          </tr>
          <tr>
            <th scope="row">Endurance</th>
            <td>2 to 3</td>
            <td>15 to 20</td>
            <td>50 to 60%</td>
            <td>30 to 60 s</td>
          </tr>
        </tbody>
      </table>
      <h2>The number that matters most</h2>
      <p>For muscle, the total of hard sets in a week matters more than the exact number of repetitions. About ten sets for each large muscle group in a week is a common target, spread over two or three trainings. A beginner grows with fewer.</p>
      <p>A set is hard when you could do only one to three more repetitions with the same form. If ten more were possible, it was a warm-up.</p>
      <h2>Why the rest is not lazy</h2>
      <p>After a heavy set the muscles need a few minutes to be ready again. Shorter rest makes the next set feel harder, but you lift less, so you give the muscles less to answer to. Rest long for heavy sets and keep the short rests for small exercises.</p>
      <h2>From the table to your bar</h2>
      <p>
        The shares are taken from your one-rep max. You do not have to test it: enter one good set into the <Link to="/one-rep-max/">one-rep max calculator</Link> and choose the line that fits your goal.
      </p>
    </>
  ),
  3: (
    <>
      <p>People often start training for the body and stay because of the head. Part of that is well studied, part of it is advertising. This is a short sorting of the two.</p>
      <h2>Well supported</h2>
      <ul>
        <li>
          <strong>Mood.</strong> Many people feel better for a few hours after a single session, and regular exercise lowers symptoms of depression and anxiety in many studies.
        </li>
        <li>
          <strong>Sleep.</strong> People who move regularly tend to fall asleep faster and sleep a little longer. Very hard training right before bed can do the opposite.
        </li>
        <li>
          <strong>Attention.</strong> Thinking tasks often go slightly better right after moderate movement. The effect is small, but it costs nothing if you take a walk before you need to concentrate.
        </li>
      </ul>
      <h2>Less certain</h2>
      <p>The famous runner's high is often explained with endorphins alone. The picture is less simple, and not everybody feels it. Nobody can promise that a certain exercise makes you smarter, and training is not a replacement for therapy or medicine.</p>
      <h2>How much is enough</h2>
      <p>
        The World Health Organization <a href="https://www.who.int/news-room/fact-sheets/detail/physical-activity">recommends for adults</a> 150 to 300 minutes of moderate movement a week, or half of that when it is vigorous, and strength work on two days. Anything is better than nothing, and the step from nothing to a little brings the most.
      </p>
      <h2>A simple way to notice it yourself</h2>
      <p>
        For three weeks, write one number from 1 to 10 for your mood before and after each training. It takes ten seconds and is more honest than memory. If you like company, start with a mobility or a conditioning class in the <Link to="/timetable/">timetable</Link>.
      </p>
      <p>If you have felt low for more than two weeks, please talk to a doctor. Training can go along with help, it should not delay it.</p>
    </>
  ),
  4: (
    <>
      <p>The first month has one task: come back. Strength follows quickly, because in the beginning your body mostly learns how to do the movement. So the plan is small on purpose.</p>
      <h2>Four movements</h2>
      <ul>
        <li>A squat, first without weight, then with the empty bar</li>
        <li>A press, on the bench or as a push-up with the hands on a box</li>
        <li>A pull, for example the bent-over row</li>
        <li>A hold for the middle of the body, the plank</li>
      </ul>
      <p>Three sets of eight, two minutes of rest, twice a week with at least one day between. That is about 40 minutes with the warm-up.</p>
      <h2>Week by week</h2>
      <ol>
        <li>
          <strong>Learn.</strong> Very light weights. Finish every set with the feeling that you could do five more.
        </li>
        <li>
          <strong>Repeat.</strong> The same weights. Film one set from the side and compare it with the figure in the builder.
        </li>
        <li>
          <strong>Add.</strong> 2.5 kg on the squat and the press, if all sets were clean.
        </li>
        <li>
          <strong>Decide.</strong> Two trainings feel easy? Add a third, or one class a week.
        </li>
      </ol>
      <h2>Soreness</h2>
      <p>Stiff legs one or two days after training are normal, most of all in the first two weeks. Light movement helps. Sharp pain in a joint is something else: stop the exercise and have it looked at.</p>
      <h2>The bad day rule</h2>
      <p>There will be a day when you do not want to go. Go for ten minutes and do the first exercise. You may leave after it. Most people stay, and on the days when they do not, the habit is still alive.</p>
      <p>
        The plan is ready to open: <Link to="/workouts/?template=full-body">Full body for beginners</Link>. Print it, or follow it with the timer.
      </p>
    </>
  ),
  5: (
    <>
      <p>One hour with a trainer can save a beginner months of guessing. It helps to know what happens in it, because the most useful part is not the sweating.</p>
      <h2>What you will be asked</h2>
      <ul>
        <li>Old injuries, illnesses and medicines. Say it even if it seems small.</li>
        <li>What you have done before, and why you stopped.</li>
        <li>How many days a week are realistic. Not in a perfect week, in a normal one.</li>
        <li>What you want in three months. "Ten push-ups" is a better answer than "get fit".</li>
      </ul>
      <h2>What you should ask</h2>
      <ul>
        <li>Which qualification do you have, and who do you usually train?</li>
        <li>What will we measure, and when will we look at it again?</li>
        <li>What do I do on the days without you?</li>
      </ul>
      <h2>What the hour looks like</h2>
      <p>Expect ten minutes of talking, a warm-up, and then three or four simple movements: a squat, a hinge, a push and a pull. The trainer looks at how you move and finds a version of each that suits you today. Nobody needs a maximum on the first day.</p>
      <h2>Signs of a good session</h2>
      <p>You leave with a written plan, you can explain two corrections in your own words, and you feel that you could have done more. A trainer who wants to impress you with exhaustion is training their own reputation.</p>
      <p>
        To prepare, try the movements at home with the <Link to="/workouts/">moving figures in the builder</Link>, or read <Link to="/blog/4/">what the first four weeks look like</Link>.
      </p>
    </>
  ),
  6: (
    <>
      <p>Muscles answer to a task that is a little harder than the last one. Progressive overload means planning that little bit. The hard part is not adding weight, it is knowing when.</p>
      <h2>Double progression</h2>
      <p>Choose a range, for example three sets of 8 to 12. Stay with one weight until all three sets reach 12. Then add the smallest step and start again at 8.</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Training</th>
            <th scope="col">Weight</th>
            <th scope="col">Reps in three sets</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">1</th>
            <td>40 kg</td>
            <td>10, 9, 8</td>
          </tr>
          <tr>
            <th scope="row">3</th>
            <td>40 kg</td>
            <td>12, 11, 10</td>
          </tr>
          <tr>
            <th scope="row">5</th>
            <td>40 kg</td>
            <td>12, 12, 12</td>
          </tr>
          <tr>
            <th scope="row">6</th>
            <td>42.5 kg</td>
            <td>9, 8, 8</td>
          </tr>
        </tbody>
      </table>
      <p>The numbers are an example, not a schedule. If a step takes five trainings more, it takes five trainings more.</p>
      <h2>Small plates</h2>
      <p>The step from 40 to 42.5 kg is 6 per cent. For an overhead press with 25 kg the same step is already 10 per cent. That is why the smallest plates in the hall are worth looking for, and why the press grows slower than the squat.</p>
      <h2>Other ways to make it harder</h2>
      <ul>
        <li>One more set in the week</li>
        <li>A slower way down</li>
        <li>A deeper position with the same weight</li>
      </ul>
      <h2>The week in which you do less</h2>
      <p>After five to eight weeks of adding, take one week with half of the sets and the same weights. Joints and sleep catch up, and the next weeks usually go better.</p>
      <p>
        Every finished training is noted in the <Link to="/workouts/">workout builder</Link>, so you can see the weight you moved last time. For the next target, use the <Link to="/one-rep-max/">one-rep max calculator</Link>.
      </p>
    </>
  ),
};

export const POSTS = list.map((post) => ({ ...post, ...PICTURES[post.id], body: BODY[post.id] }));
export const day = (date) => new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
