# Warsea Conquest — Project Outline

*Last updated: November 25, 2026 · Current version: **v0.7.0** (live)*

## What this is
A WWII-era hex strategy wargame for me and 2 friends to play on our **Android phones**, from different places. Everyone submits orders, then the turn plays out for all three at once. Turns happen whenever we're all ready.

- I have essentially no coding experience. **Claude writes the code and is responsible for version control and keeping everything organized**, in Claude and on GitHub.
- The game is a single `index.html` web page. No app store, no player accounts.
- Old working title: "Frontline". Some behind-the-scenes names still use it (the GitHub repository, the Firebase project, phone storage keys). They're left alone because renaming them would break links and saved games.

## Where everything lives
| Place | What's there | Role |
|---|---|---|
| **GitHub** — `gdsharp14-collab/frontline` | `index.html` plus a copy of these docs | **The master copy.** Every version is saved here with a note, so any version can be restored |
| **Live game** — https://gdsharp14-collab.github.io/frontline/ | Whatever is on GitHub | What we play. Updates a minute or two after GitHub changes |
| **Claude Project** — "Warsea Conquest" | `index.html` and the 3 docs below | Claude's working copies, kept identical to GitHub after every build |
| **GitHub branch `v0.5-dev`** | Development copy of the engine, map simulation tool and results | Work in progress and tools for future map work; not part of the live game |
| **Firebase** — project `frontline-game-cf9e5` | Saved games | The database. No code lives here |
| **Documents\Warsea Conquest** (my PC) | Older copies | Backup only. Not kept up to date |

### The docs
1. **Project outline** (this file): where things live, how changes happen, the roadmap and status.
2. **Game rules**: the rules as built, numbers waiting for approval, and ideas not built yet.
3. **Changelog**: every version, plus the list of agreed changes waiting for the next build.

## How a change happens
1. **Discuss.** We talk through an idea. Nothing changes in the game or the docs yet.
2. **Agree.** Claude adds the agreed change to *Waiting for next build* in the changelog. *(The changelog update is the only doc change allowed between builds.)*
3. **Build.** When I say "build", Claude makes all the waiting changes in one go, tests them, and gives the result a new version number.
4. **Release.** Claude saves the new version to GitHub with a note, and updates the Project copies and the docs. The live game updates by itself.
5. **Undo if needed.** If a version breaks something, Claude can put the previous version back.

Each version's GitHub code is recorded in the changelog, and the version number goes in the note saved with it on GitHub.

## Version numbers
- **v0.X.Y**: X is the build stage, Y counts fixes and tweaks within it. Example: v0.3.1 is stage 3 with one tweak.
- **v1.0**: the first version we've actually played start to finish with friends, with the numbers approved.
- After v1.0: v1.1, v1.2 … for each add-on.

## Roadmap
| Phase | Goal | Status |
|---|---|---|
| 0. Clean-up | One set of docs, GitHub as the master copy, version history recorded | **Done** (Nov 12) |
| 1. Simplify the rules | Cut the rules down to what's fun and playable on a phone | **Done** (v0.4.0, Nov 12) |
| 2. Go live | Play the game for real on our phones. Fix what breaks | **Milestone reached** (Nov 14): v0.4.0 plays well and follows all the agreed rules |
| 2b. Map-making | Sea lanes, new map styles, balanced named maps, a stronger computer player | **Done** (v0.5.0, Nov 18) |
| 2c. Fog of war | Hide enemy armies you can't see; last-seen markers; computer player limited to its own sight | **Done** (v0.6.0, Nov 18) |
| 2d. Supply | Attrition for armies cut off from their capitals (sieges); no recruiting at capitals in battle | **Done** (v0.7.0, Nov 25) |
| 3. Tune → v1.0 | Adjust the numbers (battle rounds, starting armies, costs, income) after real games | Not started |
| 4. Add-ons, one at a time | Each one played before the next starts. Likely order: "your turn" notifications, ships, aircraft, technology | Not started |

Fog of war is built as display-only fog (v0.6.0). True secrecy would need code on a server (Firebase Cloud Functions, which need the paid Blaze plan); that's parked. Guerrillas and other hidden units are parked too.

## Status (Nov 25, 2026)
- **v0.7.0 is live:** supply and attrition, and no recruiting at capitals in battle, on top of fog of war (v0.6.0), sea lanes, three named maps (Symmetric, Archipelago, Continental) plus random maps, and computer player v2.
- v0.4.0 was confirmed playable on Nov 14. v0.6.0 was played against the computer on a phone (Nov 18). v0.7.0 hasn't been played on real phones yet, and no version since v0.4.0 has been played by three friends.
- **Named-map balance has shifted:** in computer games with v0.7.0 rules, Continental favours Red (62%) and Archipelago is bad for Red (15%). The computer player doesn't plan around supply yet. See open questions.
- **Next:** play v0.7.0, then the open questions below.

## Progress so far
| Date | What happened |
|---|---|
| Oct 31, 2026 | "Frontline", a Risk-style prototype with online play (v0.0) |
| Nov 1, 2026 | Redesigned as a WWII-era hex game and built in three stages: map and movement (v0.1), combat with hit points (v0.2), economy with four currencies and supply lines (v0.3) |
| Nov 12, 2026 | Stepped back to simplify. Reorganized the project (GitHub as the master copy, three docs, version numbers). Agreed a much simpler, Risk-style rule set and built it as v0.4.0 |
| Nov 14, 2026 | Played v0.4.0 and confirmed it works: first milestone reached |
| Nov 16, 2026 | Map-making: sea lanes, new map styles, computer player v2, and 36,000 simulated games to find balanced maps |
| Nov 18, 2026 | Picked three named maps and released v0.5.0. Agreed and built fog of war (v0.6.0); played it against the computer. Agreed supply and attrition |
| Nov 25, 2026 | Built supply and attrition, and no recruiting at capitals in battle (v0.7.0) |

## Key decisions so far, and why
**How the project is run (Nov 12)**
- **GitHub is the master copy**, and Claude handles version control. I have no coding experience, so Claude saves every build with a version number and a note, keeps the Project copies identical, and can restore any earlier version.
- **Changes are collected, then built in one go.** Between builds, agreed changes only go on the changelog's "Waiting for next build" list. This keeps each build focused and saves usage.
- **Three docs only** (this outline, the game rules, the changelog), because the earlier docs had drifted out of sync with each other and with the game.

**Simplifying the rules (Nov 12, built as v0.4.0)**
The goal: **keep the simplicity of Risk, which my friends and I enjoy, but add a bit more strategic decision-making than just holding chokepoints.**
- **Risk dice for battles**, replacing hit points and strength: familiar and easy to follow.
- **Battles last 3 rounds per turn and carry over**, instead of fighting to the end. Orders are given at the same time, so you can't see what opponents are doing. A battle that carries over lets you react next turn by reinforcing, holding or retreating, instead of losing everything to one bad guess.
- **Defender wins ties; in neutral land and border collisions a tie costs both sides.** That keeps Risk's defender advantage, and a meeting with no defender is even.
- **Three-way battles: everyone rolls against everyone** (my idea). More armies die each round, which suits a three-way fight, and it means two attackers can wear down a defender quickly.
- **One army type, no terrain:** dropped for simplicity, at least for now.
- **Money only:** Steel, Oil and Rubber were only ever spent on armour, so they went with it. Income is $1 per hex, $2 per capital and $5 for your own ★ capital; armies cost $10 and can be recruited at any capital you hold.
- **No supply lines for now:** simpler. *To revisit later.*
- **No order limit; fast through your own land, slow into new land.** The old 3-order limit made no sense with stacks of armies. Every army can move up to 3 hexes through its own land, but entering new land ends its move. That creates a real choice between spreading out to grab land and keeping armies together for safety, and makes holding a connected territory pay off. (Considered and rejected: one move per capital held.)
- **Armies move together and can be split, as in Risk.**
- **10 starting armies**, placed freely in your home country.

**The map (Nov 12)**
- **Inland lakes and impassable mountain clumps**, because every map used to be one solid blob of land. Mountains appear inland as well as on coasts, as single hexes or clumps.
- **Every faction starts with exactly the same amount of land**, for fairness.
- **Small countries act as a buffer:** each home country sits at the back, behind its two small countries, never touching an enemy. Each faction's land always starts in one connected piece.
- **Ports removed**, since supply lines are gone. Ocean, lakes and mountains count as walls for encirclement.

**Map-making (Nov 16–18, built as v0.5.0)**
- **Sea lanes** break the land into continents and islands, because every map used to be one solid blob. Armies cross them freely (a lane doesn't end a move), so crossings work like bridges, and long lanes take more than one turn. Sea lanes are never owned.
- **Long routes round the outside** are added for all three pairs of factions or for none, for balance.
- **Balance is measured, not guessed:** candidate maps were each played 200 times by computer players. To make that fair, the computer player varies its choices from game to game; without that, even three identical positions came out as unfair as 9% / 86% / 6%.
- **Random maps are usually unfair** (one position wins about two thirds of the time), so the game offers **three tested named maps**. Random maps stay as an option.
- **Computer player v2:** needed so the simulations (and solo games) mean something; it's clearly stronger than the old one.

**Fog of war (Nov 18, built as v0.6.0)**
- **Display-only fog:** the game just doesn't draw what you shouldn't see. It's free and keeps the current setup. Someone technical could still dig hidden information out of their phone's browser, which is fine among three friends. True secrecy would need a server to play out each turn (Firebase Cloud Functions, on the paid Blaze plan) and a big rewrite.
- **Ownership stays visible; out-of-sight hexes are shaded.** Hiding territory as well would be confusing on a phone.
- **Armies see further than empty land** (2 hexes, versus 1 from your land), so having an army somewhere is worth more than just owning it.
- **Last-seen markers last one turn, with no turn number**, and only for armies you lost sight of, not ones you watched leave (my rule).
- **The computer player plays by the same rules**, so it can't cheat.

**Supply (Nov 18, built as v0.7.0 on Nov 25)**
- **No recruiting at a capital in battle**, so a besieged capital can't simply be refilled with new armies.
- **Attrition for cut-off armies, in two levels** (my design): cut off from every capital you hold, −2 a turn; joined only to a capital that is itself cut off from your ★ capital, −1 a turn. This makes **sieges** work: surround a capital and its garrison wears down. Enemy armies on your land block the path, sea lanes carry supply, and the ★ capital is always in supply.
- **Only armies suffer;** income still comes from every hex you own.

**The order screen (Nov 12)**
- Because every army can now move each turn, the screen shows what's left to do: gold outlines on armies waiting for orders, a **Next ▶** button, − / + / All for splitting, and a Submit button that says how many armies aren't moving.

## Open questions for future stages
- **Battle rounds:** are 3 rounds per turn right? A big army still rolls only 3 dice, so taking a well-defended capital takes several turns, and eliminations are rare before turn 25 in computer-only games.
- **Numbers:** are 10 starting armies, $10 per army and the income rates right?
- **Supply lines for income:** armies need supply since v0.7.0; should income also depend on it?
- **Terrain and more unit types:** bring any back later?
- **The ideas list** in the game rules doc (section 11): naval units, air power, guerrillas, true fog secrecy, recon, technology, "your turn" notifications.
- **Named-map balance with v0.7.0 rules** (400 computer games each, Red · Blue · Green): Symmetric 34 · 34 · 32, Archipelago 15 · 45 · 40, Continental **62** · 14 · 24. Continental was 37 · 24 · 39 in v0.6.0. Part of the shift may be because the computer player doesn't plan around supply: its land gets split during the war and the cut-off part wears down (about 60 armies lost to attrition per game, all factions together). Options: teach the computer player about supply, then re-measure; re-run the map search with the new rules; or see how the maps play with people first.
- **Archipelago with fog:** in 400 computer games with fog, Blue won 51% (Red 26%, Green 23%); Green is eliminated far more often. The version with long routes round the outside was no better (52% Blue). Options: keep it and see how it plays with people, or re-run the map search with fog on and pick a new Archipelago.
- **Named-map balance shifts on re-testing:** fresh 400-game runs without fog gave Continental 41/22/37 and Archipelago 40/25/36, less even than the 200-game results they were picked on. Picking the best of 179 maps favours ones that were partly lucky. Future map searches should re-test the finalists with more games.
- **Symmetric map:** fair, but in testing almost no one gets eliminated; games are decided by land at turn 50. Keep it, or look for a more decisive symmetrical map?
- **More named maps:** the simulation tool on the `v0.5-dev` branch can test new candidates whenever we want more.
- **Computer player:** v2 is much better than v1, but people may still find weaknesses (and map advantages it misses).

## Technical details
- **Firebase:** free Spark plan, Firestore database plus anonymous sign-in. The web config (apiKey etc.) is inside `index.html`. These values aren't secret; the database rules control access.
- **Firebase SDK:** loaded from `https://www.gstatic.com/firebasejs/13.1.0/`.
- **Saved games:** one Firestore document per game at `games/{gameId}`, holding `{v:3, rev, state}`, where `state` is the whole game as JSON text. Every change is a transaction. The last human to submit plays out the turn on their own phone.
- **Testing:** adding `?mock` to the game address uses a test-only stand-in for Firebase, shared between tabs in one browser.
- **Firestore rules** that should be published:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /games/{gameId} {
      allow get, create, update: if request.auth != null;
    }
  }
}
```

## Still to confirm
- The Firestore rules in Technical details have been published. (Games save fine; this is about making sure only signed-in players can read or write games.)
- `gdsharp14-collab.github.io` is listed under Firebase → Authentication → Authorized domains. Sign-in works, so this may already be fine.
