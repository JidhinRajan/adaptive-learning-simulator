# NZ Care Shift Simulator

[Try three decisions](https://jidhinrajan.github.io/adaptive-learning-simulator/) · [Check the mobile layout](https://jidhinrajan.github.io/adaptive-learning-simulator/mobile-check.html)

Watching a lesson is different from deciding what to do first. I wanted learners to practise that decision, record how sure they felt and see which topics needed another look.

Open the simulator and choose **Try the 3-step demo**. Read a fluid chart, respond to a change in a resident’s condition and choose what to include in a handover. The report shows each choice, the reasoning behind the suggested response and any high-confidence mistakes.

## Inside the simulator

| Reading a chart | Reviewing a sample attempt |
| --- | --- |
| [![Fluid intake chart and first decision](shift-chart.jpg)](shift-chart.jpg) | [![Shift report with a missed topic and confidence feedback](shift-feedback.jpg)](shift-feedback.jpg) |

[View the phone layout](shift-phone.jpg)

## How it works

- **Full shift** draws three scenarios from each of ten topics. The question bank holds 90 scenarios. The simulator shuffles the choices while keeping each one tied to its original answer.
- **Study mode** adds care maps. In either mode, some decisions trigger a consequence before the next scenario.
- **Targeted practice** draws up to ten questions from the two lowest-scoring topics with missed answers. A perfect score skips the retry prompt.
- **Progress** stays in the current browser when local storage is available. Starting another shift replaces the unfinished one. The last ten results are kept locally. The report downloads as a text file.

## From video to practice

The first materials were narrated lessons. Early interactive versions introduced ten decisions and then branching scenarios. Later versions expanded to a full shift. In V6, the same bank supports different question sets and targeted revision. The three-decision demo uses a fixed set so a reviewer can see the whole process quickly.

## Run locally

Download and extract the repository, then open `index.html` in a browser with JavaScript enabled. No account, API key or build step is needed. For the viewport check and consistent storage, run `python3 -m http.server 8000` in the project folder and open [localhost](http://localhost:8000/).

| File | Purpose |
| --- | --- |
| `index.html` and `style.css` | Screens, charts, controls and responsive layout |
| `scenarios.js` | Fictional resident profiles, scenarios, maps and reference links |
| `simulator.js` | Selection, answer tracking, feedback, storage and export |
| `test.cjs` | Offline checks using Node’s built-in modules |
| `mobile-check.html` | Adjustable viewport for manual checks over HTTP |

Run `node test.cjs` with Node 20 or newer. The tests check the question bank, 1,000 seeded shifts, all 64 demo answer combinations, scoring, recovery after a consequence, history and retries. They use a small simulated browser environment.

In a live browser check, the demo resumed at a pending consequence after a refresh. A sample run with one deliberate error produced a score of 2/3 and a follow-up drill in the missed topic. The chart screen had no horizontal page overflow at frame widths of 320, 390, 768 and 1024 pixels.

## Scope and limitations

This is an AI-assisted educational prototype. AI tools helped draft scenarios, generate code, refine the interface and write tests. The scenarios are fictional. The software checks verify behaviour only. The content has not been clinically validated and must not guide real care or certify competency. Reference links provide context and do not imply endorsement.

The app has no backend or cross-device sync. Anyone can inspect the answer key in the source. No real resident information is needed. The videos and course materials are excluded from this repository.
