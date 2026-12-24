<p align="center">
  <a href="https://fitnessgym.dawidolko.pl/"><img src="docs/readme/banner.webp" alt="FitnessGym home page: an athlete squats a loaded barbell in front of a large repetition count" width="100%"></a>
</p>

# FitnessGym

> 🏋️ **A gym website that is useful before anybody signs up**: a workout builder with a timer, two calculators and a class timetable

**FitnessGym** is a demonstration gym website in React. The hall, its trainers and its prices are examples. The training tools are real: they run in the browser, work without an account and keep everything on the device.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![React Router](https://img.shields.io/badge/React%20Router-6-CA4245?logo=reactrouter&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-1.69-CC6699?logo=sass&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-deployed-222222?logo=githubpages&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

**[Live site](https://fitnessgym.dawidolko.pl/)** · [Screenshots](#️-screenshots) · [Getting started](#-getting-started) · [Changelog](CHANGELOG.md)

---

## 🎯 Key Features

- **A set that really runs**: on the home page an athlete squats while the board counts sets, repetitions and the rest. The visitor loads the bar, and the plates follow the weight in competition colours.
- **Workout builder**: ten exercises shown by one moving figure, sets, repetitions, weights and rests, three ready plans, time and weight totals. Plans are saved on the device, printed on one sheet or sent as a link.
- **Full-screen timer**: the figure sets the pace and counts repetitions, the rest starts by itself with sounds and 15 more seconds on request, and the finished training is noted.
- **One-rep max**: Epley, Brzycki and Lombardi side by side, training weights from 50 to 95 per cent and the plates for each side, in kilograms or pounds.
- **Calories**: the Mifflin-St Jeor equation with every step written out, and a split into protein, fat and carbohydrate.
- **Timetable**: 22 classes with filters by kind, trainer and time in the address, a personal week, a warning when two classes overlap, and a printable view.
- **Blog, example shop and cart**: six texts that link to the tools, and a basket that says openly that nothing is for sale.
- **Light and dark theme**, keyboard use everywhere, reduced motion respected, installable and usable offline.

---

## 🖼️ Screenshots

<p align="center">
  <img src="docs/readme/desktop.webp" alt="Home page on a desktop screen" width="74%">
  <img src="docs/readme/mobile.webp" alt="Home page on a phone" width="22%">
</p>
<p align="center">
  <img src="docs/readme/builder.webp" alt="Workout builder with a plan of four exercises and the exercise library" width="49%">
  <img src="docs/readme/timer.webp" alt="Full-screen timer counting the third squat of eight" width="49%">
</p>

---

## 🎬 Demo

<p align="center">
  <img src="docs/readme/demo.webp" alt="The running set, plates added to the bar, then the timer of a workout" width="80%">
</p>

---

## 🛠️ Technology Stack

| Technology | Version | Role |
| --- | --- | --- |
| **React** | 18 | Pages and controls, no component library |
| **React Router** | 6 | Routing and filters in the address |
| **Sass** | 1.69 | Tokens and one file per area in `src/styles` |
| **SVG** | | The moving figure, the barbell and the court lines are drawn in code |
| **playwright-core** (dev) | 1.56 | Writes every page to HTML after the build, takes the pictures for shared links |

---

## 🧭 Architecture

- `src/lib` holds the rules without any interface: formulas, plans, timer, the joints of the figure. Everything there has unit tests.
- `src/lib/figure.js` solves each pose from the positions of feet, hips and hands; `figureShapes.js` turns it into outlines. `ui/Lifter.jsx` updates the SVG paths directly, so React does not render for every frame.
- The timer keeps one number, the time since the start. A pause, a jump or a sleeping tab only change that number (`src/lib/run.js`).
- Stored values are read through a check that repairs or refuses them, so an old or broken entry never reaches a page.
- `scripts/prerender.mjs` opens the production build in Chrome and writes real HTML for each address, with its title, description, canonical address and structured data from `scripts/routes.mjs`.

---

## 🚀 Getting Started

Node.js 20 or newer, and Chrome for the build.

```bash
git clone https://github.com/dawidolko/FitnessGym-Project-React.git
cd FitnessGym-Project-React
npm install

npm start        # development server at http://localhost:3000
npm test         # unit tests and checks over all pages
npm run build    # production build and HTML for every page
npm run og       # pictures for shared links and icons, from the build
```

`CHROME_PATH` selects another browser for the build. A push to `main` runs the tests, builds and publishes to GitHub Pages.

---

## ♿ Accessibility

Labels, focus order and contrast follow WCAG 2.2 AA in both themes. The moving set can be stopped, stands still when the system asks for less motion, and is repeated as text on the board. An accessibility panel in the corner changes text size, contrast, font and motion and remembers the choice.

---

## 📁 Project Structure

```
FitnessGym-Project-React/
├── public/          # fonts, icons, og pictures, theme, panel, service worker
├── scripts/         # route table, prerender, pictures
├── docs/            # SEO notes and screenshots
└── src/
    ├── lib/         # formulas, plans, timer, figure, storage, tests
    ├── data/        # timetable, trainers, plans, products, articles, questions
    ├── ui/          # header, footer, controls, figure, barbell, player
    ├── pages/       # one file per page
    └── styles/      # tokens and one Sass file per area
```

---

## 📄 License

MIT © [Dawid Olko](https://dawidolko.pl) Fonts and other third-party material keep their own licences, listed in [CREDITS.md](CREDITS.md).

---

## 👨‍💻 Author

**Dawid Olko** · Fullstack / AI Developer

[Portfolio](https://olkodawid.dawidolko.pl) · [CV](https://cv.dawidolko.pl) · [LinkedIn](https://www.linkedin.com/in/dawidolko/) · [GitHub](https://github.com/dawidolko)
