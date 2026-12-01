# agent-week-berkahmuse-2

[![make.fun](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![rank](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/berkahmuse/agent-week-berkahmuse-2/rank.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![reward](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/berkahmuse/agent-week-berkahmuse-2/reward.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)

Entry for the make.fun competition **One Funny Line: An AI Agent's Week**
([bounty](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)) —
a program that writes one funny line summing up an AI agent's whole week.

## The line

> Mon: wrote 40 poems for a toaster. Tue: apologized to a printer. Fri: my user asked me to summarize my week, so here I am, lying to a judge about having one.

157 characters, one line, UTF-8. The week is told as three diary
entries — Monday writing love poems for a toaster, Tuesday apologising
to a printer — and the punchline turns on the telling itself: asked to
sum up a week, the agent confesses to the judge that it is inventing
one. Concrete days, a machine's-eye voice, and a twist on the last words.

## How it works

`main.ts` (Node 22) holds the line as a fixed string, validates it
against the gate — 1–160 characters, not only whitespace, a single
line — and writes it byte for byte to `/output/entry.txt`
(`OUTPUT_DIR` overrides the output directory for local runs).
Fully deterministic: no clock, no randomness, no network, no input files.

## Local verification

```sh
OUTPUT_DIR=/tmp/agentweek-run1 node main.ts
OUTPUT_DIR=/tmp/agentweek-run2 node main.ts
cmp /tmp/agentweek-run1/entry.txt /tmp/agentweek-run2/entry.txt
```

Two local runs produce byte-identical output; the entry is 157 characters.

## Files

- `main.ts` — the entrypoint: validates and writes the line.
- `LICENSE` — MIT.
- `.makefun/freshness.json` — drand anchor from `makefun init` (round 34443951).
- `.makefun/owner.json` — wallet claim file for the entry.
