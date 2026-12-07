# Battle tester

A separate page for trying out a Mechabellum-style auto-battler for Warsea Conquest's battles. **It is not part of the live game** and doesn't touch Firebase or saved games.

- **Open it:** as a Claude artifact (Warsea Conquest: Battle tester). It will also be at https://gdsharp14-collab.github.io/frontline/tester/ once this branch is merged into `main`.
- **Where it's saved:** the `battle-tester` branch on GitHub, so the live game on `main` is untouched.
- **The code:** `tester/index.html` (one self-contained page)

## Versions
| Version | Date | What changed |
|---|---|---|
| **v0.1** | Dec 6, 2026 | First version: you vs the computer, 4 units, health pool, per-round money, slots, withdrawing, settings screen |

## How it works (v0.1 defaults; all adjustable on the Settings screen)
- **Health** = armies × 10. Every 10 health lost = 1 army lost on the map. The battle ends when a side reaches 0.
- **Money** each round = 40% of current health. Unspent money carries over.
- **Slots:** 2 free cards per round. Extra slots are bought for that round only: $20, then $30, $40…
- **Units stay** where they're placed and come back at full strength every round (Mechabellum-style). They can't be moved. Withdrawing one costs 25% of its price, with no refund.
- **Both sides place at the same time;** new enemy cards are revealed when the fight starts. A round lasts up to 45 seconds.
- **Losing health:** damage to your units costs health even when you win (a destroyed unit costs 50% of its price; a half-damaged one, half that). The round's loser also loses 30% of the worth of the winner's surviving units. If time runs out, both take that from each other's survivors.

| Unit | Price | Per card | Good against | Weak against |
|---|---|---|---|---|
| ● Infantry | $10 | 6 | AT guns | Tanks, artillery |
| ▲ Anti-tank gun | $20 | 2 | Tanks | Infantry |
| ■ Tank | $30 | 1 | Infantry, artillery | AT guns |
| ◆ Artillery | $30 | 1 | Infantry groups (long range, splash) | Tanks; can't fire up close |

## Testing notes (v0.1)
Computer-vs-computer games (40 each) with the defaults: 10 v 10 is even and lasts about 3 rounds; at 12 v 8 the bigger side won every time but finished with about 8 armies, so winning still costs armies.
