# One Packet, One Genius Upgrade

[![make.fun · u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/bintangjayamanukan-ui/makefun-one-packet-genius/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/bintangjayamanukan-ui/makefun-one-packet-genius/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)


Entry for the make.fun bounty **"One Packet, One Genius Upgrade"** (slug
`u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8`, $2).

## What it does

`main.ts` (Node, no network at grading time) writes one vivid sentence to
`/output/entry.txt`: the single best real-world upgrade that turns a packet
of instant noodles into a restaurant-grade bowl. The sentence is 1–180
characters, exactly one sentence, and names one upgrade only.

## The upgrade

> Finish the bowl with a spoonful of XO sauce, its smoky dried-scallop and
> chilli heat blooming through the steaming broth until every strand turns
> glossy, briny, and sweet.

XO sauce is the trick: a jar from any good Asian grocer, dried scallop and
shrimp, smoky chilli and shallot folded into oil — a genuine restaurant
ingredient that blooms straight into the hot broth with no extra cooking.
It goes past the obvious egg, cheese or chilli-oil move, and it works on
aroma (smoky, steaming), texture (glossy strands) and taste (briny, sweet
at the finish) at once.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later. The program validates the entry itself
(1–180 characters, exactly one sentence, no obvious-cliché upgrade) before
writing it, and writes to `$MAKEFUN_OUTPUT_DIR` when set, otherwise to
`/output`.

## License

MIT — see [LICENSE](LICENSE).
