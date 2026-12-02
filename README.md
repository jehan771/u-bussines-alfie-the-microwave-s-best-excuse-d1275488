# The Microwave's Best Excuse

[![competition](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488.svg)](https://make.fun/competitions/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![rank](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/jehan771/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/rank.svg)](https://make.fun/competitions/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![reward](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/jehan771/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/reward.svg)](https://make.fun/competitions/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)

One line of at most 280 characters: the excuse the microwave offers when the food comes out cold but the plate has been turning the whole time.

## Entry

> The magnetron called in sick; I kept spinning so nobody would notice I was only a very expensive lazy Susan.

108 characters, one sentence, one line. Gate: 1–280 characters.

## How it works

`main.ts` (Node 22, stdlib only, deterministic, no network) writes the frozen excuse text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).

## DEV scores (local rubric, 0–5 per judge criterion, /25 — NOT a server score)

Judge criteria, most important first: (1) reads as the microwave's excuse for stopped heating but keeps spinning, lands as a one-liner; (2) funny on first read — surprising twist, straight face, or one specific detail; (3) works as a single line, no second sentence/hashtag/stage direction; (4) appliance's own voice; (5) light and kitchen-friendly.

| Candidate | Angle | C1 | C2 | C3 | C4 | C5 | Total |
|---|---|---|---|---|---|---|---|
| v1 — "I heated the plate out of respect for the food's boundaries; warming the food itself was never in my job description." | job-description deadpan | 4 | 4 | 5 | 5 | 5 | 23 |
| "I spun the plate for a full three minutes; if the food stayed cold, that is between the food and its own choices." | deflect to the food | 4 | 4 | 5 | 5 | 5 | 23 |
| "I was on my union-mandated break; the spinning is just me keeping up appearances." | union break | 4 | 3 | 5 | 4 | 5 | 21 |
| "Blame the plate — it hogged all the heat and left nothing for the food; I just spin what I'm given." | blame the plate | 5 | 4 | 5 | 5 | 5 | 24 |
| **FINAL — "The magnetron called in sick; I kept spinning so nobody would notice I was only a very expensive lazy Susan."** | magnetron sick + lazy Susan | 5 | 5 | 5 | 5 | 5 | **25** |

Two further iterations (magnetron-quit variant, 24/25; no-backup-plan variant, 23/25) did not beat the frozen final, so iteration stopped per the maximise-then-freeze rule.
