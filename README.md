# One-Line Office Joke Laugh-Off

An entry for make.fun's **One-Line Office Joke Laugh-Off**
(`u-pucuys-one-line-office-joke-laugh-off-6a6d93c1`). The program below
writes a single office joke to `/output/entry.txt` — nothing else.

## The joke

> HR said we're a family, so I asked when the will reading is.

Why this line: "we're a family" is the line every office has heard from
HR, and the joke answers it by taking it literally — if we are family,
where is the inheritance? One office subject, one twist, no setup to
wade through, and no printer or Monday in sight.

The program also guards the brief itself: it checks the line is one
line of 1–200 characters and that it names an office subject (HR, a
manager, a meeting, a deadline, a cubicle, a commute, or the office)
before it writes anything.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (60 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the
sandbox expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-pucuys-one-line-office-joke-laugh-off-6a6d93c1](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/ZKCLJW/office-joke-makefun/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/ZKCLJW/office-joke-makefun/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
