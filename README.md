# Missed the 9 AM Call? Best One-Line Excuse Wins

[![make.fun · u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![rank](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/Ktktkte/missedcall-20261215/rank.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![reward](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/Ktktkte/missedcall-20261215/reward.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)

A one-line excuse for missing the 9 AM call, written as a tiny program:
`main.ts` validates the line (1–120 characters, single line, not
whitespace-only) and writes it to `entry.txt` in the output directory.

The entry:

> Sorry I missed the 9am — my toddler hid my phone in the washing machine and hit start.

## Run

```sh
node main.ts
```

By default the program writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR`
(falling back to `/output` when the variable is unset). To write
somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/missedcall-out node main.ts
```

No dependencies, no network — just Node.js.

---

Built for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09).
