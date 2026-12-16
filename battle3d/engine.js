// Warsea Conquest battle engine, copied unchanged from tester/index.html (v0.11) for the 3D preview.
// In a real build this would be one shared file used by both the tester and the 3D view.
// ================= Warsea Conquest battle tester: engine =================
// Everything that decides results lives here. No drawing, no screen code.
// The same inputs always give the same battle (no randomness during a fight).
// Fairness: every unit decides and moves from the same picture of the field, and all
// damage in a tick lands at the same moment, so neither side gets the first shot.

const FIELD = {W: 20, H: 14, ZONE: 5};  // 20 columns, 14 rows; each side sets up in 5 rows

// armor levels: 0 = none (soldiers, guns), 1 = light (armored car), 2 = heavy (tanks)
const ARMOR_NAME = ['None', 'Light', 'Heavy'];
// dmg: damage per shot against [no armor, light armor, heavy armor]
// setup / pack: seconds to start firing after moving, and to start moving after firing (0 = fires on the move)
// moveHit: damage taken while moving (×); readyHit: damage taken once set up or prone (×)
// move: how it moves (foot / wheels / tracks); fire: direct or lobbed; size: small / large. Saved for terrain later.
const UNITS = {
  rif:  {name:'Riflemen',         short:'Riflemen', sym:'●', count:6, hp:80,   armor:0, dmg:[5.5, 1.1, 0.3],  rng:3.5, cd:1.0, spd:1.1,  r:0.10,
         setup:0.5, pack:0.5, moveHit:1.5, readyHit:0.6, prefer:{mort:1.5, at:1.5, mg:0.5},
         move:'foot', fire:'direct', size:'small', role:'Cheap screen that soaks fire',
         good:'AT guns; tanks, with satchel charges', weak:'Most units head-on; best as a cheap screen in front',
         tip:'Squad of 6. Runs standing up, then drops prone to fight (harder to hit). With the Satchel charges upgrade, a swarm that reaches a tank can destroy it.'},
  mg:   {name:'Machine-gun team', crew:true, short:'MG team',  sym:'✚', count:2, hp:240,  armor:0, dmg:[12, 1, 0.3],     rng:5.5, cd:0.25, spd:0.8,  r:0.14, splash:0.25,
         setup:2.0, pack:1.5, moveHit:1.5, readyHit:1.0, prefer:{rif:2, mg:0.5, mort:0.5, at:0.5}, avoidArmor:true,
         move:'foot', fire:'direct', size:'small', role:'Shreds infantry once set up',
         good:'Riflemen, AT guns', weak:'Mortars, vehicles',
         tip:'Pair of guns. Needs 2 seconds to set up before firing. Shreds riflemen; barely scratches armor.'},
  mort: {name:'Mortar team', crew:true,      short:'Mortar',   sym:'◆', count:2, hp:110,  armor:0, dmg:[45, 12, 5],      rng:8,   cd:3.0, spd:0.7,  r:0.14,
         setup:2.0, pack:1.5, moveHit:1.5, readyHit:1.0, minRng:2, shell:true, splash:0.8, prefer:{mg:2, at:2, mort:1, rif:0.5}, avoidArmor:true,
         close:{rng:2, dmg:[4, 0.5, 0.2], cd:1.0},
         move:'foot', fire:'lobbed', size:'small', role:'Lobs shells over the front onto groups',
         good:'Riflemen, MG teams, AT guns', weak:'Vehicles',
         tip:'Pair of mortars. Long range, hits groups, can\'t fire up close. Needs 2 seconds to set up.'},
  at:   {name:'Anti-tank gun', crew:true,    short:'AT gun',   sym:'▲', count:2, hp:70,   armor:0, dmg:[85, 130, 95],   rng:6.5, cd:2.4, spd:0.45, r:0.17,
         setup:2.0, pack:2.0, moveHit:1.3, readyHit:1.0, prefer:{hvy:3, med:3, car:2},
         move:'foot', fire:'direct', size:'small', role:'Kills armor once set up',
         good:'Medium and heavy tanks', weak:'Soldiers, armored cars',
         tip:'Pair of guns. Needs 2 seconds to set up. Kills tanks, and each shot kills one soldier, but it fires slowly.'},
  car:  {name:'Armored car',      short:'Arm. car', sym:'⬟', count:1, hp:360,  armor:1, dmg:[15, 9, 1.5],    rng:4.5,   cd:0.5, spd:1.8,  r:0.22,
         setup:0, pack:0, moveHit:1, readyHit:1, prefer:{mg:3, mort:3, at:1.5},
         move:'wheels', fire:'direct', size:'large', role:'Fast raider that hunts guns',
         good:'Soldiers and guns', weak:'AT guns, tanks',
         tip:'Fast. Fires on the move and hunts guns before they set up. Beaten by AT guns and tanks.'},
  med:  {name:'Medium tank',      short:'Med. tank',sym:'■', count:1, hp:500,  armor:2, dmg:[34, 38, 38],    rng:4.5, cd:1.6, spd:0.8,  r:0.30, splash:0.35, direct:85,
         setup:0, pack:0, moveHit:1, readyHit:1, prefer:{car:1.5, rif:1},
         move:'tracks', fire:'direct', size:'large', role:'All-round front line',
         good:'Soldiers, guns (not AT), armored cars', weak:'AT guns, heavy tanks',
         tip:'Tough all-rounder that fires on the move. Beaten by AT guns and heavy tanks.'},
  hvy:  {name:'Heavy tank',       short:'Hvy. tank',sym:'▣', count:1, hp:760, armor:2, dmg:[40, 60, 70],    rng:5,   cd:2.0, spd:0.5,  r:0.34, splash:0.35, direct:85,
         setup:0, pack:0, moveHit:1, readyHit:1, prefer:{med:3, hvy:2, car:1.5},
         move:'tracks', fire:'direct', size:'large', role:'Expensive wall that beats other tanks',
         good:'Everything except AT guns', weak:'AT guns; costly',
         tip:'Slow, very tough, beats other tanks. AT guns are its weakness.'},
};
const UNIT_ORDER = ['rif', 'mg', 'mort', 'at', 'car', 'med', 'hvy'];

// Upgrades are bought for one card at a time, in any round, and stay on that card for the battle.
// cost: MP for the card's first upgrade; a second and third upgrade on the same card cost more (see settings).
const UPGRADES = {
  rif: [
    {id: 'satchel', name: 'Satchel charges', cost: 5, desc: 'Within 1 square of a vehicle, use charges: big damage to armor',
     apply: U => { U.close = {rng: 1.0, dmg: [U.dmg[0], 10, 6], cd: 1.2}; }},
    {id: 'marks', name: 'Marksmen', cost: 5, desc: 'Range +1 and 25% more damage to soldiers',
     apply: U => { U.rng += 1; U.dmg[0] *= 1.25; }},
    {id: 'dig', name: 'Entrenching tools', cost: 5, desc: 'Take 30% damage when prone (not 60%) and drop prone twice as fast',
     apply: U => { U.readyHit = 0.3; U.setup /= 2; }},
  ],
  mg: [
    {id: 'tripod', name: 'Quick-mount tripod', cost: 5, desc: 'Set up and pack up in 1 second',
     apply: U => { U.setup = 1; U.pack = 1; }},
    {id: 'ap', name: 'Armor-piercing rounds', cost: 5, desc: '4× damage to armored cars, 3× to tanks',
     apply: U => { U.dmg[1] *= 4; U.dmg[2] *= 3; U.avoidArmor = false; }},
    {id: 'shield', name: 'Gun shields', cost: 5, desc: 'Take 30% less damage while set up',
     apply: U => { U.readyHit *= 0.7; }},
  ],
  mort: [
    {id: 'heavy', name: 'Heavy shells', cost: 5, desc: '25% more damage and a wider blast (1.1 squares)',
     apply: U => { U.dmg = U.dmg.map(v => v * 1.25); U.splash = 1.1; }},
    {id: 'fo', name: 'Forward observer', cost: 5, desc: 'Range 11 squares',
     apply: U => { U.rng = Math.max(U.rng, 11); }},
    {id: 'rapid', name: 'Rapid-fire drill', cost: 5, desc: 'A shell every 2 seconds instead of 3',
     apply: U => { U.cd *= 2 / 3; }},
  ],
  at: [
    {id: 'tungsten', name: 'Tungsten shot', cost: 5, desc: '30% more damage to armor',
     apply: U => { U.dmg[1] *= 1.3; U.dmg[2] *= 1.3; }},
    {id: 'shield', name: 'Gun shields', cost: 5, desc: 'Take 30% less damage',
     apply: U => { U.readyHit *= 0.7; U.moveHit *= 0.7; }},
    {id: 'carriage', name: 'Light carriage', cost: 10, desc: 'Moves twice as fast, sets up in 1 second',
     apply: U => { U.spd *= 2; U.setup = 1; }},
  ],
  car: [
    {id: 'autocannon', name: 'Autocannon', cost: 5, desc: '2× damage to armored cars, 3× to tanks',
     apply: U => { U.dmg[1] *= 2; U.dmg[2] *= 3; }},
    {id: 'plating', name: 'Extra plating', cost: 5, desc: '30% more health, 10% slower',
     apply: U => { U.hp *= 1.3; U.spd *= 0.9; }},
    {id: 'sloped', name: 'Sloped armor', cost: 5, desc: 'Take 15% less damage',
     apply: U => { U.moveHit *= 0.85; U.readyHit *= 0.85; }},
  ],
  med: [
    {id: 'longgun', name: 'Long-barrel gun', cost: 10, desc: '30% more damage to armor, range +0.5',
     apply: U => { U.dmg[1] *= 1.3; U.dmg[2] *= 1.3; U.rng += 0.5; }},
    {id: 'skirts', name: 'Armor skirts', cost: 5, desc: '20% more health',
     apply: U => { U.hp *= 1.2; }},
    {id: 'he', name: 'HE shells', cost: 5, desc: 'Wider blast around each shot (0.9 squares)',
     apply: U => { U.splash = 0.9; }},
  ],
  hvy: [
    {id: 'thick', name: 'Thicker armor', cost: 10, desc: '25% more health',
     apply: U => { U.hp *= 1.25; }},
    {id: 'engine', name: 'Improved engine', cost: 5, desc: 'Speed 0.8 squares a second',
     apply: U => { U.spd = Math.max(U.spd, 0.8); }},
    {id: 'hvgun', name: 'High-velocity gun', cost: 25, desc: 'Range +1.5, 20% more damage to armor',
     apply: U => { U.rng += 1.5; U.dmg[1] *= 1.2; U.dmg[2] *= 1.2; }},
  ],
};
const upgradeOf = (t, id) => UPGRADES[t].find(u => u.id === id);
// a card's own stats: the unit's stats with that card's upgrades applied
function cardStats(card) {
  const U = JSON.parse(JSON.stringify(UNITS[card.t]));
  U.prefer = UNITS[card.t].prefer;
  (card.ups || []).forEach(u => upgradeOf(card.t, u.id).apply(U));
  return U;
}

const DEFAULTS = {
  mpPerArmy: 10,       // manpower (MP) per army on the map
  roundLossMP: 10,     // MP the loser of a round loses in the first rounds (it rises later)
  returnPct: 50,       // % of the winner's surviving units' MP that comes back after the battle
  feePct: 25,          // withdraw fee, % of the card's price
  freeSlots: 2,        // placement slots every round
  slotMpStart: 200,    // starting a round with this much MP gives +1 slot...
  slotMpStep: 100,     // ...and +1 more for every this much MP above it
  lossRiseEvery: 2,    // the round loser's MP loss goes up every this many rounds...
  lossRiseBy: 10,      // ...by this much
  upMult2: 1.5,        // a card's second upgrade costs this × its listed price
  upMult3: 2,          // a card's third upgrade costs this × its listed price
  roundTime: 180,      // seconds of battle per round before time runs out (a safety cap; battles rarely get near it)
  aiLevel: 1,          // computer player: 1 = thinks ahead (tries plans out), 0 = simple
  price_rif: 10, price_mg: 15, price_mort: 15, price_at: 40, price_car: 20, price_med: 40, price_hvy: 60,
};

const price = (S, t) => S['price_' + t];
const perUnitWorth = (S, t) => price(S, t) / UNITS[t].count;

// where each soldier/gun of a card starts, inside its square
function spawnOffsets(t) {
  if (t === 'rif') return [[-0.27,-0.18],[0,-0.18],[0.27,-0.18],[-0.27,0.18],[0,0.18],[0.27,0.18]];
  if (UNITS[t].count === 2) return [[-0.22,0],[0.22,0]];
  return [[0,0]];
}
// side 0 (you) is at the bottom, side 1 (computer) at the top
const zoneRows = side => side === 0 ? [FIELD.H - FIELD.ZONE, FIELD.H - 1] : [0, FIELD.ZONE - 1];
const inZone = (side, c, r) => c >= 0 && c < FIELD.W && r >= zoneRows(side)[0] && r <= zoneRows(side)[1];

function cardEntities(card) {
  return spawnOffsets(card.t).map(([dx, dy], i) => ({
    side: card.side, t: card.t, card: card.id, slot: i,
    x: card.c + 0.5 + dx, y: card.r + 0.5 + (card.side === 0 ? dy : -dy),
  }));
}

// ---------- the fight ----------
// unit states: 'move' (standing, running), 'setup' (dropping prone / setting up the gun),
// 'ready' (prone or set up, firing), 'pack' (getting up / packing the gun to move again)
function newBattle(cards, S) {
  const B = {S, time: 0, ents: [], shells: [], fx: [], over: false, result: null, nextId: 1};
  cards.forEach(cd => { const U = cardStats(cd), worth = (price(S, cd.t) + (cd.upSpent || 0)) / UNITS[cd.t].count; cardEntities(cd).forEach(e => {
    // first-shot delay depends only on the unit's place in its card, so mirrored armies are identical
    B.ents.push({id: B.nextId++, ...e, U, worth, hp: U.hp, maxHp: U.hp, cd: 0.3 + e.slot * 0.07, tgt: null, retarget: 0,
      face: e.side === 0 ? -Math.PI / 2 : Math.PI / 2, alive: true, state: U.setup ? 'move' : 'ready', timer: 0});
  }); });
  return B;
}

const DT = 0.1;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const armorOf = o => o.U.armor;
const hitMult = o => { const U = o.U; return o.state === 'ready' || o.state === 'setup' && o.timer < U.setup / 2 ? U.readyHit : U.moveHit; };
const canFireAt = (U, d) => d <= U.rng && !(U.minRng && d < U.minRng);
// some units carry a second, close-range weapon (riflemen's grenades and charges against vehicles,
// mortar crews' rifles against anyone who gets too close). It is used when it does clearly more damage,
// or when the main weapon can't fire.
const prefersClose = (U, T) => U.close && U.close.dmg[armorOf(T)] > U.dmg[armorOf(T)] * 1.5;
function weaponAt(U, T, d) {
  if (prefersClose(U, T)) return d <= U.close.rng ? 'close' : null;
  if (canFireAt(U, d)) return 'main';
  if (U.close && d <= U.close.rng) return 'close';
  return null;
}
const wantRng = (U, T) => prefersClose(U, T) ? U.close.rng : U.rng;

function pickTarget(B, e) {
  const U = e.U;
  const settled = e.state === 'ready' || e.state === 'setup';
  let best = null, bs = Infinity;
  for (const o of B.ents) {
    if (!o.alive || o.side === e.side) continue;
    const d = dist(e, o);
    let s = d;
    s -= (U.prefer[o.t] || 0);                                   // role: what this unit is built to hunt
    const eff = Math.max(U.dmg[armorOf(o)], U.close ? U.close.dmg[armorOf(o)] : 0) / Math.max(...U.dmg);
    if (eff < 0.1) s += U.avoidArmor ? 50 : 4;                   // pointless targets last
    if (U.minRng && d < U.minRng) s += 100;                      // mortars can't hit things too close
    if (settled && !weaponAt(U, o, d)) s += 3;                     // a set-up gun keeps firing at what it can reach
    s = Math.round(s * 1000) / 1000;                             // ignore rounding noise so ties break the same way for both sides
    const dx = best ? Math.round((o.x - best.x) * 1000) : 0;
    if (s < bs || (s === bs && (dx < 0 || dx === 0 && o.slot < best.slot))) { bs = s; best = o; }
  }
  return best;
}

function hit(B, target, amount) {
  if (amount > 0) B.pending.push([target, amount]);
}

function splashAt(B, x, y, U, fromSide, radius, primary) {
  for (const o of B.ents) {
    if (!o.alive || o.side === fromSide) continue;
    const d = Math.hypot(o.x - x, o.y - y);
    const dm = U.dmg[armorOf(o)];
    if (o === primary) hit(B, o, U.direct && armorOf(o) === 0 && !o.U.crew ? Math.max(dm, U.direct) : dm);   // a shell's direct hit kills a rifleman outright (gun crews are sheltered by their gun)
    else if (d <= radius) hit(B, o, dm * (d < 0.35 ? 1 : 0.6));
  }
}

function step(B) {
  if (B.over) return;
  const S = B.S;
  B.pending = [];
  B.time = Math.round((B.time + DT) * 1000) / 1000;
  // landing shells
  for (const sh of B.shells) {
    if (!sh.done && B.time >= sh.land) {
      sh.done = true;
      const U = sh.U;
      splashAt(B, sh.x, sh.y, U, sh.side, U.splash, null);
      B.fx.push({k: 'boom', x: sh.x, y: sh.y, r: U.splash, t0: B.time});
    }
  }
  B.shells = B.shells.filter(s => !s.done);
  // everyone decides from the same picture: positions are applied after all decisions
  const moves = [];
  for (const e of B.ents) {
    if (!e.alive) continue;
    const U = e.U;
    e.cd -= DT; e.retarget -= DT;
    if (!e.tgt || !e.tgt.alive || e.retarget <= 0) { e.tgt = pickTarget(B, e); e.retarget = 0.6; }
    const T = e.tgt;
    if (e.state === 'setup' || e.state === 'pack') {
      e.timer -= DT;
      if (e.timer <= 1e-9) e.state = e.state === 'setup' ? 'ready' : 'move';
      continue;
    }
    if (!T) continue;
    const d = dist(e, T);
    const wpn = weaponAt(U, T, d), inRange = !!wpn;
    if (U.setup) {
      if (e.state === 'move' && inRange) { e.state = 'setup'; e.timer = U.setup; continue; }
      if (e.state === 'ready' && !inRange) { e.state = 'pack'; e.timer = U.pack; continue; }
    }
    e.face = Math.atan2(T.y - e.y, T.x - e.x);
    if (inRange && e.state === 'ready') {
      if (e.cd <= 0 && wpn === 'close') {
        e.cd = U.close.cd;
        hit(B, T, U.close.dmg[armorOf(T)]);
        B.fx.push({k: 'shot', x: e.x, y: e.y, tx: T.x, ty: T.y, t: e.t, close: true, side: e.side, t0: B.time});
      } else if (e.cd <= 0) {
        e.cd = U.cd;
        if (U.shell) {
          B.shells.push({x: T.x, y: T.y, fx: e.x, fy: e.y, side: e.side, t: e.t, U, t0: B.time, land: B.time + 1.2});
        } else {
          if (U.splash && armorOf(T) === 0) splashAt(B, T.x, T.y, U, e.side, U.splash, T); else hit(B, T, U.dmg[armorOf(T)]);
          B.fx.push({k: 'shot', x: e.x, y: e.y, tx: T.x, ty: T.y, t: e.t, side: e.side, t0: B.time});
        }
      }
    }
    if (!inRange && (e.state === 'move' || !U.setup)) {
      const m = Math.min(U.spd * DT, d - wantRng(U, T) + 0.05);
      moves.push([e, Math.cos(e.face) * m, Math.sin(e.face) * m]);
    }
  }
  for (const [e, dx, dy] of moves) { e.x += dx; e.y += dy; }
  // all damage this tick lands together
  for (const [o, amt] of B.pending) {
    if (!o.alive) continue;
    o.hp -= amt * hitMult(o);   // standing/moving units take more, prone or dug-in ones less
  }
  for (const o of B.ents) if (o.alive && o.hp <= 0) { o.alive = false; o.hp = 0; B.fx.push({k: 'dead', x: o.x, y: o.y, side: o.side, t0: B.time}); }
  // keep units from piling onto each other (each pair pushed apart equally)
  const live = B.ents.filter(e => e.alive);
  const push = live.map(() => [0, 0]);
  for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) {
    const a = live[i], b = live[j];
    const min = a.U.r + b.U.r;
    let dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
    if (d < min) {
      if (d < 1e-6) { dx = 0.01; dy = 0; d = 0.01; }
      const p = (min - d) / 2;
      // set-up guns and prone soldiers hold their ground; moving units give way
      const wa = live[i].state === 'move' ? 1 : 0.2, wb = live[j].state === 'move' ? 1 : 0.2;
      push[i][0] -= dx / d * p * wa; push[i][1] -= dy / d * p * wa;
      push[j][0] += dx / d * p * wb; push[j][1] += dy / d * p * wb;
    }
  }
  live.forEach((e, i) => {
    e.x = Math.max(0.1, Math.min(FIELD.W - 0.1, e.x + push[i][0]));
    e.y = Math.max(0.1, Math.min(FIELD.H - 0.1, e.y + push[i][1]));
  });
  B.fx = B.fx.filter(f => B.time - f.t0 < 1.2);
  // finished?
  const alive = [0, 1].map(s => B.ents.some(e => e.alive && e.side === s));
  if ((!alive[0] || !alive[1]) && !B.shells.length) finish(B, !alive[0] && !alive[1] ? 'both' : alive[0] ? 0 : 1);
  else if (alive[0] && alive[1] && B.time >= S.roundTime - 1e-9 && !B.shells.length) finish(B, 'time');
}

function runToEnd(B) { let n = 0; while (!B.over && n++ < 100000) step(B); return B.result; }
// result: who won the round and what each side lost on the field (for the round report only)
function finish(B, winner) {
  B.over = true;
  const R = {winner, lost: [{}, {}], survivorsWorth: [0, 0], time: B.time};
  for (const e of B.ents) {
    if (!e.alive) R.lost[e.side][e.t] = (R.lost[e.side][e.t] || 0) + 1;
    else R.survivorsWorth[e.side] += e.worth;   // includes the card's upgrades
  }
  B.result = R;
}

// ---------- the round-by-round economy (manpower) ----------
// Each side brings its armies × mpPerArmy manpower (MP). Recruiting cards and buying extra slots
// spends MP for good; that is the only way a battle costs MP, apart from the round loser's penalty.
// Every unit comes back at full strength each round. The round's loser loses roundLossMP and then
// chooses: recruit more and fight again, or retreat. Unspent MP goes back to the map as armies.
function newGame(armies, S) {
  const G = {S, round: 0, phase: 'deploy', nextCard: 1, cards: [], log: [], over: false, winner: null, loser: null,
    sides: armies.map(a => ({startArmies: a, startMp: a * S.mpPerArmy, mp: a * S.mpPerArmy, spent: 0, penalty: 0, bought: 0, placedNow: 0}))};
  startRound(G);
  return G;
}
const cheapestUnit = S => Math.min(...UNIT_ORDER.map(t => price(S, t)));
// armies that go back to the map: unspent MP; the winner always keeps at least 1 army to hold the ground
const armiesLeft = (G, s) => {
  const a = Math.floor(G.sides[s].mp / G.S.mpPerArmy);
  return G.over && G.winner === s ? Math.max(1, a) : a;
};
// slots: freeSlots, +1 when the round starts with slotMpStart MP or more, +1 more for every slotMpStep above that
const slotsFor = (S, mp) => S.freeSlots + (mp >= S.slotMpStart ? 1 + Math.floor((mp - S.slotMpStart) / S.slotMpStep) : 0);
const slotsTotal = (G, s) => slotsFor(G.S, G.sides[s].mpAtStart);
// MP the loser of this round loses: starts at roundLossMP and rises by lossRiseBy every lossRiseEvery rounds
const stakeFor = (S, round) => S.roundLossMP + S.lossRiseBy * Math.floor((round - 1) / Math.max(1, S.lossRiseEvery));
const stake = G => stakeFor(G.S, G.round);
// cost of an upgrade for a card: dearer for its second and third upgrade
function upgradeCost(G, card, id) {
  const n = (card.ups || []).length, m = n === 0 ? 1 : n === 1 ? G.S.upMult2 : G.S.upMult3;
  return Math.ceil(upgradeOf(card.t, id).cost * m / 5 - 1e-9) * 5;
}
function canUpgrade(G, s, card, id) {
  return !G.over && G.phase === 'deploy' && card.side === s && !(card.ups || []).some(u => u.id === id) && G.sides[s].mp >= upgradeCost(G, card, id);
}
function buyUpgrade(G, s, card, id) {
  if (!canUpgrade(G, s, card, id)) return false;
  const c = upgradeCost(G, card, id);
  spend(G, s, c);
  card.ups = [...(card.ups || []), {id, round: G.round, cost: c}];
  card.upSpent = (card.upSpent || 0) + c;
  return true;
}
const slotsLeft = (G, s) => slotsTotal(G, s) - G.sides[s].placedNow;
const withdrawFee = (G, card) => Math.ceil(price(G.S, card.t) * G.S.feePct / 100);
const cardAt = (G, c, r) => G.cards.find(k => k.c === c && k.r === r);
const cardWorth = (G, k) => price(G.S, k.t) + (k.upSpent || 0);
const fieldWorthOf = (G, s) => G.cards.reduce((a, k) => a + (k.side === s ? cardWorth(G, k) : 0), 0);
// what `viewer` can see of side s's field: cards placed this round by the other side are still hidden
// (and upgrades bought this round on older cards are hidden too)
const fieldWorthSeen = (G, s, viewer) => G.cards.reduce((a, k) => {
  if (k.side !== s) return a;
  if (k.side === viewer) return a + cardWorth(G, k);
  if (k.round >= G.round) return a;
  return a + price(G.S, k.t) + (k.ups || []).filter(u => u.round < G.round).reduce((b, u) => b + u.cost, 0);
}, 0);
const spend = (G, s, v) => { G.sides[s].mp -= v; G.sides[s].spent += v; };

function startRound(G) {
  G.round++;
  G.phase = 'deploy';
  G.loser = null;
  G.sides.forEach(sd => { sd.bought = 0; sd.placedNow = 0; sd.mpAtStart = sd.mp; });
}
function canPlace(G, s, t, c, r) {
  if (!inZone(s, c, r) || cardAt(G, c, r)) return false;
  return slotsLeft(G, s) > 0 && G.sides[s].mp >= price(G.S, t);
}
function place(G, s, t, c, r) {
  if (!canPlace(G, s, t, c, r)) return null;
  const card = {id: G.nextCard++, side: s, t, c, r, round: G.round};
  G.cards.push(card);
  spend(G, s, price(G.S, t)); G.sides[s].placedNow++;
  return card;
}
// a card placed this round can be taken back for a full refund
function unplace(G, card) {
  if (card.round !== G.round) return false;
  G.cards = G.cards.filter(k => k !== card);
  spend(G, card.side, -cardWorth(G, card)); G.sides[card.side].placedNow--;
  return true;
}
// take back a card from an earlier round: a fee, nothing refunded, the slot isn't returned
function withdraw(G, card) {
  if (card.round === G.round) return false;
  const fee = withdrawFee(G, card);
  if (G.sides[card.side].mp < fee) return false;
  spend(G, card.side, fee);
  G.cards = G.cards.filter(k => k !== card);
  return true;
}
function endBattle(G, winner) {
  G.over = true; G.winner = winner; G.phase = 'over';
  // the winner's units still alive at the end of the last round march home: returnPct% of their MP comes back
  const last = G.log[G.log.length - 1];
  G.returned = last ? Math.round(last.R.survivorsWorth[winner] * G.S.returnPct / 100) : 0;
  G.sides[winner].mp += G.returned;
}
function applyResult(G, R) {
  const w = R.winner;
  if (w === 0 || w === 1) {
    const l = 1 - w, sd = G.sides[l], pen = Math.min(sd.mp, stake(G));
    sd.mp -= pen; sd.penalty += pen;
    G.loser = l;
  }
  G.log.push({round: G.round, R, mp: G.sides.map(sd => sd.mp), stake: stake(G)});
  G.phase = 'result';
  // a loser with nothing left to recruit with has to retreat
  if (G.loser !== null && G.sides[G.loser].mp < cheapestUnit(G.S)) endBattle(G, 1 - G.loser);
}
// the round's loser retreats: the battle is over and the other side holds the ground
function retreat(G, s) {
  if (G.over || G.loser !== s) return false;
  endBattle(G, 1 - s);
  return true;
}


// ================= Warsea Conquest battle tester: computer player =================
// Decides at the start of each round, looking only at units already on the field
// (so it can't see what you place this round, just as you can't see its new cards).

function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

// what each unit beats head-on, from the balance simulations (the computer uses this to pick counters)
const BEATS = {rif: ['at'], mg: ['rif', 'at'], mort: ['rif', 'mg', 'at'], at: ['med', 'hvy'],
               car: ['rif', 'mg', 'mort', 'at'], med: ['rif', 'mg', 'mort', 'car'], hvy: ['rif', 'mg', 'mort', 'car', 'med']};
const beats = (a, b) => BEATS[a].includes(b);
// where each unit likes to stand: rows counted from the front of the zone
const ROWS = {rif: [0, 1], car: [0, 2], med: [0, 1], hvy: [0, 1], mg: [1, 2], at: [1, 2], mort: [3, 4]};
// computer "habits" for testing; the normal opponent has none
const PERSONAS = {
  normal: {},
  armor:  {med: 0.8, hvy: 0.8, car: 0.3},
  swarm:  {rif: 1.0, mg: 0.6},
  guns:   {mort: 0.8, at: 0.8, mg: 0.4},
};

// the enemy's cards placed this round are still hidden, so only older ones count
const seen = (G, k, s) => k.side === s || k.round < G.round;
function fieldWorth(G, side, viewer) {
  const w = {}; UNIT_ORDER.forEach(t => w[t] = 0);
  G.cards.forEach(k => { if (k.side === side && seen(G, k, viewer)) w[k.t] += price(G.S, k.t); });
  return w;
}

// how much the computer wants each unit right now
function wants(G, s, R, persona) {
  const me = fieldWorth(G, s, s), foe = fieldWorth(G, 1 - s, s);
  const bias = PERSONAS[persona || 'normal'] || {};
  const w = {};
  for (const t of UNIT_ORDER) {
    let v = 1 - me[t] * 0.015;
    for (const f of UNIT_ORDER) {
      if (beats(t, f)) v += foe[f] * 0.05;
      if (beats(f, t)) v -= foe[f] * 0.04;
    }
    w[t] = v + (bias[t] || 0);
  }
  if (G.round === 1) { w.rif += 0.5; w.med += 0.3; }
  for (const k in w) w[k] = Math.max(0.05, w[k]) * (0.7 + R() * 0.6);
  return w;
}

function placeSpot(G, s, t, R) {
  const [r0, r1] = zoneRows(s);
  const front = s === 0 ? r0 : r1, dir = s === 0 ? 1 : -1;  // dir: from front towards back
  const pref = ROWS[t];
  // aim at the columns where the enemy units this one beats are
  const foe = G.cards.filter(k => k.side !== s && seen(G, k, s));
  const want = foe.filter(k => beats(t, k.t));
  const aimCol = want.length ? want.reduce((a, k) => a + k.c, 0) / want.length + 0.5 : 2 + R() * (FIELD.W - 4);
  let best = null, bs = Infinity;
  for (let c = 0; c < FIELD.W; c++) for (let row = 0; row < FIELD.ZONE; row++) {
    const r = front + dir * row;
    if (cardAt(G, c, r)) continue;
    let sc = Math.abs(c + 0.5 - aimCol) + R() * 1.5;
    sc += row < pref[0] ? (pref[0] - row) * 2 : row > pref[1] ? (row - pref[1]) * 1.2 : 0;
    if (sc < bs) { bs = sc; best = [c, r]; }
  }
  return best;
}

// how much MP the computer is willing to spend this round
function aiBudget(G, s, R) {
  const sd = G.sides[s], me = fieldWorthOf(G, s), foe = fieldWorthSeen(G, 1 - s, s);
  const last = G.log[G.log.length - 1];
  if (!last) return Math.min(sd.mp, Math.max(30, Math.round(sd.startMp * (0.3 + R() * 0.2))));   // opening round
  if (last.R.winner === s) return R() < 0.25 ? Math.min(sd.mp, 20) : 0;                             // won: usually sit tight
  // lost or drew: spend enough to get ahead of what the enemy has on the field
  return Math.min(sd.mp, Math.max(20, Math.round((foe - me) * (1.1 + R() * 0.3) + 15)));
}
// after losing a round: retreat if catching up would cost more than what's left
function aiRetreatsSimple(G, s) {
  const gap = fieldWorthOf(G, 1 - s) - fieldWorthOf(G, s);
  return G.sides[s].mp < cheapestUnit(G.S) || gap > G.sides[s].mp * 0.5;
}

function aiDeploySimple(G, s, seed, persona) {
  const R = rng(seed * 7919 + G.round * 104729 + s);
  const sd = G.sides[s];
  const stopAt = sd.mp - aiBudget(G, s, R);   // keep this much back
  let guard = 0;
  while (guard++ < 30) {
    const room = sd.mp - stopAt;
    if (slotsLeft(G, s) <= 0) break;
    const w = wants(G, s, R, persona);
    const opts = UNIT_ORDER.filter(t => price(G.S, t) <= sd.mp - stopAt);
    if (!opts.length) break;
    const t = opts.reduce((a, b) => w[b] > w[a] ? b : a);
    const spot = placeSpot(G, s, t, R);
    if (!spot) break;
    place(G, s, t, spot[0], spot[1]);
  }
  aiUpgrade(G, s, R, stopAt);
}
// spend what's left of this round's budget on upgrades, best value first: dear cards, cheap upgrades
function aiUpgrade(G, s, R, stopAt) {
  for (let guard = 0; guard < 20; guard++) {
    let best = null, bs = 0;
    for (const k of G.cards) {
      if (k.side !== s) continue;
      for (const u of UPGRADES[k.t]) {
        if (!canUpgrade(G, s, k, u.id)) continue;
        const c = upgradeCost(G, k, u.id);
        if (G.sides[s].mp - c < stopAt) continue;
        const v = price(G.S, k.t) / c * (0.6 + R() * 0.8);
        if (v > bs) { bs = v; best = [k, u.id]; }
      }
    }
    if (!best || bs < 1.2) return;
    buyUpgrade(G, s, best[0], best[1]);
  }
}


// ---------- smarter computer: tries plans out in its head ----------
// The computer makes a handful of possible plans (which units, where, which upgrades), then plays
// each one out against what it can see of your army, plus a guess at what you might add this round.
// It picks the cheapest plan that wins clearly; if nothing wins, the best one. It only uses what a
// player could see: your cards from earlier rounds, their old upgrades, and your MP at the round's start.
const cloneCard = k => ({...k, ups: [...(k.ups || [])]});
// one possible plan for side s: new cards and upgrades worth up to `budget` MP; `field` = cards already there (as s sees them)
function makePlan(G, s, budget, R, persona, field, slots) {
  const S = G.S, plan = {cards: [], ups: [], cost: 0};
  const taken = new Set(G.cards.filter(k => k.side === s).map(k => k.c + ',' + k.r));
  const foe = field.filter(k => k.side !== s), mine = field.filter(k => k.side === s);
  const worth = list => { const w = {}; UNIT_ORDER.forEach(t => w[t] = 0); list.forEach(k => w[k.t] += price(S, k.t)); return w; };
  const bias = PERSONAS[persona || 'normal'] || {}, fw = worth(foe);
  let left = budget, id = -1;
  for (let n = 0; n < slots; n++) {
    const me = worth([...mine, ...plan.cards]);
    const opts = UNIT_ORDER.filter(t => price(S, t) <= left);
    if (!opts.length) break;
    // stop early sometimes, so plans of different sizes get tried
    if (plan.cards.length && R() < 0.12) break;
    const w = {};
    for (const t of opts) {
      let v = 1 - me[t] * (S.aiK1 ?? 0.012);
      for (const f of UNIT_ORDER) { if (beats(t, f)) v += fw[f] * (S.aiK2 ?? 0.02); if (beats(f, t)) v -= fw[f] * (S.aiK2 ?? 0.02) * 0.75; }
      w[t] = Math.max(0.05, v + (bias[t] || 0)) * (0.4 + R() * (S.aiK3 ?? 2));
    }
    const t = opts.reduce((a, b) => w[b] > w[a] ? b : a);
    const spot = planSpot(G, s, t, R, foe, taken);
    if (!spot) break;
    taken.add(spot[0] + ',' + spot[1]);
    plan.cards.push({id: id--, side: s, t, c: spot[0], r: spot[1], round: G.round, ups: [], upSpent: 0});
    left -= price(S, t); plan.cost += price(S, t);
  }
  // upgrades with what's left: on new and old cards, now and then
  const pool = [...mine.filter(k => k.round !== undefined), ...plan.cards];
  for (let g = 0; g < 6 && pool.length && R() < 0.75; g++) {
    const k = pool[Math.floor(R() * pool.length)], u = UPGRADES[k.t][Math.floor(R() * 3)];
    if (k.ups.some(x => x.id === u.id)) continue;
    const n = k.ups.length, c = Math.ceil(u.cost * (n === 0 ? 1 : n === 1 ? S.upMult2 : S.upMult3) / 5 - 1e-9) * 5;
    if (c > left) continue;
    k.ups.push({id: u.id, round: G.round, cost: c}); k.upSpent = (k.upSpent || 0) + c;
    plan.ups.push([k, u.id]); left -= c; plan.cost += c;
  }
  return plan;
}
// where to put a unit in a plan: near the columns of what it beats, or a spread-out guess; some randomness
function planSpot(G, s, t, R, foe, taken) {
  const [r0, r1] = zoneRows(s), front = s === 0 ? r0 : r1, dir = s === 0 ? 1 : -1, pref = ROWS[t];
  const want = foe.filter(k => beats(t, k.t));
  const aim = want.length && R() < 0.75 ? want[Math.floor(R() * want.length)].c + 0.5 + (R() - 0.5) * 3 : 1 + R() * (FIELD.W - 2);
  let best = null, bs = Infinity;
  for (let c = 0; c < FIELD.W; c++) for (let row = 0; row < FIELD.ZONE; row++) {
    const r = front + dir * row;
    if (taken.has(c + ',' + r)) continue;
    let sc = Math.abs(c + 0.5 - aim) + R() * 1.5;
    sc += row < pref[0] ? (pref[0] - row) * 2 : row > pref[1] ? (row - pref[1]) * 1.2 : 0;
    if (sc < bs) { bs = sc; best = [c, r]; }
  }
  return best;
}
// what side s can see of the field: its own cards, and the other side's older cards with their older upgrades
function visibleField(G, s) {
  return G.cards.filter(k => seen(G, k, s)).map(k => {
    const c = cloneCard(k);
    if (k.side !== s) { c.ups = c.ups.filter(u => u.round < G.round); c.upSpent = c.ups.reduce((a, u) => a + u.cost, 0); }
    return c;
  });
}
// a guess at how much the other side adds this round, from what s can see
function foeBudgetGuess(G, s) {
  const f = 1 - s, sd = G.sides[f], last = G.log[G.log.length - 1];
  if (!last) return Math.round(sd.mpAtStart * 0.4);
  if (last.R.winner === f) return 0;
  const gap = fieldWorthSeen(G, s, f) - fieldWorthOf(G, f);
  return Math.min(sd.mpAtStart, Math.max(20, Math.round(gap * 1.2 + 15)));
}
// play a plan out: returns a score from s's point of view (win +1, loss -1, plus how much more survived)
function tryPlan(G, s, field, plan, foePlan) {
  const cards = field.map(k => k);
  const all = [...cards, ...plan.cards, ...(foePlan ? foePlan.cards : [])].map((k, i) => ({...k, id: i + 1}));
  const B = newBattle(all, {...G.S, roundTime: Math.min(G.S.roundTime, 120)});
  const Rz = runToEnd(B), tot = all.reduce((a, k) => a + price(G.S, k.t), 0) || 1;
  const m = (Rz.survivorsWorth[s] - Rz.survivorsWorth[1 - s]) / tot;
  return (Rz.winner === s ? 1 : Rz.winner === 1 - s ? -1 : 0) + m;
}
// choose this round's plan (cards + upgrades), or nothing
function smartPlan(G, s, seed, persona) {
  const R = rng(seed * 7919 + G.round * 104729 + s), sd = G.sides[s], S = G.S;
  const slots = slotsLeft(G, s), last = G.log[G.log.length - 1];
  // how much it is prepared to spend: in the first round a share of its MP; later, up to all of it
  const cap = !last ? Math.min(sd.mp, Math.round(sd.startMp * (0.35 + R() * 0.2))) : sd.mp;
  const levels = [0, 0.2, 0.4, 0.6, 0.8, 1].map(f => Math.round(cap * f));
  const scen = [];   // guesses at what the other side adds
  const fb = foeBudgetGuess(G, s);
  const baseField = () => visibleField(G, s);
  for (let i = 0; i < (fb > 0 ? (S.aiScen ?? 2) : 1); i++) scen.push(fb > 0 ? makePlan(G, 1 - s, fb, R, 'normal', baseField(), slotsFor(S, G.sides[1 - s].mpAtStart)) : null);
  const results = [];
  for (const b of levels) for (let k = 0; k < (b ? 3 : 1); k++) {
    const field = baseField(), mineIds = new Map(field.filter(c => c.side === s).map(c => [c.id, c]));
    const plan = makePlan(G, s, b, R, persona, field, slots);
    let sc = 0, worst = 9;
    for (const f of scen) { const v = tryPlan(G, s, field, plan, f); sc += v; worst = Math.min(worst, v); }
    results.push({plan, field, sc: sc / scen.length, worst, cost: plan.cost});
  }
  // cheapest plan that wins every guess clearly; else the best-scoring plan
  const TH = S.aiTh ?? 1.6;
  const good = results.filter(x => x.worst > TH).sort((a, b) => a.cost - b.cost || b.sc - a.sc);
  let pick = good.length ? good[0] : results.sort((a, b) => b.sc - a.sc || a.cost - b.cost)[0];
  // then try small changes to the chosen plan: move a new card, or swap it for another unit
  for (let it = 0; it < (S.aiIters ?? 25) && pick.plan.cards.length; it++) {
    const field = baseField(), plan = {cards: pick.plan.cards.map(cloneCard), ups: [], cost: 0};
    const k = plan.cards[Math.floor(R() * plan.cards.length)];
    if (R() < 0.5) { const nc = k.c + (R() < 0.5 ? -1 : 1) * (1 + Math.floor(R() * 3)); if (nc < 0 || nc >= FIELD.W || plan.cards.some(o => o.c === nc && o.r === k.r) || G.cards.some(o => o.c === nc && o.r === k.r)) continue; k.c = nc; }
    else { const t = UNIT_ORDER[Math.floor(R() * UNIT_ORDER.length)]; k.t = t; k.ups = []; k.upSpent = 0; }
    // keep old-card upgrades from the chosen plan
    const keep = pick.plan.ups.filter(([c]) => c.id > 0);
    for (const [c, id] of keep) { const f = field.find(x => x.id === c.id); const u = c.ups.find(x => x.id === id); if (f && u) { f.ups.push(u); f.upSpent = (f.upSpent || 0) + u.cost; plan.ups.push([f, id]); } }
    plan.cost = plan.cards.reduce((a, c) => a + price(S, c.t) + (c.upSpent || 0), 0) + keep.reduce((a, [c, id]) => a + c.ups.find(x => x.id === id).cost, 0);
    if (plan.cost > cap) continue;
    let sc = 0, worst = 9;
    for (const f of scen) { const v = tryPlan(G, s, field, plan, f); sc += v; worst = Math.min(worst, v); }
    sc /= scen.length;
    const better = pick.worst > TH ? (worst > TH && plan.cost < pick.cost) || (worst > TH && plan.cost === pick.cost && sc > pick.sc) : sc > pick.sc || worst > TH;
    if (better) pick = {plan, field, sc, worst, cost: plan.cost};
  }
  return pick;
}
function aiDeploy(G, s, seed, persona) {
  if (G.S.aiLevel === 0) return aiDeploySimple(G, s, seed, persona);
  const best = smartPlan(G, s, seed, persona);
  if (!best) return;
  for (const k of best.plan.cards) {
    const card = place(G, s, k.t, k.c, k.r);
    if (card) for (const u of k.ups) buyUpgrade(G, s, card, u.id);
  }
  for (const [k, id] of best.plan.ups) {
    if (k.id < 0) continue;   // new cards handled above
    const real = G.cards.find(c => c.id === k.id);
    if (real) buyUpgrade(G, s, real, id);
  }
  G.sides[s].aiGuess = best.sc;   // remembered for the retreat decision
}
// after losing a round: fight on only if some affordable plan beats what it can see
function aiRetreats(G, s) {
  if (G.S.aiLevel === 0) return aiRetreatsSimple(G, s);
  if (G.sides[s].mp < cheapestUnit(G.S)) return true;
  const sd = G.sides[s], S = G.S, R = rng(G.round * 31 + s);
  const field = visibleField(G, s), slots = slotsFor(S, sd.mp);
  let best = null;
  for (let k = 0; k < 6; k++) {
    const f = visibleField(G, s), plan = makePlan(G, s, sd.mp, R, 'normal', f, slots);
    const v = tryPlan(G, s, f, plan, null);
    if (v > 1 && (!best || plan.cost < best.cost)) best = plan;
  }
  // retreat when no plan wins, or winning would use up most of what's left
  return !best || best.cost > sd.mp * 0.7;
}

