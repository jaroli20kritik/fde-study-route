# FDE study route

A free self-study website for becoming a forward deployed engineer (FDE), from beginner to interview-ready.

**Live site:** https://jaroli20kritik.github.io/fde-study-route/

## What is inside

- 38 full lessons in 8 stages, about 30 printed pages for each stage, each lesson with a Hinglish explanation, a diagram, detailed notes, code and self-tests
- A separate DSA subject: 24 lessons, 23 step-by-step animations and 144 practice problems
- 10 guided projects with a customer brief, milestones and a mid-project surprise
- 30 interview questions, 6 timed cases and 7 templates
- A customer-call game, daily missions, points and ranks

## Run it

There is no build step. Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.

## Edit it

| File | What it holds |
| --- | --- |
| `index.html` | Layout, styles and page logic |
| `stages.js` | Lesson summaries, exercises, quizzes and links |
| `notes-1.js` to `notes-3.js` | Detailed lesson notes |
| `deep-1.js` to `deep-5.js` | Deep dives, solved labs and case studies |
| `revision.js` | Extra revision questions |
| `hinglish.js` | Hinglish explanations and diagrams |
| `dsa-1.js`, `dsa-2.js` | DSA lessons |
| `dsa-viz.js` | DSA animations |
| `projects.js` | Guided projects |
| `play.js` | Customer calls, daily missions and ranks |
| `practice.js` | Interview questions, cases and templates |

Progress is saved only in the visitor's own browser. Do not change lesson or project ids, because saved progress depends on them.
