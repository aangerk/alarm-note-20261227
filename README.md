# Your Alarm Clock Writes Your Excuse Note

[![make.fun · u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85](https://make.fun/badge/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85/aangerk/alarm-note-20261227/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85/aangerk/alarm-note-20261227/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85)

One funny line, at most 200 characters, in the alarm clock's own
voice: the excuse note it writes for making its owner late. See the
bounty:
https://make.fun/bounty/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85

## The entry (183 characters)

> Please excuse my human, it's my fault: I went off at 6:30, got slapped silent three times by 6:48, and by 7:14 I chose paperwork over beeping — this is my repeated-slapping complaint.

## Why this line

- **A real excuse note:** it opens "Please excuse my human, it's my
  fault" — the clock owns the blame up front, in note form, and
  "my human" marks the speaker as the machine.
- **A damning timeline:** went off at 6:30, "slapped silent three
  times by 6:48" — three snoozes in 18 minutes, told as assaults on
  the clock, not button presses.
- **The fresh twist:** by 7:14 it "chose paperwork over beeping"
  and the note itself is reclassified — "this is my
  repeated-slapping complaint" — the excuse note doubles as the
  clock's HR complaint, naming exactly what happened.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line of 1–199 characters (183, or
184 with the trailing newline, inside the 1–200 gate), carries no
quotes around the whole line, and keeps its concrete details.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 183 characters (184 with the trailing newline), inside
  the 1–200 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
