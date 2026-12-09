# MzansiWealth

**Smarter money. Better living.**

MzansiWealth is a free personal-finance planner for South Africans, working in rand. Answer a few questions and it shows where you stand today, turns your gross pay into take-home pay using SARS rules, tests 500 possible market futures for your retirement savings, and builds an action plan from your own numbers. A built-in Financial Literacy Academy teaches the basics with short courses, quizzes and demo certificates.

It is written in plain JavaScript with no frameworks, no libraries and no build step. Your answers stay in your browser, and the planner makes no network requests.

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
