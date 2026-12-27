# planner-2027

An illustrated planner for 2027, set in a window room. Every object on the sill opens a page.

![The opening, the wheel of pages and the vision book](docs/demo.webp)

## What is inside

| Page | What it does |
| --- | --- |
| Today | Three main tasks, a timeline, an energy slider that shrinks the day, habits and a water glass |
| Vision board | A pinboard with thread. Pictures can be dragged, resized and tilted |
| Vision book | One spread per goal, with steps and dates. Pages bend as they turn and can be dragged |
| Letters | A daily journal on paper that folds into an envelope and gets a wax seal |
| Progress | Habits by week, goals and all 365 days |
| Skills | A trail of small levels for each skill |
| People | Friends, polite ways to say no and a jar of family memories |
| Curious | A capsule machine with real falling capsules and 100 topics to look into |

![The room at night](docs/room.jpg)

| | |
| --- | --- |
| ![Wheel of pages](docs/wheel.jpg) | ![Vision board](docs/board.jpg) |
| ![Vision book](docs/book.jpg) | ![Capsule machine](docs/curious.jpg) |

## How it works

Plain HTML, CSS and JavaScript. No framework, no build step.

- **Page curl:** the turning page is cut into ten nested strips, each rotated a little more than the last in CSS 3D, with shading that follows the angle. The same function runs from a click or from a finger (`js/motion.js`).
- **Opening:** a canvas animation where every position is worked out from the elapsed time, so a slow frame never slows the story down.
- **Capsule machine:** a small physics loop with a fixed time step, drawn in between steps so it looks the same on 60 Hz and 120 Hz screens.
- **Updates:** a tiny DOM diff changes only what changed, so stars, bars and boxes glide to their new state.
- **Page changes:** the View Transitions API, with a plain fallback.
- **Reduced motion:** the system setting is respected and turns the animations off.
- **Room and objects:** modelled and rendered in Blender through Python, then saved as layered WebP images for the parallax.

Everything a visitor types stays in their own browser: text in `localStorage`, photos in IndexedDB. The goals that come with it belong to an invented person.

## Run it

```bash
npx serve .
```

To make it yours, edit `js/content.js`.

```bash
npm install
npx playwright install chromium
npm test
```

The test walks through every page at laptop and phone size and checks that data survives a reload.

## Files

```
index.html
css/style.css
js/core.js       dates, helpers, DOM diff, page changes
js/content.js    starting goals, tasks and habits
js/library.js    100 topics, polite replies, areas of life
js/store.js      saving, and everything worked out from saved data
js/views.js      the eight pages
js/motion.js     page curl, wheel, opening, water
js/app.js        clicks, forms and keys
```

## How it was made

A vibe-coded project. I set the direction, references, palette and feedback; Claude wrote the code and the Blender scripts.

The 100 topics come from a post by [@afflatusvision](https://www.instagram.com/afflatusvision/). Fonts: Young Serif, Figtree and Nanum Pen Script, all under the SIL Open Font License.
