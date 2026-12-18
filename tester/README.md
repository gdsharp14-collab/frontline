# Battle tester

A separate page for trying out a Mechabellum-style auto-battler for Warsea Conquest's battles. **It is not part of the live game** and doesn't touch Firebase or saved games.

- **Open it:** as a Claude artifact (Warsea Conquest: Battle tester). It will also be at https://gdsharp14-collab.github.io/frontline/tester/ once this branch is merged into `main`.
- **Where it's saved:** the `battle-tester` branch on GitHub, so the live game on `main` is untouched.
- **The code:** `tester/index.html` (one self-contained page)

## Versions
| Version | Date | What changed |
|---|---|---|
| **v0.12** | Dec 18, 2026 | Morale replaces MP penalties: each round's morale at stake is split by the share of units each side lost; at least 15% of the army's MP placed each round, no slots; either side can retreat; Blitzkrieg round if both break; reserve + field × morale goes home; reinforcement settings |
| v0.11 | Dec 14, 2026 | Smart computer (tries plans out before each round; Simple still available); tank shells no longer one-shot gun crews; rebalanced stats and prices; all upgrades repriced to their measured worth, 3 reworked |
| **v0.10** | Dec 14, 2026 | Slots come from MP (2, +1 at 200 MP, +1 per further 100 MP), no buying slots; the round loser's MP loss rises 10 MP every 2 rounds, shown as "at stake"; riflemen lose their built-in grenade attack; 21 per-card upgrades with rising cost; computer buys upgrades |
| v0.9 | Dec 13, 2026 | Unit stats sheet: edit every unit's numbers in the tester (saved on the device), copy to and paste from Excel or Google Sheets |
| v0.8 | Dec 13, 2026 | The winner gets back only 50% of its surviving units' MP (new setting) |
| v0.7 | Dec 13, 2026 | Prices: medium tank 40 MP, heavy tank 65 MP, mortar team 15 MP |
| v0.6 | Dec 13, 2026 | AT guns and tank shells kill the soldier they hit in one shot (tank blast around it unchanged) |
| v0.5 | Dec 13, 2026 | Winner gets back the MP of its surviving units; the other side's spending stays hidden while placing; field 20 columns wide, drawn sideways on upright screens |
| v0.4 | Dec 13, 2026 | Manpower (MP) economy: units cost MP from the army's pool, the round's loser loses 10 MP and can recruit more or retreat; field 12 columns wide; computer decides spending and retreating |
| v0.3 | Dec 13, 2026 | Shells already fired land before a battle ends; riflemen close assault (grenades and charges against vehicles); every weapon does some damage to every armor; time limit 3 minutes; AT guns $35 |
| v0.2 | Dec 13, 2026 | Fairness fix (both sides now act at the same moment), 7-unit roster with 3 armor levels, moving/prone/setting-up states, balance simulation tool |
| v0.1 | Dec 6, 2026 | First version: you vs the computer, 4 units, health pool, per-round money, slots, withdrawing, settings screen |

## How it works (v0.12 defaults; all adjustable on the Settings screen)
- **Manpower (MP)** = armies × 10. Placing units and buying upgrades commits MP to the battle; what isn't placed is the reserve.
- **Placing:** as much as you like each round, but at least 15% of the army's MP (or everything left). Upgrades count. No slots.
- **Morale:** each side starts with 100. Each round 20 + 5 × the round number is at stake (25, 30, 35...). Both sides lose part of it, split by the share of their own units (by MP) each lost that round: share ÷ (both shares added). 100% lost against 90% takes about 53% of the stake; 100% against 20% about 83%. An empty field counts as 100% lost. A side at 0 morale loses the battle.
- **Blitzkrieg:** if both sides hit 0 in the same round, one more round with no minimum and no morale at stake; its winner wins the battle (if nobody wins it, the side that lost the smaller share).
- **Retreat:** either side, after any round.
- **After the battle:** each side takes home its reserve + the MP of everything it placed (upgrades included) × its remaining morale. After a Blitzkrieg the winner takes home its reserve + 1 MP, the loser its reserve.
- **Reinforcements:** settings give either side extra MP before a chosen round; it counts towards the 15% minimum.
- **Upgrades:** tap one of your cards to buy upgrades for that card only, in any round (3 per unit type; the second costs 1.5× its listed price, the third 2×).
- **Units stay** where they're placed and come back at full strength every round. They can't be moved. Withdrawing one costs 25% of its price, with no refund.
- **Both sides place at the same time;** new enemy cards are revealed when the fight starts. A round lasts up to 3 minutes (a safety cap). Shells already fired still land after the last unit falls.
- **Computer:** Smart by default: tries out plans against what it can see and picks the cheapest that wins clearly, never below the minimum. It only considers retreating once its morale is 40 or less (a setting), after a round where it did worse and when no affordable plan would win. Simple is an older computer.
- **No peeking:** while placing, the computer's reserve and field value show where they stood at the start of the round.
- **Field:** 20 columns × 14 rows; each side sets up in its 5 nearest rows. On a screen taller than it is wide, the field is drawn on its side, with your side on the left.
- **Moving and setting up:** riflemen run standing (take 150% damage) and drop prone to fight (take 60%). Machine guns, mortars and AT guns can't fire while moving and need 2 seconds to set up and 1.5 to 2 seconds to pack up. Vehicles fire on the move. A tank shell's direct hit kills a rifleman outright; gun crews (MG, mortar, AT) take normal damage. Riflemen with the Satchel charges upgrade switch to charges within about one square of a vehicle; mortar crews use rifles on anyone too close to shell. Every weapon does at least a little damage to every armor level.
- **Fairness:** every unit decides from the same picture of the field and all damage in a moment lands together, so mirrored armies always end exactly even.

| Unit | Price (MP) | Per card | Armor | Good against (head-on, from simulations) | Weak against |
|---|---|---|---|---|---|
| ● Riflemen | 10 | 6 | None | AT guns; tanks, with Satchel charges | Most units head-on; best as a cheap screen |
| ✚ Machine-gun team | 15 | 2 | None | Riflemen, AT guns | Mortars, vehicles |
| ◆ Mortar team | 15 | 2 | None | Riflemen, MG teams, AT guns | Vehicles |
| ▲ Anti-tank gun | 40 | 2 | None | Medium and heavy tanks; each shot also kills one soldier | Soldiers, armored cars |
| ⬟ Armored car | 20 | 1 | Light | Soldiers and guns | AT guns, tanks |
| ■ Medium tank | 40 | 1 | Heavy | Soldiers, guns (not AT), armored cars | AT guns, heavy tanks |
| ▣ Heavy tank | 60 | 1 | Heavy | Everything except AT guns | AT guns |

Each unit also carries labels for terrain later (moves on foot / wheels / tracks, fires direct / lobbed, small / large). They do nothing yet.

## Unit stats sheet
Start screen → **Unit stats sheet**: one row per stat, one column per unit. Edits are saved on that device and used from the next fight. **Copy for Excel / Sheets** copies the table; **Paste from a spreadsheet** reads it back (keep the first row of unit names and first column of stat names). **Reset to built-in** returns to the numbers in the code. The simulations always use the built-in numbers.

## Balance simulations
`node tester/sim/balance.js [fair|grid|mixed|games|all] [count]` runs computer battles using the real rules from `index.html`. To try numbers without editing the game: `UNITS='{"mg":{"hp":120}}' PRICES='{"at":25}' node tester/sim/balance.js mixed`.

## Testing notes
**v0.12 (Dec 18):** computer vs computer, 12 v 12 unless noted, 30–40 games each.
- The first smart computer retreated after the first bad round every time: retreating early is cheap (reserve + field × about 90% morale goes home), so battles lasted 1.5–2 rounds, cost each side only about 10% of its MP, and bigger armies won only 57–60% (12 v 8). It now only considers retreating once its morale is 40 or less (a setting).
- With that: battles last about 4 rounds and end by retreat almost always (a morale break about 5%, a Blitzkrieg about 3%). Bigger armies win: 12 v 10 about 77–83%, 12 v 8 97%, 15 v 10 100%, 25 v 20 97%. 12 v 8 ends with about 80–88 MP of 120 v 17–19 of 80.
- Going all in in round 1 against the smart computer wins 0–3%: it wins round 1 cheaply, then the computer counters and wins the rest.
- Holding back (only the minimum in rounds 1–2, then countering) against the smart computer, by stake schedule: 10 × round 70%; 10 × round with a 25% minimum 78%; flat 25 a round 53%; 20 + 5 × round 50%. So low early stakes reward waiting; **20 + 5 × round (25, 30, 35...) is the default**, which makes waiting no better than committing.
- 10 v 10 came out 30–53% for the bottom side depending on random seeds; swapping seeds or deploy order brought it to 50–53%, so no side bias was found.
- Scripts for these runs are in the project files (battle-control-sims), not in the repo.

**v0.11 (Dec 14):** the smart computer beats the simple one about 87% of the time at 10 v 10 and keeps more armies (4.3 v 2.0). Found that tank shells were one-shotting AT gun and mortar crews, so AT guns lost to tanks; fixed. Upgrades measured by giving one card an upgrade for free and seeing how much more MP of units the army was worth: most cost 2–3× their worth, so all were repriced (Tuned engine on the armored car made it worse and was replaced by Sloped armor). With smart computers on both sides: tank-heavy, swarm, guns and normal habits all win 40–57% against each other (±6 noise; v0.10 tank-heavy won 62–87%); random mixed armies 47–54% per unit; bigger armies win 12 v 10 about 60%, 12 v 8 80%, 15 v 10 70%, 25 v 20 66%; battles last 1.7–2.4 rounds since the computer retreats when it can't win. The smart computer's favourite buys are medium tanks and armored cars (about 60% of its MP); riflemen about 5%. Draft sim scripts used for this (head-to-head, habit matrix, upgrade worth) are in the project files, not in the repo.

**v0.10 (Dec 14):** computer spends about 16–21% of its MP on upgrades. Bigger armies: 12 v 10 wins about 72%, 12 v 8 about 98%, 15 v 10 about 82%, 25 v 20 (3–4 slots) about 70% and lasts about 5 rounds. Without built-in grenades the riflemen swarm habit dropped (13–50%) and the tank-heavy habit rose (62–87%). Random mixed armies: every unit 42–56%.

**v0.8 (Dec 13):** with half the survivors' MP returned, 12 v 8 winners end with about 6.5 armies (was about 9), 15 v 10 about 7 (was about 9), 12 v 10 about 4 (was about 6). Win rates unchanged.

**v0.7 (Dec 13):** computer habits much closer: tank-heavy beats the others 55–72%, everything else 28–55%. Random mixed armies: every unit 42–56%. Bigger armies win more: 12 v 10 about 88%, 12 v 8 about 98% (ends about 9 armies v 2), 15 v 10 about 88%. Weakest: machine guns (about 42%); the computer almost never buys heavy tanks.

**v0.6 (Dec 13):** results much as v0.5 (12 v 8: bigger side wins about 82%, ends about 7 armies v 2). Tanks still too strong: tank-heavy computer beats others 70–90%. Trying medium tank 40 MP and heavy 65 MP in the simulations brings that down to 58–77% and puts tanks at 51–56% in random mixed armies. Mortars are the weakest unit (38–43%).

**v0.5 (Dec 13):** full computer games, 60 each: 10 v 10 even and both sides keep about 4 armies; 12 v 10 bigger side wins about 80%; 12 v 8 about 82% (ends about 7 armies v 2); 15 v 10 about 87% (ends about 8 v 2). Tanks are now too strong on the 20-wide field: medium and heavy tanks lead random mixed armies (56–58%) and a tank-heavy computer beats the others 70–88%.

**v0.4 (Dec 13):** full computer games, 60 each: 10 v 10 is even; 12 v 10 the bigger side wins about 68%; 12 v 8 about 80%; 15 v 10 about 78%. Battles last about 3.5–4 rounds. Battles are very costly: both sides usually spend almost everything (12 v 8 ends with about 4 armies v 1). A tank-heavy computer habit now wins 78–88% against the others on the wider field.

**v0.3 (Dec 13):** mirror matches still exactly even. 24 riflemen ($40) nearly kill a medium tank; 36 ($60) beat a heavy tank. Random mixed armies: 43–54% for every unit except AT guns (about 57%). Computer habits: the riflemen swarm now wins about 53–64% against the normal and tank-heavy computer (was 71–76%). A guns-only habit loses almost always.

**v0.2 (Dec 13):** mirror matches are exactly even for every unit. Random mixed armies: armies containing each unit win 43–52%, except AT guns (about 61%, still a bit strong). Full computer games: 10 v 10 even, about 3 rounds; at 12 v 8 the bigger side wins about 97% and keeps about 8 armies. Computer "habits": an infantry-and-machine-gun swarm beats the normal and tank-heavy computer about 71–76% of games, so cheap units are too good once the round-by-round economy is included. Next to look at.

**v0.1 (Dec 6):** 10 v 10 even, about 3 rounds; at 12 v 8 the bigger side won every time and kept about 8 armies. (v0.1 had a hidden bias: mirrored armies were won by one side up to 100% of the time.)
