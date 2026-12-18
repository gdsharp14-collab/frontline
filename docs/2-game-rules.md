# Warsea Conquest — Game Rules

*Last updated: December 18, 2026 · Matches game version **v0.9.0***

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

- **41 provinces**, each split into **2–4 regions**: **128 regions** in all. Thick black lines are province borders, thin lines are region borders.
- **72 cities**, at least one in every province: **★ capitals** (one per faction), **large cities** (●) and **small cities** (•). A region is named after its city if it has one.
- **Sea links** (lines of white dots) join land across the water, like Alaska to Siberia, Iceland to Greenland, Brazil to West Africa or Australia to New Zealand. A sea link works exactly like a border between two regions. The Alaska–Siberia link runs off both edges of the map.
- **Starting positions:**

| Faction | Home provinces | Cities |
|---|---|---|
| **Red** | Eastern US, Western US, Eastern Canada | ★ New York, Los Angeles (large), Toronto (small) |
| **Blue** | Western Europe, British Isles, Central Europe | ★ Paris, London (large), Berlin (small) |
| **Green** | Northern China, Southern China, Korea | ★ Beijing, Shanghai (large), Seoul (small) |

- Everything else starts **neutral** (grey). **Neutral cities have a garrison:** 50 MP in a small city, 100 MP in a large one. Garrisons defend but never move or grow. Neutral land without a city is empty.
- **Balance** (300 computer-only games, v0.9.0): **Red 80%, Blue 15%, Green 6%** of wins, and Blue is eliminated in about 1 game in 3. Before the v0.9.0 rules (100 MP to attack, auto-retreat) it was Red 33%, Blue 41%, Green 26%. In those games the first battle between two factions comes around turn 29; most of the early game is taking neutral land.

## 3. Setting up
- Before turn 1, each faction places **300 MP** anywhere in its three home provinces. Each tap on a region adds 50 MP. MP not placed go on the ★ capital.
- Everyone places at the same time; turn 1 starts when all have submitted.

## 4. Armies and orders
- There's **one kind of army**. All of a faction's MP in one region form one army, shown as a token with its MP.
- **Attacking needs 100 MP:** to enter any region you don't own, empty or not, at least **100 MP must arrive there in the same turn**. Groups coming from different regions add up. Smaller groups stay where they are (the order screen marks them ⚠, and the log tells you afterwards). Joining your own armies already fighting in a region is always allowed, whatever the size.
- **No order limit:** every army can move every turn. Send any amount of MP somewhere (− / + change it by 10, ½ sends half, All sends everything); the rest stay. Your armies that end up in the same region merge.
- **Moving: 1 region per turn,** even through your own land. A sea link counts as a border.
- Armies with no orders stay put.
- Submit whenever you're ready. You can **Edit my orders** until everyone else has submitted.

**On screen:** armies waiting for orders have a gold outline. Tap one (or use **Next ▶**), choose how many MP to send, then tap a highlighted region. Planned moves show as arrows, with a dashed token where the armies will end up. Tap ✕ on an order to cancel it. Zoom in to see region names; the province names show at middle zoom. The ⤢ button switches between the whole world and your own land.

## 5. How a turn plays out
1. **Retreats** happen first.
2. **Movement:** every moving army (and new MP on a rally path) takes its step at the same time.
   - **Crossing paths:** if armies of different factions try to move into each other's regions at the same time, they collide. Both stop where they were and fight a **border battle** between the two regions. Armies that later move into either region join it.
   - A region with armies of only one side becomes theirs.
3. **Auto-retreats**, then **battles** (section 6). Auto-retreats are checked again before every battle round.
4. **End of turn:** attrition for armies out of supply (section 10), then cities make new MP (section 9).
5. Everyone gets a turn summary and a step-by-step replay.

## 6. Battles
Battles use Risk dice: each side rolls, the highest dice are compared, then the next highest. **Each die stands for up to 10 MP:** an army rolls one die per 10 MP it has (rounded up), up to the limit below, and **each lost comparison costs 10 MP.**

- **Defended battles:** the faction that held the region at the start of the turn, if it still has armies there, defends with **up to 2 dice and wins ties**. A **neutral garrison always defends** this way. The attacker rolls **up to 3 dice**.
- **Meeting battles** (no defender: empty neutral land, or a border battle): both roll **up to 3 dice**, and **a tie costs both 10 MP**.
- **Three-way battles:** every pair of sides rolls against each other each round. All losses in a round land at the same time.
- **3 rounds per turn.** If both sides still have armies, the battle continues next turn.
- **Auto-retreat** (since v0.9.0): before every battle round, a side that is **under 10 MP, or under 1/5 the size of its enemy**, doesn't fight. It pulls back 1 region into a region it owns with no enemy armies (the game picks one with your armies or a city, nearest your ★ capital). With nowhere to go, it's lost. **A neutral garrison surrenders** (it's removed). **The defenders of a ★ capital never pull back:** they fight to the end, because losing the capital knocks the faction out. In a three-way battle, a side is compared with the biggest enemy there. In a border battle, the much smaller side breaks off the clash and stays where it is.
- **The auto-retreat share is a game setting** chosen when the game is created: 1/10, **1/5 (normal)**, 1/4 or 1/3. The menu's "How it works" shows the one in use.
- **Armies in a battle at the start of a turn can:** hold (no order needed), be reinforced (other armies move in), or **retreat 1 region** into a region you own with no enemy armies.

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
