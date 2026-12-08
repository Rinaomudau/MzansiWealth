# MzansiWealth

**Smarter money. Better living.**

MzansiWealth is a free personal-finance planner for South Africans, working in rand. Answer a few questions and it shows where you stand today, turns your gross pay into take-home pay using SARS rules, tests 500 possible market futures for your retirement savings, and builds an action plan from your own numbers. A built-in Financial Literacy Academy teaches the basics with short courses, quizzes and demo certificates.

It is written in plain JavaScript with no frameworks, no libraries and no build step. Your answers stay in your browser, and the planner makes no network requests.

## Screenshots

| | |
|---|---|
| ![Overview](docs/screenshots/00-overview/01-overview-dashboard.png) | ![Ask Stacy](docs/screenshots/01-ask-stacy/01-coach-read-and-biggest-moves.png) |
| **Overview and wealth score** | **Ask Stacy, the on-device money guide** |
| ![Tell us about you](docs/screenshots/02-tell-us-about-you/01-profile-basics.png) | ![Take-home pay](docs/screenshots/03-take-home-pay/01-take-home-summary-and-adjustments.png) |
| **Tell us about you** | **Take-home pay using SARS rules** |
| ![Savings and expenses](docs/screenshots/04-savings-and-expenses/01-budget-split.png) | ![How you compare](docs/screenshots/05-how-you-compare/01-peer-comparison-bars.png) |
| **Savings and expenses** | **How you compare with peers** |
| ![What if](docs/screenshots/06-what-if/02-range-of-futures-chart.png) | ![Two-pot withdrawals](docs/screenshots/07-two-pot-withdrawals/01-pots-and-withdrawal-input.png) |
| **What if: range of possible futures** | **Two-pot withdrawals** |
| ![Pick your goals](docs/screenshots/08-pick-your-goals/01-goals-selection.png) | ![Stokvel planner](docs/screenshots/09-stokvel-planner/01-stokvel-setup-and-payout.png) |
| **Pick your goals** | **Stokvel planner** |
| ![Money words](docs/screenshots/10-money-words/01-glossary-terms.png) | ![Action plan](docs/screenshots/11-action-plan/01-checklist-and-tax-benefits.png) |
| **Money words** | **Action plan and tax benefits** |
| ![Backup and print](docs/screenshots/12-backup-and-print/01-backup-restore-and-pdf.png) | ![Languages](docs/screenshots/13-multilingual/02-tshivenda-overview.png) |
| **Backup, restore and print** | **11 South African languages** |
| ![Financial Literacy Academy](docs/screenshots/14-financial-literacy-academy/01-academy-hero-and-paths.png) | ![Academy courses](docs/screenshots/14-financial-literacy-academy/02-courses-beginner.png) |
| **Financial Literacy Academy** | **Academy course catalogue** |

> All 30 walkthrough screenshots are organized by section under `docs/screenshots/` (`00-overview/` through `14-financial-literacy-academy/`).

## What it does

| Screen | What you get |
|---|---|
| Overview | A wealth score out of 100, plain-language insights and your key numbers |
| Ask Stacy | An on-device assistant: coach summary, health flags, ranked best moves, and a chat that answers questions and tests "what if" sentences |
| Tell us about you | Age, retirement age, situation, housing, income, savings, employer contribution and debt |
| Take-home pay | Gross pay to take-home pay: PAYE, UIF, rebate, medical scheme credit and retirement deduction, step by step |
| Savings and expenses | Needs and wants sliders, with optional expense categories |
| How you compare | Your split against illustrative peer households, category by category |
| What if | 500 simulated markets, a fan chart of outcomes, and a ranked list of what moves the needle most |
| Two-pot withdrawals | Vested, savings and retirement pots, with the tax, fee and long-term cost of a savings pot withdrawal |
| Pick your goals | Emergency fund, debt-free, home deposit, education, car and big trip, with the monthly cost of each |
| Stokvel planner | Group payout estimates, who has paid, and a safety checklist |
| Money words | Plain-language explanations of common money terms |
| Action plan | A checklist built from your numbers, things to avoid, SA tax benefits, and a copyable plain-text summary |
| Backup and print | Download and restore a backup file, or print a one-page summary or save it as a PDF |

### Financial Literacy Academy

- 16 self-paced courses on three learning paths: **Beginner** (Money Foundations, 6 courses), **Intermediate** (Wealth Builder, 5) and **Expert** (Wealth Strategist, 5)
- Intermediate unlocks when every Beginner course is passed, and Expert when every Intermediate course is passed
- Searchable catalogue with level and progress filters
- Each course has units, a knowledge check (70% to pass, 3 attempts, answer memo) and a summary
- XP, ranks, achievement badges and a demo certificate for each level (personal learning only, not an accredited qualification)
- The Academy is in English

### Languages

The planner is available in English, Afrikaans, isiZulu, isiXhosa, Sepedi, Setswana, Sesotho, Tshivenda, Xitsonga, siSwati and isiNdebele. Pick one from the language menu in the sidebar. Sentences without a translation fall back to English.

## Getting started

1. Download or clone this repository.
2. Double-click `index.html`.

That is all. It works offline from the file system. If you prefer a local server, run this in the project folder and open `http://localhost:8000`:

```bash
python -m http.server 8000
```

### Run the tests

Needs Node 14 or later. There is nothing to install.

```bash
node test/run.js
```

or `npm test`. The 21 tests cover rand formatting, the tax calculation, the simulation, two-pot rules, goals, backups and the Stacy parser.

## Project layout

```
index.html               page structure
css/styles.css           styles (system fonts only)
docs/screenshots/        organized walkthrough screenshots by feature
js/helpers.js            DOM shortcuts and rand formatting
js/i18n.js               language support
js/lang/*.js             one translation file per language
js/data.js               constants, South African rules, defaults   <- edit the numbers here
js/model.js              state, simulation, goals, action plan, backups (no DOM access)
js/ai.js                 Stacy: parser, coach and question answering (no DOM access)
js/view.js               all drawing
js/controller.js         events, routing and refreshing
js/features.js           stokvel planner and money words
js/academy-courses.js    Intermediate and Expert courses
js/academy.js            Beginner courses and the Academy engine
test/run.js              Node tests for the maths
```

The scripts are classic `<script>` tags that share one global scope and load in the order shown in `index.html`. This is deliberate: ES modules do not load from `file://`, and this way the app opens with a double-click.

## How it works

**Projection.** All results are in today's rand. Each of 500 simulated paths grows your savings by a random yearly return based on your investment style and inflation. It adds your savings and your employer's contribution until you retire, then draws down your retirement spending until your plan age. "Chance savings last" is the share of paths that still have money at the end. The random draws are seeded, so the chart stays steady while you move sliders.

**Ask Stacy.** Stacy is not a cloud AI and needs no API key. It combines a sentence parser that turns text like "What if I retire at 60?" into changes, a topic matcher that answers questions using your own numbers, and a coach that runs six candidate changes through the same simulation and ranks them by how much they raise your chance of not running out of money. Typed text is only ever inserted as plain text.

## South African assumptions

Set in `js/data.js`, for the 2026/27 tax year (1 March 2026 to 28 February 2027). Check them against current rules before relying on them.

- Tax-free savings account: R46 000 a year, R500 000 lifetime, 40% penalty on excess
- Retirement fund deduction: up to 27.5% of income, capped at R430 000 a year
- State older persons grant: R2 400 a month, means-tested
- Inflation: 5% a year by default
- Nominal investment returns: no risk 7%, moderate 9%, high risk 11% a year, with different volatility. These are planning assumptions, not forecasts
- Peer averages are illustrative, not official statistics

Tax tables, rebates and limits change each year. Update `js/data.js` when SARS publishes new figures.

## Customising

- **Numbers and rules:** edit `js/data.js` and the whole app follows.
- **Translations:** edit the text on the right of the colon in `js/lang/<code>.js`. Keep any `{0}` placeholders and numbers exactly as they are.
- **Courses:** add courses to `js/academy-courses.js` using the same shape as the existing ones. The catalogue picks them up automatically.
- **Videos:** add `{ youtube: 'VIDEO_ID', transcript: '...' }` as a third item on any lesson. It embeds through youtube-nocookie.com with a Watch on YouTube fallback and an optional transcript. Videos need internet, but the written unit works offline.

## Your data

Your answers, Academy progress, stokvel plan and language choice are saved in your browser's `localStorage` and never leave your device. Clearing your browser data removes them, so use **Backup and print** to keep a backup file. **Reset and start over** in the sidebar clears your answers.

## Important

MzansiWealth gives educational estimates only. It is not financial advice, and real results will differ. Speak to an authorised financial services provider before making major decisions.

## Licence

MIT, as declared in `package.json`.
