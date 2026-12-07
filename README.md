# VECTOR CRM Glass

**A sales CRM on smoked glass. Preview a revised proposal and watch the quarter forecast cross the plan.**

![VECTOR CRM Glass preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-crm-glass](https://veraetogrex-portfolio.github.io/vector-crm-glass/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-crm-glass/mockup/vector-crm-glass.html)

A sales CRM on smoked glass: a dashboard that opens with the quarter forecast, a Best case forecast page with the deals it counts, and a deal page whose Preview revision button shows the draft proposal — the seats, the line, the formula, the deal amount and the Best case bar move from one seat count, and the added amount is the green step that crosses the plan line; leaving the deal closes the preview. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The dashboard opens on Overview for Maya Reed, account executive of Team West, Thu, Dec 10, Q4 2026. The first card is the Q4 forecast: Best case $249,000 — 99.6% of the $250,000 plan, $1,000 to go. Beside it: won this quarter $186,400, the quota ring, revenue by week (hover a week for its amount), the deals closing in December, recent wins and team activity.
- Click View forecast: Forecast opens on Best case — the same $249,000, a bar against the dashed plan line, the share of plan in a ring and the deals it counts. Commit ($225,000) and Weighted ($233,300) recount the total, the bar and the list; the arrow keys move between the tabs.
- Click Harbor & Pine · 40 seats · $24,000: the deal page opens with its stages, the proposal line (40 seats, 40 × $600 = $24,000), the sent version and a draft for 60 seats, a Best case forecast bar, contacts and activity.
- Click Preview revision (or press Enter on it): the seats count up to 60, and the line, the formula, the deal amount and Best case follow the same count in every frame. The new $12,000 is the only green on the bar: it crosses the plan, Before $249,000 stays on the scale and the total reads $261,000 · 104%. Click again or press Escape to close the preview.
- The preview is not saved. Leaving the deal — Overview, Forecast or the breadcrumb — closes it, and the next visit starts at 40 seats; Overview and Forecast always show $249,000.
- Pipeline, Reports, Contacts, Inbox and Settings are links of the product; this component ships the three screens above.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `index.html`, or copy the three files into your project.

## License

MIT
