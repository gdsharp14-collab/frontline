# Warsea Conquest — Changelog

*Last updated: December 18, 2026 (v0.9.0 built)*

## Waiting for next build
Agreed changes go here until I say "build". Each one is cleared once it's built.

Nothing waiting. (Stage 3 of the Earth map was built in v0.9.0.)

## Versions
Newest first. "GitHub" is the saved version on GitHub; the live game always shows the newest one there.

| Version | Date | What changed | GitHub |
|---|---|---|---|
| **v0.9.0** | Dec 18, 2026 | **Attacking needs 100 MP, and auto-retreat** (Earth map stage 3). Entering any region you don't own takes 100 MP arriving together. Before each battle round, a side under 10 MP or under 1/5 of its enemy pulls back 1 region without a fight (lost if it can't; neutral garrisons surrender; ★ capital defenders always fight). The share is a setting when creating a game. Games started in v0.8.0 keep working. See details below | PR 3 ← **live once merged** |
| v0.8.0 | Dec 18, 2026 | **The Earth map.** One map of the world replaces the hex maps: 41 provinces split into 128 regions, 72 cities, sea links. Armies counted in MP (1 old army = 10 MP); 300 MP to start; 1 region per turn. Cities make MP each turn (small 10, large 20, ★ capital 30; +50% for holding a whole province) instead of money and recruiting. Rally points with a path you draw. Neutral cities have garrisons. Most cities wins. Encirclement dropped. Old games can't be opened. See details below | `e7eede9` (merged as `45cb44b`) |
| **v0.7.0** | Nov 25, 2026 | **Supply.** Armies that can't trace a path through their own land or sea lanes (no enemy armies in the way) to a capital they hold lose armies each turn: −1 if joined only to a capital cut off from the ★ capital, −2 if joined to no capital. This makes sieges work. No recruiting at capitals in battle. Orange 🍂 marks warn of armies out of supply. New games only. See details below | `06b826d` |
| v0.6.0 | Nov 18, 2026 | **Fog of war.** You see your land, the hexes next to it, and 2 hexes round your armies; the rest is shaded and enemy armies there are hidden. Faded ~ markers show armies you lost sight of, for one turn. Others' money, recruits and army totals are secret; replays and the log show only what you saw. Computer players see only what they would see. Display-only. See details below | `174feed` |
| v0.5.0 | Nov 18, 2026 | **Map-making.** Sea lanes (cross freely, never owned, meeting battles at sea). Three named maps chosen for balance from 179 candidates × 200 computer games: **Symmetric**, **Archipelago** and **Continental**; plus 🎲 Random maps in seven styles. Computer player v2. See details below | `34acfd1` |
| **v0.4.0** ✓ | Nov 12, 2026 | **Milestone: first confirmed playable version** (played Nov 14). **Simplified, Risk-style rules.** One army type with Risk dice battles (3 rounds per turn; defended, meeting, border and three-way battles; retreats). No terrain. Money only ($1 per hex, $2 per capital, $5 own capital; armies $10, recruited at any capital). No supply lines, no ports, no order limit (every army can move; up to 3 hexes through own land, entering new land ends the move). 10 starting armies placed in the home country. New maps: inland lakes, mountain clumps, equal starting land, small countries as a buffer. New order screen (army counters, gold outlines, Next ▶, splitting). See details below | `5a73f91` |
| v0.3.1 | Nov 1, 2026 | Hit points ×4 so battles last longer | Never released; replaced by v0.4.0 |
| v0.3.0 | Nov 1, 2026 | **Stage 3, economy:** four currencies, factories and resource hexes, supply paths over land and between ports, building units, computer players that build | `031a6b9` |
| v0.2.0 | Nov 1, 2026 | **Stage 2, combat:** contact, battles across steps, strength and hit points, terrain bonuses, retreat, head-on collisions, HP bars, battle replays | `d08e2a7` |
| v0.1.2 | Nov 1, 2026 | 6 neutral countries; computer opponents for solo testing | `889588a`, re-uploaded as `4f18d8b` |
| v0.1.1 | Nov 1, 2026 | Stage 1 update (exact changes not recorded) | `e34c7b6` |
| v0.1.0 | Nov 1, 2026 | **Stage 1, map and movement:** random hex map, terrain, simultaneous orders, replay, hex control, encirclement, capital capture, 50 turns. Renamed to Warsea Conquest | `3cda967` |
| v0.0 | Oct 31, 2026 | "Frontline", the original Risk-style prototype with online play | `27b0fa1` |

## v0.9.0 details
**Agreed design (Dec 18)** — stage 3 of the strategic map (Greg asked for it to be built now, ahead of testing the battle-round redesign):
- **Attacking needs 100 MP:** at least 100 MP to start a battle or to enter **any** region you don't own, empty or not, so small raiders can't slip behind your lines. Groups arriving together count together.
- **Auto-retreat:** the smaller side retreats automatically, without a battle, if it has under 10 MP **or** under a fifth of its enemy's MP. The fraction is a setting. With nowhere to retreat to, it's destroyed.

**Decisions Claude made while building** (tell me if any should change):
- **★ Capital defenders never auto-retreat.** Without this, a faction could be knocked out with no battle at all: in computer games, 19 of the first 60 eliminations happened that way. With it they fight to the end with dice, as before.
- **Joining your own armies already in a battle is always allowed**, even under 100 MP: the rule is about starting fights and raiding, not about reinforcing one.
- **Too-small moves don't happen:** the MP stay where they were. The order screen marks them ⚠ with a warning, and the log tells you afterwards.
- **Auto-retreat is checked before every battle round**, not only at the start, so a side worn down below the line mid-battle pulls back too.
- **Where they go:** 1 region into your own land with no enemy armies, preferring a region with your armies, then a city, then one nearer your ★ capital.
- **Neutral garrisons surrender** (they can't retreat anywhere), so a big enough attack takes a neutral city with no losses.
- **Three-way battles:** each side is compared with the biggest enemy in the region. **Border battles:** the much smaller side breaks off the clash and stays put.
- **The setting:** 1/10, 1/5 (normal), 1/4 or 1/3, chosen on the New game screen. Games created in v0.8.0 use 1/5.
- **The computer player** only sends 100 MP or more into land it doesn't own.

**Balance changed a lot** (300 computer-only games): **Red 80%, Blue 15%, Green 6%** (was 33 / 41 / 26), and Blue is now eliminated in about 1 game in 3 (was 1 in 9), almost always by Red. Testing each rule on its own: 100 MP alone gives about 45 / 40 / 15, auto-retreat alone about 65 / 28 / 7. The reason: auto-retreat rewards one big stack. Red's land only touches the rest of the world through a few sea links, so the computer gathers Red into a few huge stacks (1,000–2,000 MP), while Blue and Green are spread along many borders; every Blue stack under a fifth of a Red one gives way without a fight. The dice cap (3 dice per side, however big the army) used to slow big stacks down; auto-retreat removes that. Changing the share doesn't fix it (1/10: Red 69%; 1/3: Red 67%). These are computer-only games, so people may play it differently; fixing it would mean map or computer-player changes.

**Testing:** 300 computer-only games with no errors (`tools/earthmap/balance.js`); a phone-sized browser run (picking the setting, a too-small move showing the ⚠ warning and staying put, the replay step for auto-retreats, the rules in the menu, and a full game finished by the computer).

## v0.8.0 details
**Agreed design (Dec 18)** — stages 1 and 2 of the strategic map:
- **Earth map replaces the hex maps** (the three named maps and 🎲 Random are gone). Our own provinces drawn from real geography, not a copy of the Risk board, each split into 2–4 regions, with Europe enlarged.
- **Sea links** between continents work like a border.
- **Three home areas**, 3 provinces each with a capital, a large city and a small city, tuned with computer games.
- **Everything shown in MP;** production and splits can be any number. **300 MP** to place at the start.
- **Movement: 1 region per turn,** even through your own land (my call; faster movement can come later as an upgrade).
- **Cities make MP automatically:** small 10, large 20, ★ capital 30. **Province bonus:** hold every region of a province and its cities make 50% more. Money and recruiting are gone until upgrades are designed.
- **Neutral cities have a garrison** (50 MP small, 100 MP large) that must be beaten. Neutral land without a city is empty.
- **Rally points:** tap a city, draw a path through your own regions; each turn's new MP walk it and join whatever is at the rally point. They never attack: if an enemy is in the way they wait in the last safe region.
- **Most cities at turn 50 wins** (my call). Kept: 3 factions, 50 turns, simultaneous turns, fog of war, supply (to any city you hold), ★ capital elimination. **Dropped:** encirclement.

**Decisions Claude made while building** (tell me if any should change):
- **41 provinces, 128 regions, 72 cities** (the plan said about 36–40 and 100–120). Regions without a city are named after the area (Quebec, Patagonia, Siberian Arctic…).
- **Cities moved for balance.** The first try gave Red 0% of wins: the Americas had far fewer cities within reach than Europe or Asia. Monterrey, Guatemala City, La Paz, Brasília and Edmonton became cities; Krasnoyarsk, Yakutsk, Lhasa, Almaty, Ürümqi, Singapore, Reykjavík, Minsk, Tripoli, Casablanca, Osaka and Lahore became plain regions; Kolkata and Madrid became small cities.
- **Balance now** (600 computer-only games): **Red 33%, Blue 41%, Green 26%.** Blue (Europe) is eliminated in about 1 game in 9. The first battle between two factions comes around turn 30 in those games; the computer spends the early game taking neutral land. That's later than I'd like: if it drags with people too, the options are starts closer together, more turns, or faster movement.
- **Starting production is 90 MP a turn, not 60:** each faction starts holding its three home provinces whole, so the province bonus applies from turn 1.
- **Dice in MP:** each die stands for up to 10 MP (one die per 10 MP, rounded up, up to 3 or 2 as before), and each lost roll costs 10 MP. This keeps the old dice battles working until the battle-round redesign replaces them.
- **Attrition is one level now:** −20 MP a turn for armies that can't reach any city you hold (the old −2 armies). The "cut off from the ★ capital" level went, since supply now runs to any city.
- **Fog:** armies see the regions next to them (was 2 hexes), since regions are much bigger than hexes.
- **Placing:** each tap adds 50 MP.
- **A city in a battle makes nothing that turn** (the old "no recruiting at a capital in battle" rule).
- **Rally changes take effect with your orders.** MP walking a path don't count as waiting for orders; if you order MP out of a region, the ones not on the move go first.
- **Neutral garrisons** are always visible, always defend (2 dice, win ties) and never grow back.
- **Score bar shows cities** (🏙) instead of land. The menu lists every province with its cities' owners.
- **Opening view:** the map opens on your own land; ⤢ switches between the whole world and your land. Province names show at middle zoom, region names when zoomed in.
- **The computer player** plans in steps of 10 MP, doesn't use rally points (it moves new MP itself) and still doesn't plan around supply.
- **Old games can't be opened:** saved games from v0.7.0 and before show a message asking you to start a new game.
- **The map is made by a tool** in `tools/earthmap/` from Natural Earth country shapes (public domain), so provinces, cities and sea links can be changed and the map rebuilt.

**Testing:** 600 computer-only games with no errors; 60 more where Red sets rally paths from every city each turn, checking that MP on the move never exceed their stack; and a phone-sized browser run (placing, moving, setting a rally point, replay, menu, cities list, and a full game finished by the computer).

## v0.7.0 details
**Agreed design (Nov 18):**
**Recruiting**
- **No recruiting at a capital where a battle is going on.** In the Recruit screen, a capital in battle at the start of the turn is greyed out.
- Border battles count: a capital whose armies are in a border battle is also blocked.
- If enemy armies move in during the turn and a battle starts there, the queued armies aren't recruited and the money is kept. (Before v0.7.0 they appeared and joined the battle.)

**Attrition** (revised the same day)
Each turn, every army checks whether it can trace a path through its own territory:
- **To the ★ faction capital** (directly, or through a country capital you hold that connects to it): **no attrition.**
- **Only to a country capital you hold that is itself cut off from the ★ capital:** **loses 1 per turn.** For example, a besieged capital's garrison, or armies in the pocket around it.
- **To no capital you hold at all:** **loses 2 per turn.**
- *Details (Claude's suggestions, confirmed Nov 18):*
  - **Sea lanes count as part of the path** if no enemy armies are on them, so armies across the water from a capital they hold aren't cut off.
  - **Enemy armies block the path**, even on your own land. That's what lets a siege cut a capital off.
  - **The army's own hex doesn't need to be yours.** An army attacking into enemy or neutral land is supplied if it can trace a path from there.
  - **Checked at the end of the turn**, after battles and encirclement, before new armies appear. Losses are per hex, so a group of 1 or 2 can be wiped out.
  - Shown in the replay and the war log; with fog, other players only see it where they have vision.
  - **The ★ capital itself is always in supply**, so armies besieged there never suffer attrition.

**Decisions Claude made while building** (tell me if any should change):
- **Only new games have attrition.** Games started before v0.7.0 carry on without it (it could suddenly wipe out armies in a game already under way). The recruiting rule applies to all games.
- **Warnings on the map:** during your turn, your armies that would suffer attrition if the turn ended now show an orange **🍂−1** or **🍂−2** below their token, and tapping the hex says whether they're in supply. With fog, this only counts enemy armies you can see, so a hidden army can still cut you off.
- **In the replay,** attrition appears in the last step ("End of turn"), with losses marked on the map like battle losses. The war log has a 🍂 line per faction.
- **If a recruit is blocked by a battle,** the recruiting player gets a war-log line saying so (others don't see it).
- **When attrition removes the last defenders** from a hex with enemy armies in it, the enemy takes the hex at once.
- **The computer player** won't recruit at capitals in battle, but it doesn't plan around supply yet.

**Balance check** (computer player v2 with fog, 400 games per map, wins Red · Blue · Green):

| Map | v0.6.0 | Recruiting rule only | v0.7.0 (both rules) |
|---|---|---|---|
| Symmetric | 33% · 32% · 36% | 33% · 35% · 33% | 34% · 34% · 32% |
| Archipelago | 26% · 51% · 23% | 24% · 43% · 34% | 15% · 45% · 40% |
| Continental | 37% · 24% · 39% | 46% · 23% · 31% | **62%** · 14% · 24% (a second run: 65% · 13% · 23%) |

- **Games are more decisive:** eliminations per game rose from about 1 to 1.9 on Continental and from 1.5 to 1.7 on Archipelago, and those games end around turn 39 instead of 43–47. Symmetric is still fair and still almost never sees an elimination.
- **Attrition costs about 60–65 armies per game** (all three factions together). Most of it is armies on their own land after the war splits a faction's territory in two: the part without the ★ capital wears down at −1 a turn. The computer player doesn't try to reconnect its land or avoid being cut off, which probably exaggerates the effect.
- **Continental now favours Red strongly** and Archipelago is bad for Red. The maps weren't changed in this build.

**Testing:** 17 rule checks, 8 sea-lane checks and 19 fog checks still pass (the older rule checks switch attrition off, since they place armies far from any capital). 23 new checks: in supply via the ★ capital; −2 when cut off from everything (a group of 2 wiped out); −1 in a pocket round a cut-off capital; a siege cutting a capital off with an enemy army on the path; the ★ capital always supplied; attackers supplied from the hex behind; supply across sea lanes and blocked by enemy armies on them; a starved-out hex changing hands; no attrition in old games; recruiting blocked by a battle at the start of the turn, or one that starts during it, with the money kept; 9 full computer games. In the browser: the Recruit screen greying out a capital in battle, the 🍂 warning on the map and in the hex info, attrition in the turn summary and replay; the fog tests, the three-phone friends game and an old game opening all still pass. Not yet played on real phones.

## v0.6.0 details
**Agreed design (Nov 18):**
- **Display-only fog.** The game doesn't draw what you shouldn't see. The full game is still downloaded to every phone, so someone technical could dig it out; that's accepted for now. True server-side secrecy (Firebase Cloud Functions, needs the Blaze plan) stays a possible later upgrade.
- **What you can see:** every hex you own, every hex next to your land, and every hex within 2 hexes of any of your armies (including armies on sea lanes).
- **Map and ownership stay visible** everywhere. Hexes you can't currently see are shaded darker so you can tell them apart.
- **Hidden in fog:** enemy armies, other players' money, recruits (unless placed on a capital you can see), and battles between other factions out of your sight. Your own battles are always shown. The replay and war log only show what you saw. Other players' army totals show "?".
- **Last-seen markers:** if an enemy army was on a hex and you lose sight of that hex, a faded marker with the size you last saw stays there for one turn, then disappears. No marker is left if you saw the army move away, and an army that moves from a hex you can see into fog leaves no marker anywhere.
- **Moving into fog:** no new rule. Entering a hex with enemy armies still ends your move and starts a battle.
- **Computer player** only sees what a human in its seat would see, using the same last-seen rules.

**Decisions Claude made while building** (tell me if any should change):
- **Only new games have fog.** Games started before v0.6.0 carry on without it. There's no setting to switch fog off.
- **Watchers** on the game link without a seat see no armies. **When the game ends**, or once all of your seats on a phone are out, everything is shown.
- The darker shading covers every hex out of sight, sea and lakes included.
- **A marker shows the last thing you saw on that hex.** If you lose sight of a hex while enemy armies are still on it, the marker stays even if they move away later in the turn, because you didn't see them go.
- **Replay:** moves, collisions and losses show if you could see the hex just before or just after that step. Recruits show only where you can see them.
- **War log:** a battle line shows if you saw any of its hexes during the battle; recruiting lines show only to the recruiter. Encirclement, captured capitals and land totals stay public (ownership is visible anyway).
- **Tapping a hex** out of sight says "Out of sight" and, if there's a marker, who was last seen there.
- **Highlighted hexes** for a move only take account of armies you can see, so you can plan a move into a hex where hidden armies are waiting and bump into them.

**Balance check with fog** (computer player v2, 400 games per map, wins Red · Blue · Green):

| Map | Without fog | With fog |
|---|---|---|
| Symmetric | 37% · 32% · 31% | 33% · 32% · 36% |
| Archipelago | 40% · 25% · 36% | 26% · **51%** · 23% |
| Continental | 41% · 22% · 37% | 37% · 24% · 39% |

- **Archipelago tilts to Blue with fog.** Two more 300-game runs agreed (49% and 55% Blue). Green is knocked out in about 60% of games with fog, against 44% without. Armies arriving by sea lane now stay hidden until they're close, and Green's position is the most exposed to that. The version with long routes round the outside was no better with fog (Red 28% · Blue 52% · Green 21%). The map wasn't changed in this build.
- **Re-testing without fog, Continental and Archipelago came out less even** than the 200-game results they were picked on (35/29/37 and 35/29/36). Choosing the best few of 179 maps tends to pick some that were partly lucky.

**Testing:** 17 rule checks and 8 sea-lane checks still pass; 19 new fog checks (vision range, hidden armies, markers appearing and lasting one turn, no marker for armies seen leaving, log filtering, old games without fog, 9 full computer games with fog). In the browser: a 15-turn game against the computer where nothing out of sight was ever drawn (93 replay frames checked), markers, the out-of-sight info, "?" totals and the filtered log; a 9-turn friends game on three simulated phones (all agree, and each phone shows its own player's view); a v0.4.0 game still opens. Not yet played on real phones.

## v0.5.0 details
**Named maps (my choice, Nov 18):** shortlist maps #4, #5 and #6, named **Symmetric**, **Archipelago** and **Continental**.
- Symmetric: Red 35% · Blue 35% · Green 30% wins over 200 computer games, but only 0.04 eliminations per game, so games are usually decided by land after turn 50.
- Archipelago: 35% · 29% · 36%. **Note:** the shortlist picture of this map wrongly showed long routes round the outside; the tested (and built) map doesn't have them. The pictured version came out less fair in 200 games (41% · 31% · 28%), so the tested version was built. Swapping is a one-line change.
- Continental: 35% · 29% · 37% (it was "Classic" style in the shortlist).

**Agreed design (Nov 16):**
**Sea lanes**
- Maps can be split into separate continents or islands, linked by **sea lanes**: specific chains of ocean hexes. The rest of the ocean stays impassable.
- **Moving:** sea-lane hexes don't stop movement. Armies cross them freely within the usual 3 hexes and stop only if they meet enemy armies. Landing on land you don't own still ends the move.
- **Never owned:** sea-lane hexes stay neutral and never count for income or victory.
- *Claude's suggestions, not objected to:* battles in a sea-lane hex are meeting battles (3 dice each, a tie costs both); armies may stay in a sea-lane hex to block it; sea lanes count as walls for encirclement. On the map, sea lanes are lighter blue with a dotted route.

**Layout styles** (sample maps reviewed Nov 16)
- **Classic** (as now), **Continents** (each faction on its own continent around a central neutral continent), **Archipelago** (every country its own island) and **Inland Sea** (land around a big central sea; kept as one option among the others, not a favourite). Continents and Archipelago use a larger grid.
- **Sea-lane routes prefer open water**, crossing seas rather than hugging coasts.
- **Varied lane lengths:** the shortest crossings join every landmass, plus a few longer lanes; lengths range from 1 to about 15 hexes. Lanes longer than 3 hexes take more than one turn to cross, so armies end their turn at sea.
- **Inland Sea:** a hub in the middle of the sea is joined by sea lanes to 6 landing points spread round the shore, so every landing point connects to every other.
- **Long-range routes round the outside of the map** between factions: **either all three pairs of factions get one, or none do**, for balance. Two methods, both kept for testing in the simulations:
  - **Method A, islands halfway:** a small neutral island (3–6 hexes, with its own $2 capital) out at sea, with a lane to it from each of the two factions.
  - **Method B, direct long lanes:** one long lane (5–15 hexes) straight from one faction's land to the other's. The only exception to "home countries never border an enemy"; the length is the barrier.
- **Mixing styles is fine:** e.g. half the map like Continents and half like Archipelago, or long routes round the outside added to Inland Sea maps.

**Balanced named maps**
- Pick **5 (or 6) named maps** that are fairly balanced between the three positions, chosen with a simulation tool: generate a few hundred candidate maps, play each many times with computer players, keep the ones where each position wins close to a third of the time, and I pick my favourites.
- **2 of the 5 can be three-way symmetrical**, if testing shows they're balanced enough.
- **Random maps stay** as an option alongside the named maps.
- **Order of work:** (1) sea lanes and layout styles, with sample maps to review; (2) a modest computer-player upgrade (using sea lanes, holding chokepoints, gathering bigger attacks), tested by playing the new bot against the old one; (3) the simulation tool and map selection.

**How it was made:**
Work in progress is saved on the GitHub branch **`v0.5-dev`** (folder `dev/`), separate from the live game.
- **Step 1 done (Nov 16):** sea lanes and layout styles in a development copy of the map generator; sample maps reviewed.
- **Step 2 done (Nov 16): computer player v2.** It plans each turn as a whole: it estimates where enemy armies could strike next turn, keeps enough armies on its capitals, pools armies from several stacks for attacks it expects to win, grabs land with single armies, crosses sea lanes, and marches spare armies toward the front over several turns.
  - **Against two copies of the old player:** v2 won **59%** of 150 games across five map styles (33% would mean no better), and lost its capital in only 2 of them.
  - **Three v2 players against each other:** games are decisive, with about one elimination per game and the winner holding 75–93% of the land at the end.
- **Claude's decision while building the sea-lane rules:** armies in a battle may also **retreat into an empty sea-lane hex** next to them, not only into their own land.
- **Step 3 (Nov 16): map simulations.** Added two more map types: **three-way symmetrical** (Symmetric, Symmetric Isles) and **Mixed** (some factions on one continent, others spread over islands). Played **200 computer-v2 games on each of 179 candidate maps** (about 36,000 games).
  - **Fixing the measurement:** a first run showed even symmetrical maps (three identical positions) coming out as unfair as 9% / 86% / 6%. The cause was the computer player always breaking ties the same way, which favours one seat on a given map. Claude made it vary its choices from game to game; after that, symmetrical maps came out at **34% / 33% / 33%** overall, with typical gaps of 4–6% per map (normal luck for 200 games). All results below use the corrected method.
  - **Finding: random maps are usually unfair.** On a typical random map, one position wins about two thirds of the games (median gap from a third: about 33%). Only a few random maps per style came out within 8%. Symmetrical maps were fair almost every time (24 of 28).
  - **Shortlist:** the 11 most balanced maps, with pictures, are saved on the `v0.5-dev` branch in `dev/sim/shortlist/`. Caveat: balance is measured with computer players; people may find advantages they don't.

**Testing:** 17 rule checks and 8 sea-lane checks (all pass); 10 computer-only games on each named map; in the browser, the map picker, a sea-lane crossing, the replay and help screens, a v0.4.0 game still opening, and a 9-turn friends game on three simulated phones. Not yet played on real phones.

**Development files** (simulation tool, results, sample-map tools) stay on the GitHub branch `v0.5-dev` for future map work.

## v0.4.0 details
**Decisions Claude made while building** (tell me if any should change):
- Placement is a separate step before turn 1. Armies not placed go on the ★ capital.
- Everyone starts with $0; the first income arrives at the end of turn 1.
- Movement plays out step by step: every moving army takes its first hex at the same time, then its second, then its third. (The old "orders play out in the order entered" rule is gone.)
- An army also stops when it enters a hex with enemy armies, even one you own.
- A retreat must go to an adjacent hex you owned at the start of the turn, with no enemy armies in it.
- New armies appear on a capital you still hold at the end of the turn, even if enemy armies are in that hex (they join the battle).
- A captured enemy ★ capital is worth $2 to its new owner.
- Old saved games (v0.3.x) can't be opened; start a new game.
- The computer player was rewritten for the new rules.

**Testing:** 17 rule checks with rigged dice (ties, meeting and border battles, three-way battles, movement limits, splitting, retreats, income, recruiting, encirclement, elimination, placement); 40+ computer-only games to the end; a game against the computer and an 8-turn friends game on three simulated phones (all three phones ended with the same game). **Nov 14: played by me on the live site; it plays well and follows all the agreed rules.**

## Docs history
- **Nov 25, 2026:** v0.7.0 released (supply): game rules section 10 added (later sections renumbered), recruiting rule added, named-map balance updated; project outline updated.
- **Nov 18, 2026:** v0.6.0 released (fog of war): game rules section 8 added (later sections renumbered), named-map balance updated for fog; project outline updated.
- **Nov 18, 2026:** v0.5.0 released; game rules updated for maps, sea lanes and computer player v2; project outline updated.
- **Nov 14, 2026:** v0.4.0 recorded as the first milestone. Added "Progress so far", "Key decisions so far, and why" and "Open questions for future stages" to the project outline.
- **Nov 12, 2026:** reorganized into 3 docs (project outline, game rules, changelog). They replace `warsea-conquest-context.md` and both copies of `warsea-conquest-design-draft.md` (v1–v6.1). The older copies' differing hit-point numbers were resolved to what the game actually uses.
- **Nov 1, 2026:** design drafts v1–v6.1. v1 collected my ideas; v2–v3 added my answers to Claude's questions; v4–v6.1 recorded each stage as it was built.
