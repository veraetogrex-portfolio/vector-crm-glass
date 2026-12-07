// VECTOR CRM Glass — zero dependencies.
// <section class="vg" data-assets="assets/"></section> becomes Team West's sales CRM on Thu, Dec 10, 18:40, Q4 2026.
// Overview: the quarter forecast first, then what the quarter has won, the quota, revenue by week, deals closing in December,
// recent wins and the team.
// Forecast: the same Best case number against the $250,000 plan, the deals it counts; a deal row opens the deal.
// Deal: Harbor & Pine's proposal. "Preview revision" shows the draft (40 → 60 seats) on the page: the line, the formula,
// the deal amount and the Best case bar move together — the new $12,000 is the only green on the bar, and it crosses the plan.
// Nothing is saved: leaving the deal closes the preview. Every total is counted from the lists below.
;(() => {
  'use strict';

  const svg = (d, s = 18, w = 1.8) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    overview: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    pipeline: '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="11" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/>',
    reports: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    forecast: '<path d="M3 17l5-5 4 3 8-8"/><path d="M15 7h5v5"/>',
    contacts: '<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5M16 6.5a3 3 0 0 1 0 5.6M17.5 14.8c1.6.6 2.6 2 3 4.2"/>',
    inbox: '<path d="M4 13l2.5-8h11L20 13v6H4z"/><path d="M4 13h4.5l1.5 2.5h4l1.5-2.5H20"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    pin: '<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
    down: '<path d="m6 9 6 6 6-6"/>', check: '<path d="m5 12 5 5 9-10"/>', right: '<path d="m9 6 6 6-6 6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',   };
  // Overview and Forecast are screens of this component; the other sections of the product are links it does not ship
  const NAV = [['overview', 'Overview'], ['pipeline', 'Pipeline'], ['forecast', 'Forecast'], ['reports', 'Reports'], ['contacts', 'Contacts'], ['inbox', 'Inbox']];
  const SCREENS = ['overview', 'forecast', 'deal'];

  const PLAN = 250000, LOST = 32;   // Q4 plan of Team West; deals lost this quarter (15 won of 47 closed)
  const TEAM = { maya: ['Maya Reed', 'maya.jpg'], sam: ['Sam Ortiz', 'sam.jpg'], elsa: ['Elsa Berg', 'elsa.jpg'], owen: ['Owen Price', 'owen.jpg'] };
  // won per week this quarter, three months in a row; the last week runs Dec 7–10
  const WEEKS = [['Oct', [15800, 19400, 16900, 19200]], ['Nov', [17600, 21300, 18900, 20400]], ['Dec', [22700, 14200]]];
  const WON = WEEKS.flatMap(m => m[1]).reduce((a, b) => a + b, 0), WON_N = 15;   // $186,400 in 15 deals
  const WEEK_DAYS = ['Oct 1–11', 'Oct 12–18', 'Oct 19–25', 'Oct 26–31', 'Nov 1–8', 'Nov 9–15', 'Nov 16–22', 'Nov 23–30', 'Dec 1–6', 'This week · Dec 7–10'];
  const RECENT = [['Linden Health', 'Clinic network', 14600, 'Dec 9', '#A8D8F0', 'sam'], ['Alder Room', 'Workspace rollout', 9800, 'Dec 4', '#9FE3C9', 'maya'], ['Sora Bakeries', '6 stores', 7400, 'Dec 2', '#F2D4A8', 'elsa']];
  const ACTIVITY = [['sam', 'won <b>Linden Health</b> · $14,600', 'yesterday'], ['elsa', 'moved <b>Kestrel Labs</b> to Proposal', '2 h ago'], ['maya', 'met <b>Leo Hart</b> · Harbor &amp; Pine', '11:30']];

  // the open deals the Q4 forecast counts: [id, company, deal, amount, stage, close, owner, tile, category, Weighted probability]
  // Best case at 40 seats: $186,400 won + $25,600 + $13,000 + $24,000 = $249,000 — $1,000 under the plan
  const DEALS = [
    ['cedar', 'Cedarwood Hotels', 'Annual · 3 sites', 25600, 'Negotiation', 'Dec 15', 'sam', '#D9C2A0', 'commit', 1],
    ['harbor', 'Harbor & Pine', 'Office fit-out', 24000, 'Proposal', 'Dec 18', 'maya', '#9FE3C9', 'best', .4],
    ['marlow', 'Marlow Group', 'Sales suite', 13000, 'Negotiation', 'Dec 21', 'owen', '#F0C8D8', 'commit', .9],
  ].map(([id, co, deal, amt, stage, close, owner, tile, cat, p]) => ({ id, co, deal, amt, stage, close, owner, tile, cat, p }));
  const NEXT = [['Quill & Co', 'Jan 5', 14000], ['Lumen Clinics', 'Jan 6', 21000], ['Northgate Legal', 'Jan 12', 19400]];
  const CATS = [['commit', 'Commit'], ['weighted', 'Weighted'], ['best', 'Best case']];
  // Harbor & Pine: VECTOR seats at $600; the proposal sent has 40, the draft revision Leo asked for has 60
  const SEAT = 600, SEATS = 40, DRAFT = 60;
  const LOG = [['Today 16:05', 'Maya drafted revision v2 · 60 seats', true], ['Today 11:30', 'Walk-through · Leo asks for 60 seats'], ['Dec 7', 'Call with Leo Hart · pricing'], ['Dec 2', 'Proposal HP-1202 sent · 40 seats'], ['Nov 26', 'Moved to Proposal']];
  // the deal page's Best case bar reads the last stretch of the quarter: $200k to $280k, so $12,000 is a visible step
  const SCALE = [200000, 280000];

  const money = n => `$${Math.round(n).toLocaleString('en-US')}`;
  const ini = s => s.replace('&', '').split(' ').filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const deal = id => DEALS.find(d => d.id === id);
  const pct = x => (Math.round(x) === 100 && Math.abs(x - 100) > .05 ? x.toFixed(1) : String(Math.round(x)));   // 99.6% never reads as 100%
  const at = v => (v - SCALE[0]) / (SCALE[1] - SCALE[0]) * 100;
  const ADD = (DRAFT - SEATS) * SEAT;   // what the revision adds to the deal and to Best case: $12,000

  const mount = (root) => {
    const A = root.dataset.assets || 'assets/';
    const st = { view: 'overview', prev: false, wk: null, cat: 'best', timers: [], raf: {} };
    const pic = (p, cls = 'vg-av') => (p.includes('.') ? `<img class="${cls}" src="${A}${p}" alt="" draggable="false">` : `<span class="${cls} vg-ini" aria-hidden="true">${p}</span>`);
    const seats = () => (st.prev ? DRAFT : SEATS);
    // the forecast pages count Harbor & Pine as the proposal sent: a preview is not in any number outside the deal page
    const forecast = c => WON + DEALS.reduce((n, d) => n + (c === 'commit' ? (d.cat === 'commit' ? d.amt : 0) : c === 'best' ? d.amt : d.amt * d.p), 0);
    const BEST = forecast('best');

    // ——— the shell ———
    const head = (title, sub, crumb = '') => `<header class="vg-head">
      <div>${crumb}<h1 class="vg-h1">${title}</h1><p class="vg-sub">${sub}</p></div>
      <div class="vg-tools">
        <div class="vg-search">${svg(P.search, 16)}Search deals, people<kbd>⌘K</kbd></div>
        <button class="vg-period" type="button">${svg(P.cal, 15)}Q4 2026${svg(P.down, 14)}</button>
        <button class="vg-ib" type="button" aria-label="Notifications">${svg(P.bell)}<span class="vg-dot"></span></button>
        <div class="vg-me">${pic(TEAM.maya[1])}<div><b>Maya Reed</b><span>Account executive</span></div></div>
      </div></header>`;

    // ——— Overview ———
    const lineChart = () => {
      const pts = WEEKS.flatMap(m => m[1]), W = 640, H = 176, top = 26000, x = i => 12 + i * (W - 24) / (pts.length - 1), y = v => H - 8 - v / top * (H - 22);
      const d = pts.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
      const grid = [0, 10000, 20000].map(v => `<line x1="0" x2="${W}" y1="${y(v)}" y2="${y(v)}"/><text x="${W}" y="${y(v) - 5}">${v ? `$${v / 1000}k` : '$0'}</text>`).join('');
      const last = pts.length - 1;
      return `<svg class="vg-line" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="vg-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CC4FF" stop-opacity=".34"/><stop offset="1" stop-color="#7CC4FF" stop-opacity="0"/></linearGradient></defs>
        <g class="vg-grid">${grid}</g>
        <path class="vg-area" d="${d} L${x(last)} ${H - 8} L${x(0)} ${H - 8} Z"/><path class="vg-stroke" d="${d}"/>
        ${pts.map((v, i) => `<circle class="vg-pt${i === last ? ' is-now' : ''}" cx="${x(i)}" cy="${y(v)}" r="${i === last ? 5 : 3}"/>`).join('')}
        <line class="vg-wk-mark" x1="0" x2="0" y1="0" y2="${H - 8}"/>
      </svg>
      <div class="vg-wk-tip" data-wk-tip>${pts.map((v, i) => `<i data-wk="${i}" data-x="${(x(i) / W * 100).toFixed(2)}" data-y="${(y(v) / H * 100).toFixed(2)}" data-sx="${x(i).toFixed(1)}" data-sy="${y(v).toFixed(1)}" hidden><b>${money(v)}</b><span>${WEEK_DAYS[i]}</span></i>`).join('')}</div>
      <div class="vg-axis">${WEEKS.map(([m, w]) => `<span style="flex:${w.length - (m === 'Dec' ? .5 : 0)}">${m}</span>`).join('')}</div>`;
    };
    const ring = (frac, r, cls) => { const C = 2 * Math.PI * r; return `<circle class="vg-ring-t" cx="50%" cy="50%" r="${r}"/><circle class="${cls}" cx="50%" cy="50%" r="${r}" style="stroke-dasharray:${C};stroke-dashoffset:${C * (1 - Math.min(1, frac))}"/>`; };
    const overview = () => `<section class="vg-view" data-v="overview" aria-label="Overview">
      ${head('Good evening, Maya', 'Thursday, Dec 10 · Team West · Q4 ends in 21 days')}
      <div class="vg-ov">
        <section class="vg-pane vg-q4" style="--k:0" aria-label="Q4 forecast">
          <div class="vg-q4-t"><span class="vg-kl">Q4 forecast · Best case</span><b class="vg-kv is-xl">${money(BEST)}</b><span class="vg-ks">${pct(BEST / PLAN * 100)}% of the ${money(PLAN)} plan · ${money(PLAN - BEST)} to go</span></div>
          <button class="vg-btn is-main vg-q4-go" type="button" data-go="forecast">View forecast${svg(P.right, 16, 2)}</button>
          <div class="vg-q4-bar"><i style="width:${WON / 300000 * 100}%"></i><i class="is-open" style="width:${(BEST - WON) / 300000 * 100}%"></i><em style="left:${PLAN / 300000 * 100}%"></em></div>
        </section>
        <section class="vg-pane vg-kpi" style="--k:1"><span class="vg-kl">Won this quarter</span><b class="vg-kv">${money(WON)}</b><span class="vg-ks"><em class="vg-chip">+6%</em> vs Q3 · ${WON_N} deals</span></section>
        <section class="vg-pane vg-kpi vg-quota" style="--k:2"><svg class="vg-qring" viewBox="0 0 84 84" aria-hidden="true">${ring(WON / PLAN, 34, 'vg-ring-v')}</svg><div><span class="vg-kl">Quota</span><b class="vg-kv">${Math.round(WON / PLAN * 100)}%</b><span class="vg-ks">won of ${money(PLAN)}</span></div></section>
        <section class="vg-pane vg-rev" style="--k:3" aria-label="Revenue by week"><div class="vg-ch"><b>Revenue by week</b><span>won · Q4 2026 · win rate ${Math.round(WON_N / (WON_N + LOST) * 100)}%</span><span class="vg-seg-mini"><i>Week</i><i>Month</i></span></div><div class="vg-plot">${lineChart()}</div></section>
        <section class="vg-pane vg-list vg-closing" style="--k:4" aria-label="Closing in December"><div class="vg-ch"><b>Closing in December</b><span>${DEALS.length} deals</span></div>
          ${DEALS.map(d => `<div class="vg-row"><span class="vg-tile is-s" style="background:${d.tile}">${ini(d.co)}</span><div class="vg-rt"><b>${d.co}</b><span>${d.stage} · ${d.close}</span></div><b class="vg-rv">${money(d.amt)}</b></div>`).join('')}</section>
        <section class="vg-pane vg-list is-half" style="--k:5" aria-label="Recent wins"><div class="vg-ch"><b>Recent wins</b><span>December</span></div>
          ${RECENT.map(([co, what, v, date, tile, who]) => `<div class="vg-row"><span class="vg-tile" style="background:${tile}">${ini(co)}</span><div class="vg-rt"><b>${co}</b><span>${what} · ${date}</span></div>${pic(TEAM[who][1], 'vg-av is-s')}<b class="vg-rv">${money(v)}</b></div>`).join('')}</section>
        <section class="vg-pane vg-list is-half" style="--k:6" aria-label="Team activity"><div class="vg-ch"><b>Team activity</b><span>Team West</span></div>
          ${ACTIVITY.map(([who, what, when]) => `<div class="vg-row">${pic(TEAM[who][1])}<div class="vg-rt"><b>${TEAM[who][0]}</b><span>${what}</span></div><span class="vg-when">${when}</span></div>`).join('')}</section>
      </div></section>`;

    // ——— Forecast ———
    const forecastV = () => `<section class="vg-view" data-v="forecast" aria-label="Forecast">
      ${head('Forecast', 'Q4 2026 · Team West · plan ' + money(PLAN) + ' · closes Dec 31')}
      <div class="vg-fc">
        <section class="vg-pane vg-fmain" style="--k:0" aria-label="Quarter forecast">
          <div class="vg-ftop"><div class="vg-segs is-cats" role="tablist">${CATS.map(([c, n]) => `<button type="button" role="tab" data-cat="${c}" aria-selected="${c === st.cat}">${n}</button>`).join('')}</div><span class="vg-fnote">updated today 18:32</span></div>
          <div class="vg-fnum"><b data-fc-val></b><span data-fc-pct></span></div>
          <div class="vg-fbar"><div class="vg-ftrack"><i class="vg-fwon" style="width:${WON / 300000 * 100}%"></i><i class="vg-fadd" data-fc-add></i></div>
            <em class="vg-fplan" style="left:${PLAN / 300000 * 100}%"><span>Plan ${money(PLAN)}</span></em>
            <div class="vg-fscale">${[0, 100000, 200000, 300000].map(v => `<span style="left:${v / 300000 * 100}%">$${v / 1000}k</span>`).join('')}</div></div>
          <div class="vg-flegend"><span><i class="is-won"></i>Won ${money(WON)}</span><span><i class="is-add"></i><em data-fc-add-l></em></span></div>
        </section>
        <section class="vg-pane vg-fring" style="--k:1" aria-label="Plan"><svg viewBox="0 0 200 200" aria-hidden="true"><circle class="vg-ring-t" cx="100" cy="100" r="80"/><circle class="vg-fr1" cx="100" cy="100" r="80" data-r1/></svg>
          <div class="vg-fring-c"><b data-ring-pct></b><span>of plan</span><em data-ring-gap></em></div></section>
        <section class="vg-pane vg-incl" style="--k:2" aria-label="Included deals"><div class="vg-ch"><b>Included deals</b><span data-incl-n></span></div>
          <div class="vg-irow is-head"><span>Deal</span><span>Stage</span><span>Close</span><span data-incl-h>Amount</span></div>
          <div class="vg-irow is-won"><span><span class="vg-tile is-s" style="background:#5BD69A">${svg(P.check, 13, 2.6)}</span><b>Won this quarter</b></span><span>${WON_N} deals</span><span>—</span><b>${money(WON)}</b></div>
          <div data-incl></div>
          <div class="vg-inext"><span>Closing in Q1 · not in this forecast</span>${NEXT.map(([co, close, v]) => `<span>${co} · ${close} · <b>${money(v)}</b></span>`).join('')}</div></section>
        <section class="vg-pane vg-reps" style="--k:3" aria-label="By rep"><div class="vg-ch"><b>Team West</b><span>won · Q4</span></div>
          ${[['sam', 58200], ['maya', 52600], ['elsa', 44900], ['owen', 30700]].map(([who, v]) => `<div class="vg-row">${pic(TEAM[who][1])}<div class="vg-rt"><b>${TEAM[who][0]}</b><span class="vg-rbar"><i style="width:${v / 60000 * 100}%"></i></span></div><b class="vg-rv">${money(v)}</b></div>`).join('')}
          <div class="vg-rtot"><span>Team West · ${WON_N} deals</span><b>${money(WON)}</b></div></section>
      </div></section>`;

    // ——— Deal: Harbor & Pine ———
    const H = deal('harbor');
    const dealV = () => `<section class="vg-view" data-v="deal" aria-label="Deal Harbor &amp; Pine">
      ${head('Harbor &amp; Pine', `Office fit-out · Proposal HP-1202 · owner Maya Reed`, `<nav class="vg-crumbs" aria-label="Breadcrumb"><button type="button" data-go="forecast">Forecast</button>${svg(P.right, 12, 2)}<span>Q4 · Best case</span></nav>`)}
      <div class="vg-deal">
        <section class="vg-pane vg-dstrip" style="--k:0" aria-label="Deal">
          <span class="vg-tile is-l" style="background:${H.tile}">HP</span>
          <div class="vg-steps">${['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Won'].map((n, i) => `<span class="${i < 2 ? 'is-done' : i === 2 ? 'is-now' : ''}"><i></i>${n}</span>`).join('')}</div>
          <dl class="vg-facts"><div><dt>Deal amount<em class="vg-pv-mini">preview</em></dt><dd data-d-amt>${money(H.amt)}</dd></div><div><dt>Close</dt><dd>${H.close}</dd></div><div><dt>Likely</dt><dd>40%</dd></div><div><dt>Source</dt><dd>Referral</dd></div></dl>
        </section>
        <section class="vg-pane vg-prop" style="--k:1" aria-label="Proposal">
          <div class="vg-ch"><b>Proposal HP-1202</b><span>VECTOR seats · annual</span><em class="vg-pv-tag" data-pv-tag>${svg(P.eye, 13, 2)}Preview · v2</em></div>
          <div class="vg-item is-head"><span>Product</span><span>Qty</span><span>Total</span></div>
          <div class="vg-item is-main"><span><b>VECTOR seats</b><i>Sales · annual · ${money(SEAT)} per seat</i></span><span class="vg-qty"><b data-qty>${SEATS}</b> seats</span><b data-line>${money(SEATS * SEAT)}</b></div>
          <div class="vg-formula" data-formula>${SEATS} × ${money(SEAT)} = ${money(SEATS * SEAT)}</div>
          <div class="vg-vers">
            <div class="vg-ver is-v1"><span>v1 · sent Dec 2 · current</span><b>${SEATS} seats · ${money(SEATS * SEAT)}</b></div>
            <div class="vg-ver is-v2"><span>v2 · draft today · Leo asks for ${DRAFT}</span><b>${DRAFT} seats · ${money(DRAFT * SEAT)}</b></div>
          </div>
          <div class="vg-pfoot"><span>Preview only · nothing is sent to Leo</span><button class="vg-btn is-main" type="button" data-preview aria-pressed="false">${svg(P.eye, 16, 2)}Preview revision</button></div>
        </section>
        <section class="vg-pane vg-bc" style="--k:2" aria-label="Best case forecast">
          <div class="vg-ch"><b>Best case forecast</b><span>Q4 · Team West</span><em class="vg-chip is-over" data-bc-over>Over plan</em></div>
          <div class="vg-bcnum"><b data-bc-val>${money(BEST)}</b><span data-bc-pct>${pct(BEST / PLAN * 100)}% of plan</span></div>
          <div class="vg-bcbar">
            <span class="vg-bc-add" style="left:${(at(BEST) + at(BEST + ADD)) / 2}%">+${money(ADD)} Harbor &amp; Pine</span>
            <div class="vg-bctrack"><i class="vg-bcfill" style="width:${at(BEST)}%"></i><i class="vg-bcnew" data-bc-new style="left:${at(BEST)}%"></i></div>
            <em class="vg-bcplan" style="left:${at(PLAN)}%"><span>Plan ${money(PLAN)}</span></em>
            <span class="vg-bc-before" data-bc-before style="right:${100 - at(BEST)}%">Best case ${money(BEST)}</span>
            <span class="vg-bc-after">Preview ${money(BEST + ADD)}</span>
            <span class="vg-bc-end">$${SCALE[0] / 1000}k</span><span class="vg-bc-end is-r">$${SCALE[1] / 1000}k</span>
          </div>
          <div class="vg-bcrows">
            <div><span><i class="is-won"></i>Won this quarter</span><b>${money(WON)}</b></div>
            <div><span><i class="is-open"></i>Cedarwood Hotels, Marlow Group</span><b>${money(BEST - WON - H.amt)}</b></div>
            <div class="is-h"><span><i class="is-h"></i>Harbor &amp; Pine</span><b data-bc-h>${money(H.amt)}</b></div>
          </div>
        </section>
        <section class="vg-pane vg-contact" style="--k:3" aria-label="Contacts">
          <div class="vg-ch"><b>Contacts</b><span>2 people</span></div>
          <div class="vg-who">${pic('hugo.jpg', 'vg-av is-l')}<div><b>Leo Hart</b><span>Facilities lead · decision maker</span><span class="vg-mini">${svg(P.mail, 13)}leo@harborpine.co</span><span class="vg-mini">${svg(P.phone, 13)}+1 415 555 0182</span></div></div>
          <div class="vg-row"><span class="vg-av vg-ini">AC</span><div class="vg-rt"><b>Ava Chen</b><span>Finance · signs the order</span></div></div>
          <div class="vg-row"><span class="vg-tile is-s is-ghost">${svg(P.pin, 13)}</span><div class="vg-rt"><b>12 Pier Street, 3rd floor</b><span>New office · moving in January</span></div></div>
        </section>
        <section class="vg-pane vg-log" style="--k:4" aria-label="Activity"><div class="vg-ch"><b>Activity</b><span>newest first</span></div>
          ${LOG.map(([t, x, now]) => `<div class="vg-ev${now ? ' is-now' : ''}"><i></i><span>${t}</span><b>${x}</b></div>`).join('')}</section>
      </div></section>`;

    root.innerHTML = `<img class="vg-bg" src="${A}loft-bg.jpg" alt=""><div class="vg-tint"></div>
      <div class="vg-shell">
        <nav class="vg-side" aria-label="Main">
          <div class="vg-logo"><svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M4 6l9 15 9-15" fill="none" stroke="#EEF2F8" stroke-width="2.2" stroke-linejoin="round"/><circle cx="13" cy="9" r="2.6" fill="#7CC4FF"/></svg><b>VECTOR</b><span>CRM</span></div>
          ${NAV.map(([id, n]) => (SCREENS.includes(id) ? `<button class="vg-nav" type="button" data-go="${id}">${svg(P[id])}${n}</button>` : `<a class="vg-nav" href="#${id}" aria-disabled="true">${svg(P[id])}${n}${id === 'inbox' ? '<span class="vg-badge">4</span>' : ''}</a>`)).join('')}
          <div class="vg-sidecard"><div class="vg-stack">${Object.values(TEAM).map(([n, p]) => `<img src="${A}${p}" alt="">`).join('')}</div><div><b>Team West</b><span>4 people · Sales</span></div></div>
          <a class="vg-nav" href="#settings" aria-disabled="true">${svg(P.settings)}Settings</a>
        </nav>
        <main class="vg-main">${overview()}${forecastV()}${dealV()}</main>
      </div>`;

    const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
    const later = (fn, ms) => { st.timers.push(setTimeout(fn, ms)); };
    const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('is-instant');
    // a number counts to its new value from wherever it shows now, so a second click mid-count turns it back smoothly
    const count = (el, to, fmt, ms = 650) => {
      const key = el.dataset.k || (el.dataset.k = Math.random().toString(36).slice(2));
      cancelAnimationFrame(st.raf[key]);
      const from = el._v ?? to;
      if (!ms || reduce() || from === to) { el._v = to; el.textContent = fmt(to); return; }
      const t0 = performance.now();
      const step = now => { const t = Math.min(1, (now - t0) / ms); el._v = from + (to - from) * (1 - Math.pow(1 - t, 3)); el.textContent = fmt(t < 1 ? el._v : to); if (t < 1) st.raf[key] = requestAnimationFrame(step); else el._v = to; };
      st.raf[key] = requestAnimationFrame(step);
    };

    // ——— Forecast: the chosen category ———
    const paintForecast = (anim = true) => {
      const c = st.cat, v = forecast(c), f = v / PLAN, C = 2 * Math.PI * 80;
      $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.cat === c)));
      count($('[data-fc-val]'), v, money, anim ? 700 : 0);
      count($('[data-fc-pct]'), f * 100, x => `${pct(x)}% of plan`, anim ? 700 : 0);
      count($('[data-ring-pct]'), f * 100, x => `${pct(x)}%`, anim ? 700 : 0);
      $('[data-ring-gap]').textContent = v < PLAN ? `${money(PLAN - v)} to plan` : `${money(v - PLAN)} over plan`;
      $('[data-fc-add]').style.width = `${(v - WON) / 300000 * 100}%`;
      $('[data-fc-add-l]').textContent = `${CATS.find(x => x[0] === c)[1]} deals ${money(v - WON)}`;
      $('[data-r1]').style.strokeDasharray = C; $('[data-r1]').style.strokeDashoffset = C * (1 - Math.min(1, f));
      const rows = DEALS.filter(d => c !== 'commit' || d.cat === 'commit');
      $('[data-incl-n]').textContent = `${WON_N + rows.length} deals · ${money(v)}`;
      $('[data-incl-h]').textContent = c === 'weighted' ? 'Weighted' : 'Amount';
      $('[data-incl]').innerHTML = rows.map(d => {
        const sub = d.id === 'harbor' ? `${SEATS} seats · ${d.deal}` : d.deal, val = c === 'weighted' ? `${money(d.amt * d.p)}<small> · ${Math.round(d.p * 100)}% of ${money(d.amt)}</small>` : money(d.amt);
        const cells = `<span><span class="vg-tile is-s" style="background:${d.tile}">${ini(d.co)}</span><span class="vg-rt"><b>${d.co}</b><span>${sub}</span></span></span><span>${d.stage}</span><span>${d.close}</span><b>${val}${d.id === 'harbor' ? svg(P.right, 16, 2) : ''}</b>`;
        return d.id === 'harbor' ? `<button type="button" class="vg-irow is-link" data-open-deal>${cells}</button>` : `<div class="vg-irow">${cells}</div>`;
      }).join('') + (c === 'commit' ? `<div class="vg-irow is-out"><span><span class="vg-tile is-s is-ghost">+1</span><b>Not committed</b></span><span>Best case</span><span>Dec</span><b>${money(H.amt)}</b></div>` : '');
    };

    // ——— Deal: the revision preview — every number on the page is drawn from one seat count, so no frame shows two states ———
    // the count steps whole seats 40 → 60; the line, the formula, the deal, Best case and the green step follow the same seat
    const draw = q => {
      const amt = q * SEAT, v = BEST + (q - SEATS) * SEAT;
      $('[data-qty]').textContent = q;
      $('[data-line]').textContent = money(amt); $('[data-d-amt]').textContent = money(amt); $('[data-bc-h]').textContent = money(amt);
      $('[data-formula]').textContent = `${q} × ${money(SEAT)} = ${money(amt)}`;
      $('[data-bc-val]').textContent = money(v); $('[data-bc-pct]').textContent = `${pct(v / PLAN * 100)}% of plan`;
      $('[data-bc-new]').style.width = `${at(v) - at(BEST)}%`;
      st.q = q;
    };
    const preview = (on = !st.prev, anim = true) => {
      st.prev = !!on;
      const n = seats(), from = st.q ?? SEATS, ms = 650;
      root.classList.toggle('is-preview', st.prev);
      $('[data-preview]').setAttribute('aria-pressed', String(st.prev));
      $('[data-bc-before]').textContent = `${st.prev ? 'Before' : 'Best case'} ${money(BEST)}`;
      cancelAnimationFrame(st.raf.seats);
      if (!anim || reduce() || from === n) { draw(n); return; }
      const t0 = performance.now();   // a second click mid-count turns back from the seat on show
      const step = now => { const t = Math.min(1, (now - t0) / ms); draw(Math.round(from + (n - from) * (1 - Math.pow(1 - t, 3)))); if (t < 1) st.raf.seats = requestAnimationFrame(step); };
      st.raf.seats = requestAnimationFrame(step);
    };

    // ——— views: the page melts into blur, the room shows through the empty glass, the next page sets in ———
    const go = (v, anim = true) => {
      const prev = $('.vg-view.is-on'), next = $(`.vg-view[data-v="${v}"]`);
      if (!next) return;
      if (v !== 'overview') week(null);
      st.view = v; root.dataset.view = v;
      const nav = v === 'deal' ? 'forecast' : v;   // the deal was opened from the forecast
      $$('[data-go]').forEach(b => b.classList.contains('vg-nav') && b.setAttribute('aria-current', b.dataset.go === nav ? 'page' : 'false'));
      if (prev === next) return;
      $$('.vg-view').forEach(e => e.classList.toggle('is-on', e === next));
      // leaving the deal closes its preview; it happens once the page has melted, so the numbers never jump on screen
      if (prev && prev.dataset.v === 'deal' && st.prev) { if (anim && !reduce()) later(() => { if (st.view !== 'deal') preview(false, false); }, 260); else preview(false, false); }
      if (anim && prev && !reduce()) {
        prev.classList.add('is-out'); prev.inert = true; later(() => { prev.classList.remove('is-out'); prev.inert = false; }, 260);
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), 1100);   // after the last card has set in; before a reel's tail
      }
    };
    // the week under the pointer on the Overview chart: a dashed marker on its point and what it won
    const week = (i) => {
      st.wk = i; root.classList.toggle('is-wk', i != null);
      if (i == null) return;
      const box = $('[data-wk-tip]'), row = box.querySelector(`[data-wk="${i}"]`), mark = $('.vg-wk-mark');
      box.querySelectorAll('[data-wk]').forEach(e => { e.hidden = e !== row; });
      box.style.left = row.dataset.x + '%'; box.style.top = row.dataset.y + '%';
      box.classList.toggle('is-right', i < 3);   // the first weeks open their tooltip to the right
      mark.setAttribute('x1', row.dataset.sx); mark.setAttribute('x2', row.dataset.sx); mark.setAttribute('y1', +row.dataset.sy + 6);
    };
    const cat = (c) => { if (!CATS.some(x => x[0] === c)) return; st.cat = c; paintForecast(true); };

    root.addEventListener('click', e => {
      const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go);
      if (e.target.closest('[data-open-deal]')) go('deal');
      if (e.target.closest('[data-preview]')) preview();
      const c = e.target.closest('[data-cat]'); if (c) cat(c.dataset.cat);
      if (e.target.closest('a[aria-disabled="true"]')) e.preventDefault();
    });
    root.addEventListener('keydown', e => {
      if (e.key === 'Escape' && st.view === 'deal' && st.prev) preview(false);
      if (e.target.matches('[data-cat]') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        const i = CATS.findIndex(x => x[0] === st.cat) + (e.key === 'ArrowRight' ? 1 : -1), n = CATS[(i + CATS.length) % CATS.length][0];
        cat(n); $(`[data-cat="${n}"]`).focus();
      }
    });
    // hover: a week on the Overview chart; the demo cursor sends the same pointermove
    root.addEventListener('pointermove', e => {
      const plot = e.target.closest && e.target.closest('.vg-plot');
      if (plot) {
        const r = plot.getBoundingClientRect(), n = WEEKS.flatMap(m => m[1]).length;
        const i = Math.max(0, Math.min(n - 1, Math.round(((e.clientX - r.left) / r.width * 640 - 12) / ((640 - 24) / (n - 1)))));
        if (st.wk !== i) week(i);
      } else if (st.wk != null) week(null);
    });

    const reset = () => {
      st.timers.forEach(clearTimeout); st.timers = []; Object.values(st.raf).forEach(cancelAnimationFrame);
      const was = root.classList.contains('is-instant'); root.classList.add('is-instant');
      st.cat = 'best'; paintForecast(false); preview(false, false); week(null);
      $$('.vg-view').forEach(e => { e.classList.remove('is-on', 'is-out', 'is-enter'); e.inert = false; });
      go('overview', false);
      if (!was) requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('is-instant')));
    };
    reset();
    return { go, preview, week, cat, reset, get state() { return { ...st, timers: undefined, raf: undefined }; } };
  };

  document.querySelectorAll('.vg').forEach(el => { el.vg = mount(el); });
})();
