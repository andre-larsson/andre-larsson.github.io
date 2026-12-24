// The menu, in display order. To add a site, add one entry to the group it
// belongs in. An entry normally needs only its `slug` (its path on SITE);
// give it a full `href` instead when it lives somewhere else.

const SITE = 'https://a403.space'

const groups = [
  {
    title: 'Play',
    projects: [
      {
        slug: 'menhir',
        title: 'Menhir',
        description: 'A push-puzzle on walled islands at twilight: tip standing stones onto their sockets.',
      },
      {
        slug: 'brinelight',
        title: 'Brinelight',
        description: 'A roguelike deckbuilder about the last lighthouse keeper and the tide.',
      },
      {
        slug: 'per-my-last-request',
        title: 'Per My Last ReQuest',
        description: 'Write orders for a sellsword; a small language model in your browser plays the hero.',
      },
      {
        slug: 'hotwire-bay',
        title: 'Hotwire Bay',
        description: 'An open-world sandbox: every seed grows a new island city with traffic and a day-night cycle.',
      },
      {
        slug: 'hotwire-bay-2',
        title: 'Hotwire Bay 2',
        description: 'The sequel: steal cars, bikes and boats across a county of one city and four towns.',
      },
      {
        slug: 'hairpin-theory',
        title: 'Hairpin Theory',
        description: 'A rally simulator with gravity and air as settings: drive stages on Earth, the Moon, Mars and Titan.',
      },
      {
        slug: 'sodium-quay',
        title: 'Sodium Quay',
        description: 'An on-rails light-gun shooter: walk a frozen container port at night and stop the crew stripping a freighter.',
      },
      {
        slug: 'tarn',
        title: 'Tarn',
        description: 'A PS1-style fishing game: fill your grandfather’s logbook, one fish at a time, at a small lake behind the dunes in Skåne.',
      },
      {
        slug: 'sandflykt',
        title: 'Sandflykt',
        description: 'A side-on night walk on the coast at Yngsjö, in pixel art: rest, let the sand move, and carry a drowned sailor to the churchyard.',
      },
      {
        slug: 'mittpunkten',
        title: 'Mittpunkten',
        description: 'A walk through Eslöv in 1998, by day or in the dark: the prototype of a horror game set in a junction town in Skåne.',
      },
    ],
  },
  {
    title: 'News',
    projects: [
      {
        slug: 'times',
        title: 'The 403 Times',
        description: 'A daily personal newspaper on AI, tech, PC gaming and game deals.',
      },
    ],
  },
  {
    title: 'Demos',
    projects: [
      {
        slug: 'sandpile',
        title: 'Sandpile',
        description: 'Drop sand, change the toppling rules, and watch patterns form.',
      },
      {
        slug: 'mandelbrot',
        title: 'Mandelbrot',
        description: 'Interactive fractal explorer and demo.',
      },
      {
        slug: 'relativity-visualizer',
        title: 'Relativity Visualizer',
        description: 'Interactive Lorentz boost explorer for Minkowski coordinates and invariants.',
      },
      {
        slug: 'ps1-gfx',
        title: 'PS1 Wobble Lab',
        description: 'Interactive PlayStation 1 rendering simulator and comparison.',
      },
    ],
  },
  {
    title: 'Learn',
    projects: [
      {
        slug: 'riemann',
        title: 'Riemann Hypothesis',
        description: 'An interactive explainer of the Riemann hypothesis and how the zeros of the zeta function shape the primes.',
      },
    ],
  },
  {
    title: 'Music',
    projects: [
      {
        slug: 'interval-trainer',
        title: 'Interval Trainer',
        description: 'Ear training for intervals in your browser.',
      },
      {
        slug: 'musicians-toolbox',
        title: 'Music Toolbox',
        description: 'Browser metronome, tap tempo, tuner, and speaker check.',
      },
      {
        slug: 'musicbox',
        title: 'musicbox',
        description: 'Adaptive game music written as text and synthesized in the browser.',
      },
    ],
  },
  {
    title: 'Tools',
    projects: [
      {
        slug: 'font-lab',
        title: 'Font Lab',
        description: 'Experiment with font stacks, uploaded fonts, and type settings.',
      },
      {
        slug: 'gildnote',
        title: 'Gildnote',
        description: 'Notes and to-dos, organised by project.',
      },
      {
        slug: 'hsl-shade-lab',
        title: 'HSL Shade Lab',
        description: 'Generate HSL shade ranges and tune each color manually.',
      },
      {
        slug: 'json-object-arrayifier',
        title: 'JSON Object Arrayifier',
        description: 'Convert whitespace-separated JSON objects into a valid array.',
      },
      {
        slug: 'quiz-system',
        title: 'Quiz System',
        description: 'Modular quiz engine with JSON-based question files.',
      },
      {
        slug: 'tomtemacro',
        title: 'TomteMacro',
        description: 'Cross-platform auto-clicker and mouse/keyboard macro recorder written in Rust.',
      },
    ],
  },
]

// Every project with its address resolved, its group's name, and its position
// in the menu as a whole (numbering runs straight through the groups).
export const projects = groups.flatMap((group) =>
  group.projects.map((project) => ({
    ...project,
    href: project.href ?? `${SITE}/${project.slug}/`,
    group: group.title,
  })),
).map((project, index) => ({ ...project, index }))

export const sections = groups.map((group) => ({
  title: group.title,
  projects: projects.filter((project) => project.group === group.title),
}))
