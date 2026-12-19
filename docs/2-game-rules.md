# Warsea Conquest — Game Rules

*Last updated: December 19, 2026 · Matches game version **v0.11.0***

This file describes the game as it's actually built, plus ideas that aren't built yet (section 12).

---

## 1. The basics
- **3 factions:** Red, Blue and Green. Any seat can be played by the computer.
- **50 turns.** Everyone plans orders at the same time, then the turn plays out for everyone together.
- **Armies are counted in MP** (manpower). One old "army" is 10 MP.
- **Winning:** most **cities** held after turn 50, or the last faction left. Ties stay ties.
- **Elimination:** lose your ★ capital and you're out. Your regions become neutral and your armies disband.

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
- **Balance** (200 computer-only games, v0.11.0 with morale battles): Red 55%, Blue 20%, Green 25% of wins. Blue is eliminated in about 1 game in 4, almost always by Red. Each faction ends with about 6–11 of the 30 cities, and the first battle between two factions comes around turn 30.

## 3. Setting up
- Before turn 1, each faction places **300 MP** anywhere in its three home provinces. Each tap on a region adds 50 MP. MP not placed go on the ★ capital.
- Everyone places at the same time; turn 1 starts when all have submitted.

## 4. Armies and orders
- There's **one kind of army**. All of a faction's MP in one region form one army, shown as a token with its MP.
- **Attacking needs 100 MP:** to move into a region that has another side's armies (a neutral garrison counts), at least **100 MP must arrive there in the same turn**. Groups coming from different regions add up. Smaller groups stay where they are (the order screen marks them ⚠, and the log tells you afterwards). **Empty regions can be entered with any number**, and joining your own armies already fighting in a region is always allowed.
- **No order limit:** every army can move every turn. Send any amount of MP somewhere (− / + change it by 10, ½ sends half, All sends everything); the rest stay. Your armies that end up in the same region merge.
- **Moving: 1 region per turn,** even through your own land. A sea link counts as a border.
- Armies with no orders stay put.
- Submit whenever you're ready. You can **Edit my orders** until everyone else has submitted.

**On screen:** armies waiting for orders have a gold outline. Tap one (or use **Next ▶**), choose how many MP to send, then tap a highlighted region. Planned moves show as arrows, with a dashed token where the armies will end up. Tap ✕ on an order to cancel it. Zoom in to see region names; the province names show at middle zoom. The ⤢ button switches between the whole world and your own land.

## 5. How a turn plays out
1. **Retreats** happen first.
2. **Movement:** every moving army (and new MP on a rally path) takes its step at the same time.
   - **Crossing paths:** if armies of different factions try to move into each other's regions at the same time, the smaller group is turned back and the bigger one carries on (since v0.10.0).
   - **Two sides per battle:** a faction can't move into a region where two other sides are already fighting.
   - A region with armies of only one side becomes theirs.
3. **Auto-retreats** for battles that just started, then **battles** (section 6): every battle that was already going fights one round.
4. **End of turn:** attrition for armies out of supply (section 10), then cities make new MP (section 9).
5. Everyone gets a turn summary and a step-by-step replay.

## 6. Battles
Since v0.10.0, battles are fought on a battlefield in rounds, with **morale** deciding who wins (the battle tester v0.12 rules). The dice are gone.

- **Starting a battle:** armies that end up in the same region as another side's armies start a battle. **Only two sides fight in a region.** If three sides would meet there in the same turn, the side that was there first (or else the owner, or else the biggest) and the biggest newcomer fight; the others pull back 1 region.
- **Auto-retreat** (since v0.9.0): when a battle **starts**, a side with **under 100 MP** there doesn't fight. It pulls back 1 region into a region it owns with no enemy armies (the game picks one with your armies or a city, nearest your ★ capital). With nowhere to go, it's lost. If both sides are under 100 MP, both pull back. **Neutral garrisons and the defenders of a ★ capital always fight.**
- **One round per turn.** A new battle fights its first round the turn after it starts. Each turn, open the battle (⚔ in the orders panel) and place units from your MP in your half of the field. Units stay on the field for later rounds; you can add more and buy upgrades for them. **You must place at least 15% of your armies' MP there each round** (or everything left); if you don't, the computer tops it up. There is no maximum. The MP you haven't placed is your **reserve**. Armies that move into the region join the reserve.
- **Morale:** each side starts with **100 morale**. Each round puts **20 + 5 × round** morale at stake (25, 30, 35…). It's split between the sides by how much of its field each lost that round: your part = stake × your share lost ÷ (both shares added up). An empty field counts as 100% lost; if neither side lost anything, it's split evenly. Units destroyed in a round come back for the next one: only morale is lost during a battle.
- **Winning:** a side at **0 morale** breaks. The winner holds the region. **Both sides take home their reserve plus the MP they placed (upgrades included) × their morale left**, so the loser keeps only its reserve. A losing faction pulls back 1 region with it (lost if there's nowhere to go); a losing neutral garrison is destroyed.
- **Blitzkrieg:** if both sides reach 0 in the same round, one last round is fought next turn with no minimum and no stake: whoever wins that round wins the battle, keeping its reserve + 1 MP; the loser keeps its reserve. If nobody wins it, the side that lost the smaller share wins.
- **Retreat:** instead of fighting the next round, give the armies a **retreat** order (1 region into a region you own with no enemy armies), from the map or with **↩ Retreat** in the battle screen. All your armies there leave together and take home your reserve plus your field × your morale. The other side holds the region.
- **On the order screen** (since v0.10.1), battles that need units are outlined in gold like armies waiting for orders, and **Next ▶** opens them once your armies have orders. **In the turn replay**, the battle step has a ▶ button for each battle you can see, which plays that round.
- **Computer factions and neutral garrisons** place their units with the battle tester's simple computer player, and retreat when they're doing worse and their morale is 40 or less.

## 7. Land
- A region with only your armies in it becomes yours. (Encirclement was dropped in v0.8.0.)

## 8. Fog of war
- **What you can see:** every region you own, every region next to your land, and every region next to one of your armies.
- **Regions out of sight are shaded darker.** The map and who owns each region are always visible, and so are neutral garrisons.
- **Hidden in fog:** enemy armies, and battles between other factions. Your own battles are always shown.
- **Secret:** other players' production and MP totals (the menu shows "?").
- **Replay and war log** only show what you saw.
- **Last-seen markers:** if enemy armies were in a region and you lose sight of it, a faded token like **~60** stays there showing what you last saw, **for one turn**.
- **Moving into fog:** entering a region with enemy armies still starts a battle, whether you could see them or not.
- **Computer players** see only what a human in their seat would see.
- **Watchers** (on the game link without a seat) see no armies until the game ends. **When the game is over**, or once all your seats are out, you see everything.
- **How hidden it is:** the game just doesn't draw what you shouldn't see. The whole game is still downloaded to every phone, so someone technical could dig it out.

## 9. Cities, production and rally points
*(Since v0.8.0. Money and recruiting are gone until city upgrades are designed.)*
- **Every city makes MP at the end of each turn,** in its own region: **small city 10, large city 20, ★ capital 30.**
- **Province bonus:** hold every region of a province and its cities make **50% more** (15, 30, 45). Each faction starts holding all three of its home provinces, so it starts on **90 MP a turn**.
- **A city in a battle makes nothing that turn** (a battle at the start of the turn, or one that starts during it).
- A captured city makes MP for its new owner from the end of that turn.
- **Rally points:** tap one of your cities and choose **🚩 Set rally point**, then tap your regions to draw the path; the game fills in the shortest route through your own land to each region you tap. Tap a region already on the path to cut it back there. **Save** keeps it; the change takes effect with your orders.
  - From then on, each turn's new MP from that city walk the path, **one region a turn**, and join whatever is at the rally point.
  - **They never attack.** If the next region on the path isn't yours, or has enemy armies in it, they wait where they are (the city shows a ⚠ warning) and carry on once the way is clear.
  - MP walking a path don't count as waiting for orders, but you can still give them other orders: moving MP out of a region takes from the ones that aren't on the move first.
  - If the city is captured, its rally point is gone and anything still walking stays where it is.
- **🏙 Cities** (on the order screen) lists your cities with what each makes and where it rallies.

## 10. Supply and attrition
At the end of every turn, each army checks whether it can trace a path through **its own regions** (with **no enemy armies in them**) to **any city its faction holds**. The army's own region doesn't have to be yours, so an army that has just attacked into new land is supplied if the region behind it is.
- **Cut off from every city: −20 MP per turn.**
- Losses are per region, so a small group can be wiped out. If attrition removes the last defenders from a region with enemy armies in it, the enemy takes it.
- **On screen:** your armies that would suffer if the turn ended now show an orange **🍂−20** below their token.

## 11. Computer players
- Pick **Opponents: 🤖 Computer** when creating a game, or use **☰ Menu → Computer plays open seats** in a friends game. A human can take a seat back with **Pick a seat → Take over**.
- **Computer player v2** plans each turn as a whole: it estimates where enemy armies could strike next turn, keeps guards on its cities, pools armies from several stacks into attacks it expects to win, grabs land, and marches spare armies toward the front over several turns. It plans in steps of 10 MP and varies its choices a little from game to game.
- It plans only with the armies it can see, plus its last-seen markers.
- It doesn't use rally points (it moves new MP by hand each turn), and it doesn't plan around supply.
- In battles it uses the battle tester's **simple** computer player (the smart one is too slow for whole games).

---

## 12. Ideas not built yet
From my original design. To be reviewed; some may be dropped.

- **City upgrades:** buy upgrades that raise a city's production (agreed in principle Dec 18; what pays for them is to be discussed).
- **Faster movement** as an upgrade (movement is 1 region a turn for now).
- **Naval units:** battleships (blockade ports), submarines (attack sea routes), aircraft carriers.
- **Air power:** airfields; fighters, bombers and close air support.
- **Guerrillas and secret police.**
- **Fog of war, true secrecy:** fog is built (section 8) but only hides things on screen. Hiding them properly would need code on a server (Firebase Cloud Functions, which need the paid Blaze plan with a payment method on file).
- **Recon:** different sight ranges for different units, or technology that improves sight.
- **Technology:** research.
- **"Your turn" notifications.**

## 13. Open decisions
See "Open questions for future stages" in the project outline, which also explains why each current rule was chosen.
