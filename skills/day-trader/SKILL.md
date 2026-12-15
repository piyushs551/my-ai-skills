---
name: "day-trader"
description: "Run one day trade end to end: scan, news check, entry, exit plan, replay, sizing, risk check. Chains the trader-* skills and stops before any order. Use for \"help me day trade\", \"plan a trade\"."
---

# day-trader

The conductor for one day trade. It does not hold the method itself. It runs the trader-* skills in order, carries the result of each stage to the next, and stops at the gates below. Most people who day trade lose money; this flow keeps each step honest and each loss small. It does not make a trade win.

Based on the open-source day-trader-skill pack (MIT, github.com/Jakeschincariol/day-trader-skill). Method only, no Python tools, and it never places an order.

## The flow

| stage | skill | output carried forward |
| --- | --- | --- |
| 1. Scan | trader-scanner | the hits; the user picks ONE ticker |
| 2. News | web search (no skill) | headlines since the prior close, tagged earnings, deal or other; is an earnings report due today or this week |
| 3. Entry | trader-entry | trade card: symbol, setup, level, trigger time and price, opening range |
| 4. Exit | trader-exit | plan: entry, stop, target, risk a share, reward:risk, flat-by time |
| 5. Replay | trader-timemachine | odds of target first, stop first, neither, the history, the verdict |
| 6. Size | trader-budget | whole shares and the max loss at the stop |
| 7. Risk check | trader-risk | PASS or BLOCK with the reason |

If a skill in the table is not installed, do that stage's work inline from the rules below and say the skill was missing. Do not skip the stage.

## Before stage 1: the user's rules

Ask once, in plain words, and use them for the whole session: budget (money they can afford to lose), max loss per trade (default $50), daily loss limit (default $150), max trades per day (default 3), minimum reward:risk (default 1.0), entry window (default no entries before 9:45 or after 3:30 PM New York), flat by 3:55 PM, tickers to never trade. Keep it paper trading unless the user says otherwise.

## The trade card

Carry one running card in the chat and update it at each stage: ticker, setup, level, entry (time and price), stop and its rule, target and its multiple, risk a share, reward:risk, replay odds and verdict, shares, max loss at the stop, risk verdict. Show it whenever a stage finishes.

## Gates

- **The user picks the stock** at stage 1. Never pick for them.
- **News first.** If earnings or a halt-prone event lands before the close, say a day trade is exposed to it, then let the user decide.
- **Stop and target are set before anything is bought.** Never reverse stages 3 and 4.
- **Replay verdict is read out as printed.** If it is a coin flip or close to break-even, say so plainly. If the history and the replays disagree, say that too. Do not dress it up.
- **A refusal at any stage ends the trade** until the user changes the plan. Give the reason and the fix. Never loosen a limit, widen a stop or shrink a stop to make something pass.
- **A BLOCK at stage 7 is final** for that order.
- **Stale means start over.** If the price has moved on or the plan is from another day, re-run from the stage that changed.

## Stopping point

After a PASS, show the trade as a plain-words ticket: buy N shares of TICKER at about the entry, stop, target, max loss at the stop, flat by 3:55 PM. Say that a PASS is a rules check, not a recommendation, and that the user places the order themselves in their own broker, paper account first. This skill never places, approves or schedules an order. Offer to set reminders for the stop, the target and 3:55 PM.

## Rules

- Plain numbers only. Never print a P&L, a return or a projected profit.
- Say "matched a rule", never "a buy", "a winner" or "a sure thing".
- Free price data is unofficial and can lag. Say so when a minute matters.
- A stop is a plan, not a guarantee. Say it once.
- Simulated odds are not predictions. Say it once.
- Long side only. No options, margin, short selling or leverage unless the user turns them on and confirms.
- Day-trading gains are short-term gains and wash sales are likely. Say once that this is not tax advice.

## Never

Never place an order. Never tell the user what to buy. Never promise money. Never skip the risk check.

## Safety

Education and tooling, not financial advice. Paper trading first. Only money the user can afford to lose.