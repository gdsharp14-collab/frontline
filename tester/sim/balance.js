// Balance simulations for the battle tester. Run with:  node tester/sim/balance.js [test] [games]
// Tests: fair (mirror matches), grid (unit vs unit), mixed (random armies), games (full computer-vs-computer games), all.
// It loads the engine and computer player straight out of tester/index.html, so it always tests the real rules.
const fs = require('fs'), path = require('path'), vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const code = html.split('<script>')[1].split('// ================= Warsea Conquest battle tester: screens')[0];
const ctx = {console, Math}; vm.createContext(ctx);
vm.runInContext(code + '\n;this.E={step,pickTarget,cardStats,upgradeCost,buyUpgrade,fieldWorthOf,fieldWorthSeen,minPlace,minLeft,minMet,canPlace,cardAt,stake,UNITS,UNIT_ORDER,DEFAULTS,FIELD,newBattle,runToEnd,newGame,aiDeploy,startRound,applyResult,armiesLeft,place,rng,zoneRows,price,aiRetreats,retreat,UPGRADES};', ctx);
const E = ctx.E, S0 = {...E.DEFAULTS}, T = E.UNIT_ORDER;
// try changes without editing the game: UNITS='{"mg":{"hp":120}}' PRICES='{"hvy":60}' node tester/sim/balance.js grid
if (process.env.UNITS) { const o = JSON.parse(process.env.UNITS); for (const k in o) Object.assign(E.UNITS[k], o[k]); }
if (process.env.PRICES) { const o = JSON.parse(process.env.PRICES); for (const k in o) { S0['price_' + k] = o[k]; E.DEFAULTS['price_' + k] = o[k]; } }
if (process.env.SET) Object.assign(S0, JSON.parse(process.env.SET));
const test = process.argv[2] || 'all', N = +process.argv[3] || 0;
const R = E.rng(+process.env.SEED || 12345);
const pct = v => (100 * v).toFixed(0).padStart(3) + '%';

// place a list of unit types for one side at random spots in its zone; mirror=true copies a layout to the other side
function randomLayout(types, rows) {
  const spots = [];
  for (let c = 0; c < E.FIELD.W; c++) for (let r = 0; r < 5; r++) spots.push([c, r]);
  for (let i = spots.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [spots[i], spots[j]] = [spots[j], spots[i]]; }
  // r = rows from the front; keep units roughly where they'd sensibly go
  const pref = {rif: 1, car: 1, med: 1, hvy: 1, mg: 2, at: 2, mort: 4};
  spots.sort((a, b) => 0);
  return types.map(t => {
    let k = spots.findIndex(([c, r]) => Math.abs(r - pref[t]) <= 1);
    if (k < 0) k = 0;
    return [t, ...spots.splice(k, 1)[0]];
  });
}
function toCards(layout, side, id0) {
  return layout.map(([t, c, r], i) => ({id: id0 + i, side, t, c, r: side === 0 ? 9 + r : 4 - r}));
}
function fight(a, b) { const B = E.newBattle([...toCards(a, 0, 0), ...toCards(b, 1, 100)], S0); return E.runToEnd(B); }
// score from side 0's view: 1 win, 0 loss, 0.5 draw; on time-out, more surviving worth wins
function score(Rz) {
  if (Rz.winner === 0) return 1; if (Rz.winner === 1) return 0;
  if (Rz.winner === 'time') return Rz.survivorsWorth[0] > Rz.survivorsWorth[1] ? 1 : Rz.survivorsWorth[0] < Rz.survivorsWorth[1] ? 0 : 0.5;
  return 0.5;
}
const army = (t, money) => Array(Math.max(1, Math.round(money / S0['price_' + t]))).fill(t);

function fair(n = 60) {
  console.log('\nMIRROR MATCHES (identical armies; bottom side win rate should be near 50%)');
  for (const t of T) {
    let s = 0, time = 0;
    for (let i = 0; i < n; i++) { const L = randomLayout(army(t, 100)); const Rz = fight(L, L); s += score(Rz); time += Rz.time; }
    console.log(t.padEnd(5), pct(s / n), ' avg', (time / n).toFixed(0) + 's');
  }
  let s = 0, time = 0;
  for (let i = 0; i < n * 2; i++) { const L = randomLayout(mixArmy(150)); const Rz = fight(L, L); s += score(Rz); time += Rz.time; }
  console.log('mixed', pct(s / (n * 2)), ' avg', (time / n / 2).toFixed(0) + 's');
}
function grid(n = 40, money = 100) {
  console.log(`\nUNIT vs UNIT, $${money} each side, ${n} random layouts x both sides (row unit's win rate)`);
  console.log('      ' + T.map(t => t.padStart(5)).join(' ') + '   avg');
  const out = {};
  for (const a of T) {
    const row = [];
    for (const b of T) {
      let s = 0;
      for (let i = 0; i < n; i++) {
        const A = randomLayout(army(a, money)), Bl = randomLayout(army(b, money));
        s += score(fight(A, Bl)); s += 1 - score(fight(Bl, A));
      }
      row.push(s / n / 2);
    }
    out[a] = row;
    const others = row.filter((_, j) => T[j] !== a);
    console.log(a.padEnd(5), row.map(pct).join('  '), '  ', pct(others.reduce((x, y) => x + y, 0) / others.length));
  }
  return out;
}
function mixArmy(money) {
  const out = []; let m = money;
  while (m >= 10) { const opts = T.filter(t => S0['price_' + t] <= m); const t = opts[Math.floor(R() * opts.length)]; out.push(t); m -= S0['price_' + t]; }
  return out;
}
function mixed(n = 3000, money = 160) {
  if (!QUIET) console.log(`\nRANDOM MIXED ARMIES ($${money}): win rate of armies containing each unit (aim 45-55%), and per $ spent`);
  const has = {}, wins = {}, spend = {}, spendWin = {};
  T.forEach(t => { has[t] = 0; wins[t] = 0; spend[t] = 0; spendWin[t] = 0; });
  let time = 0, timeouts = 0;
  for (let i = 0; i < n; i++) {
    const A = mixArmy(money), Bt = mixArmy(money);
    const Rz = fight(randomLayout(A), randomLayout(Bt)); const sc = score(Rz); time += Rz.time; if (Rz.winner === 'time') timeouts++;
    [[A, sc], [Bt, 1 - sc]].forEach(([arm, s]) => {
      new Set(arm).forEach(t => { has[t]++; wins[t] += s; });
      arm.forEach(t => { spend[t] += S0['price_' + t]; spendWin[t] += S0['price_' + t] * s; });
    });
  }
  if (!QUIET) T.forEach(t => console.log(t.padEnd(5), 'in army', pct(wins[t] / has[t]), '   $-weighted', pct(spendWin[t] / spend[t])));
  if (!QUIET) console.log('avg fight', (time / n).toFixed(1) + 's', ' timeouts', pct(timeouts / n));
  const res = {}; T.forEach(t => res[t] = spendWin[t] / spend[t]); return res;
}
function games(n = 200) {
  console.log('\nFULL GAMES, computer vs computer');
  const P = ['normal', 'armor', 'swarm', 'guns'];
  const play = (a0, a1, pa, pb, seed) => {
    const G = E.newGame([a0, a1], {...S0}); let rounds = 0; const used = {};
    while (!G.over && rounds < 40) {
      E.aiDeploy(G, 0, seed, pa); E.aiDeploy(G, 1, seed + 7, pb);
      G.cards.forEach(k => { if (k.round === G.round) used[k.t] = (used[k.t] || 0) + 1; });
      const B = E.newBattle(G.cards, G.S); E.applyResult(G, E.runToEnd(B)); rounds++;
      // either side may retreat after a round (who decides first alternates, to stay fair)
      for (const s of G.round % 2 ? [0, 1] : [1, 0]) if (!G.over && E.aiRetreats(G, s)) E.retreat(G, s);
      if (!G.over) E.startRound(G);
    }
    const ups = G.cards.reduce((a, k) => a + (k.upSpent || 0), 0), spent = G.sides[0].spent + G.sides[1].spent;
    return {w: G.winner, rounds, left: [E.armiesLeft(G, 0), E.armiesLeft(G, 1)], used, upShare: spent ? ups / spent : 0, why: G.endReason};
  };
  for (const [a0, a1] of [[10, 10], [12, 10], [12, 8], [15, 10], [25, 20]]) {
    let w0 = 0, rd = 0, l0 = 0, l1 = 0, unf = 0, used = {}, up = 0; const why = {};
    for (let i = 0; i < n; i++) { const g = play(a0, a1, 'normal', 'normal', i + 1); if (g.w === 0) w0++; if (g.w == null) unf++; rd += g.rounds; l0 += g.left[0]; l1 += g.left[1]; up += g.upShare; why[g.why] = (why[g.why] || 0) + 1; for (const k in g.used) used[k] = (used[k] || 0) + g.used[k]; }
    const tot = Object.values(used).reduce((a, b) => a + b, 0);
    console.log(`${a0} v ${a1}: bigger/first side wins ${pct(w0 / n)}, avg ${(rd / n).toFixed(1)} rounds, armies left: first side ${(l0 / n).toFixed(1)} of ${a0}, other ${(l1 / n).toFixed(1)} of ${a1}, unfinished ${pct(unf / n)}, upgrades ${pct(up / n)} of MP spent; ended by ` + Object.entries(why).map(([k, v]) => k + ' ' + pct(v / n)).join(' ') + '; cards: ' + T.map(t => t + ' ' + pct((used[t] || 0) / tot)).join(' '));
  }
  console.log('Habits, 10 v 10 (row habit win rate vs column habit):');
  console.log('        ' + P.map(p => p.padStart(7)).join(''));
  for (const pa of P) {
    const row = P.map(pb => { let s = 0; for (let i = 0; i < n / 2; i++) { let g = play(10, 10, pa, pb, i + 1); s += g.w === 0 ? 1 : g.w === 1 ? 0 : .5; g = play(10, 10, pb, pa, i + 1); s += g.w === 1 ? 1 : g.w === 0 ? 0 : .5; } return s / n; });
    console.log(pa.padEnd(8) + row.map(v => pct(v).padStart(7)).join(''));
  }
}
const QUIET = require.main !== module;
if (QUIET) module.exports = {E, S0, mixed, grid, fair, games, randomLayout, toCards, score, mixArmy};
else {
if (test === 'fair' || test === 'all') fair(N || undefined);
if (test === 'grid' || test === 'all') grid(N || undefined);
if (test === 'mixed' || test === 'all') mixed(N || undefined);
if (test === 'games' || test === 'all') games(N || undefined);
}
