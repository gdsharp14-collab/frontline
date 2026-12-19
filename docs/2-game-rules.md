# Warsea Conquest — Game Rules

*Last updated: December 19, 2026 · Matches game version **v0.12.0***

This file describes the game as it's actually built, plus ideas that aren't built yet (section 12).

---

## 1. The basics
- **3 factions:** Red, Blue and Green. Any seat can be played by the computer.
- **50 turns.** Everyone plans orders at the same time, then the turn plays out for everyone together.
- **Armies are counted in MP** (manpower). Since v0.12.0 there are no armies to move: your MP sit in your **fronts** (section 4).
- **Winning:** most **cities** held after turn 50, or the last faction left. Ties stay ties.
- **Elimination:** lose your ★ capital and you're out. Your regions become neutral and your fronts disband.

## 2. The map
One map: **the Earth** (since v0.8.0; the hex maps are gone). It's our own division of the world, not a copy of the Risk board, drawn from real country shapes with Europe a little enlarged so it's readable on a phone.

- **30 provinces** (since v0.11.0; it was 41), each split into **2–3 regions**: **80 regions** in all. Thick black lines are province borders, thin lines are region borders.
- **30 cities, exactly one in every province:** **★ capitals** (one per faction), **large cities** (●) and **small cities** (•). A region is named after its city if it has one.
- **The 21 neutral provinces and their cities:** Canada & Alaska (Vancouver), Mexico & Caribbean (Mexico City), Andes (Bogotá), Brazil (São Paulo), Southern Cone (Buenos Aires), Nordic, with Greenland and Iceland (Stockholm), Iberia (Madrid), Mediterranean (Rome), Russia (Moscow), North Africa (Cairo), West Africa (Lagos), East Africa (Nairobi), Southern Africa (Johannesburg), Middle East (Istanbul), Persia & Central Asia (Tehran), Siberia (Novosibirsk), Inner Asia (Ulaanbaatar), Japan (Tokyo), India (Delhi), Southeast Asia (Jakarta), Australasia (Sydney).
- **Sea links** (lines of white dots) join land across the water, like Alaska to Kamchatka, Iceland to Greenland, Brazil to West Africa or Australia to New Zealand. A sea link works exactly like a border between two regions. The Alaska–Kamchatka link runs off both edges of the map.
- **Starting positions:**

| Faction | Home provinces | Cities |
|---|---|---|
| **Red** | Eastern US, Western US, Eastern Canada | ★ New York, Los Angeles (large), Toronto (small) |
| **Blue** | Western Europe, British Isles, Central Europe | ★ Paris, London (large), Berlin (small) |
| **Green** | Northern China, Southern China, Korea | ★ Beijing, Shanghai (large), Seoul (small) |

- Everything else starts **neutral** (grey). **Neutral cities have a garrison** (since v0.9.0): **200–350 MP in a small city, 300–500 MP in a large one**, bigger the further the city is from every faction's ★ capital (in steps of 50), so each faction's nearest cities are the easiest. Garrisons defend but never move or grow. Neutral land without a city is empty.
- **Garrisons now** (v0.11.0): Madrid, Novosibirsk and Ulaanbaatar 200; Bogotá 250; São Paulo, Buenos Aires and Nairobi 300; Vancouver, Mexico City, Rome, Stockholm, Moscow, Tokyo and Delhi 350; Cairo, Lagos, Johannesburg, Istanbul, Tehran and Jakarta 400; Sydney 450.
- **Balance** (120 computer-only games, v0.12.0 with fronts and the updated computer player): Red 47%, Blue 32%, Green 21% of wins. Green is knocked out in about 1 game in 4, Blue about 1 in 8. Red's edge comes from the New York start: the Americas connect to the rest of the world only through Greenland, Alaska and Brazil.

## 3. Setting up
- Before turn 1, each faction places **300 MP** on its starting fronts (section 4), 50 MP a tap (− / + on the Fronts row). MP not placed are split evenly between your fronts.
- Everyone places at the same time; turn 1 starts when all have submitted.
- **Starting fronts:** Red 3 (Canada & Alaska, Mexico & Caribbean, Nordic), Blue 4 (Nordic, Iberia, Mediterranean, Russia), Green 5 (Inner Asia, Siberia, India, Southeast Asia, Japan).

## 4. Fronts
*(Since v0.12.0, replacing armies that move. Inspired by Hearts of Iron.)*
- **A front** is your border with **one neighbour** along one connected stretch of land: a rival faction, or **one neutral province**. If you border the same neighbour in two separate places, those are two fronts (the second is named after its first region). Sea links count as borders.
- **Each front has one pool of MP.** All your MP are in your fronts' pools; there are no army tokens and nothing to move by hand.
- **Fronts are redrawn by themselves** whenever land changes hands, and the log says what happened:
  - a **new** front starts with 0 MP;
  - fronts that **join up** add their pools together;
  - a front that **splits** shares its pool out by the number of regions in each piece;
  - a front that **disappears** hands its pool to the front that took over most of its regions (or the nearest one).
- **On screen:** each front is a thick line in your colour along the border (dotted where the land only touches across water), with its MP on a round token. An orange outline means a front against another faction has under 100 MP. Tap a front's token (or the Fronts row in the panel) to see its pool, which cities feed it and how much, its battles and what it faces. Picking a front or one of your cities also draws **supply lines**: moving dashes from each city to the front along the route through your land. Other factions' fronts are drawn the same way in their colour, when you can see them (section 8).

## 5. Orders
Each turn you can give these orders, all at the same time as everyone else:
- **⚔ Attack** a region next to one of your fronts that belongs to another faction or has a neutral garrison: tap the region, then ⚔ Attack. **Each new attack needs 100 MP in that front's pool** (two attacks from one front need 200, and so on). The order screen marks attacks that won't start with ⚠. The battle (section 6) starts this turn and fights its first round next turn.
- **➜ Advance** into an empty neutral region (no city, so no garrison) next to a front. **One advance per front per turn**, no MP needed, no fight.
- **↔ Transfer** MP from one front to another: tap the front, then ↔ Transfer. They leave at the start of the turn (so they can't defend the old front this turn) and arrive at the end of it, **losing 10% for each region crossed** through your land (at most 50%).
- **Production split** for each city (section 9).
- **↩ Retreat** from a battle (section 6).
- Submit whenever you're ready. You can **Edit my orders** until everyone else has submitted.

## 6. How a turn plays out
1. **Production splits** you changed take effect.
2. **Retreats** from battles.
3. **Transfers** leave their fronts.
4. **Advances** into empty land. If two factions advance into the same region, the bigger front gets it.
5. **New attacks.** Only two sides fight in a region: if two factions attack the same region, the bigger front attacks, and nobody can attack a region where two others are already fighting. **If the defending faction's front there has under 100 MP, the region falls without a fight**, except a ★ capital, which fights with whatever it has.
6. **Battles:** every battle that was already going fights one round (section 7).
7. **End of turn:** transfers arrive, cities send their MP to the fronts (section 9), and fronts cut off from every city lose MP (section 10). Fronts are redrawn after steps 5 and 6.
8. Everyone gets a turn summary and a step-by-step replay.

## 7. Battles
Since v0.10.0, battles are fought on a battlefield in rounds, with **morale** deciding who wins (the battle tester v0.12 rules). Since v0.12.0 they're fed by fronts.

- **Who fights:** the attacking front against the defending faction's front that includes the region (or the neutral garrison).
- **Your front's pool is your reserve**, shared by every battle on that front. MP that reach the front during the battle join the reserve.
- **One round per turn.** A new battle fights its first round the turn after it starts. Each turn, open the battle (⚔ in the orders panel, or Open battle on the region) and place units in your half of the field. Units stay on the field for later rounds; you can add more and buy upgrades for them. **You must place at least 15% of your field plus your share of the pool each round** (your share is the pool divided by the front's battles); if you don't, the computer tops it up. There is no maximum.
- **Morale:** each side starts with **100 morale**. Each round puts **20 + 5 × round** morale at stake (25, 30, 35…). It's split between the sides by how much of its field each lost that round: your part = stake × your share lost ÷ (both shares added up). An empty field counts as 100% lost; if neither side lost anything, it's split evenly. Units destroyed in a round come back for the next one: only morale is lost during a battle.
- **Winning:** a side at **0 morale** breaks. The winner holds or takes the region. **Each side's field goes back to its front × its morale left**, so the loser's field is lost (its pool is untouched). A losing neutral garrison is destroyed.
- **Blitzkrieg:** if both sides reach 0 in the same round, one last round is fought next turn with no minimum and no stake: whoever wins that round wins the battle and keeps 1 MP of its field; the loser keeps none. If nobody wins it, the side that lost the smaller share wins.
- **Retreat:** instead of fighting the next round, choose **↩ Retreat** in the battle screen or on the region. Your field × your morale go back to your front, and the other side keeps the region.
- **On the map**, each battle has a badge showing, for each side (attacker on top), the MP on the battlefield and its morale; tap it to open the battle.
- **On the order screen**, battles that need units are outlined in gold, and **Next ▶** opens them. **In the turn replay**, the battle step has a ▶ button for each battle you can see, which plays that round.
- **Computer factions and neutral garrisons** place their units with the battle tester's simple computer player, and retreat when they're doing worse and their morale is 40 or less (never from their own ★ capital).

## 8. Fog of war
- **What you can see:** every region you own and every region next to your land.
- **Fronts you can see:** your own, other factions' fronts that face you, and any front that touches a region you can see. Other fronts and their MP are hidden.
- **Regions out of sight are shaded darker.** The map and who owns each region are always visible, and so are neutral garrisons.
- **Hidden in fog:** battles between other factions out of sight. Your own battles are always shown.
- **Secret:** other players' production and MP totals (the menu shows "?").
- **Replay and war log** only show what you saw.
- **Computer players** see only what a human in their seat would see.
- **Watchers** (on the game link without a seat) see no fronts until the game ends. **When the game is over**, or once all your seats are out, you see everything.
- **How hidden it is:** the game just doesn't draw what you shouldn't see. The whole game is still downloaded to every phone, so someone technical could dig it out.

## 9. Cities and production
*(Since v0.8.0. Money and recruiting are gone until city upgrades are designed.)*
- **Every city makes MP at the end of each turn:** **small city 10, large city 20, ★ capital 30.**
- **Province bonus:** hold every region of a province and its cities make **50% more** (15, 30, 45). Each faction starts holding all three of its home provinces, so it starts on **90 MP a turn**.
- **The MP go straight to your fronts.** Each city sends its MP to the fronts you choose, **split in 10% steps** (tap a city, then *Change where its MP go*, or use **🏙 Cities**).
- **Distance costs MP:** for every region the MP cross on the way through your own land, **10% is lost**, never more than 50% in all. A city in a region on the front itself loses nothing.
- **New and captured cities** send everything to their nearest front. If a front a city was sending to splits, its share follows the nearest piece; if it disappears or can't be reached, its share goes to the city's nearest front.
- **A city in a battle makes nothing that turn** (a battle at the start of the turn, or one there now).
- The turn summary says how much your cities made and how much reached the fronts.

## 10. Cut-off fronts
- A front that **none of your cities can reach through your own land** gets no new MP and **loses 20 MP a turn**.
- (Since v0.12.0 there's no supply for armies, because there are no armies; this replaces it.)

## 11. Computer players
- Pick **Opponents: 🤖 Computer** when creating a game, or use **☰ Menu → Computer plays open seats** in a friends game. A human can take a seat back with **Pick a seat → Take over**.
- **The computer player** (rewritten for fronts in v0.12.0) each turn: works out how big a threat each front faces from the enemy pools it can see, keeps at least 100 MP on every front against a faction, attacks regions it expects to win (with about 1.3× the defenders), advances into empty land, splits its cities' production toward the fronts that need it most (taking the distance loss into account), and moves spare MP from quiet fronts to threatened ones. It leans on a faction that is 2 or more cities ahead of everyone, goes easy on one that is 2 or more behind another rival, and keeps more MP on the front holding its own ★ capital.
- It plans only with what it can see.
- In battles it uses the battle tester's **simple** computer player (the smart one is too slow for whole games).

---

## 12. Ideas not built yet
From my original design. To be reviewed; some may be dropped.

- **City upgrades:** buy upgrades that raise a city's production (agreed in principle Dec 18; what pays for them is to be discussed).
- **Naval units:** battleships (blockade ports), submarines (attack sea routes), aircraft carriers.
- **Air power:** airfields; fighters, bombers and close air support.
- **Guerrillas and secret police.**
- **Fog of war, true secrecy:** fog is built (section 8) but only hides things on screen. Hiding them properly would need code on a server (Firebase Cloud Functions, which need the paid Blaze plan with a payment method on file).
- **Recon:** different sight ranges for different units, or technology that improves sight.
- **Technology:** research.
- **"Your turn" notifications.**

## 13. Open decisions
See "Open questions for future stages" in the project outline, which also explains why each current rule was chosen.
