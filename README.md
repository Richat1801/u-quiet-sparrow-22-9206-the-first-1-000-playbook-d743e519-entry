[![make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/Richat1801/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519-entry/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/Richat1801/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519-entry/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)

# The First $1,000 Playbook

Entry for [The First $1,000 Playbook](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
on [make.fun](https://make.fun): a program that writes one short plan for making
$1,000 in the first week with an AI agent, for someone starting with no audience
and no capital.

## The idea

The winning plan sells one-page websites to local businesses: the agent finds
100 businesses with no website or a broken one, drafts the pitch, and builds
each site while the owner pays $220 on delivery. Five buyers in seven days,
$1,100 gross, about $32 in card fees — $1,068 in the account by day 7, starting
from $0.

## How it works

`main.ts` (Node 22, standard library only, deterministic, no network) holds a
bank of 10 original candidate playbooks written for this bounty and scores each
one against the judge's brief, in the brief's own order: really about $1,000 in
a week with an AI agent; concrete steps with numbers; believable arithmetic to
a full $1,000 with fees and failed attempts allowed for; real use of the agent;
short and plain enough to start today. The winner is written to
`/output/entry.txt`.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Running it twice produces byte-identical output.
