---
name: "dailyclip-trend-research"
description: "Find what is being talked about in GTA 6 and gaming in the last 7 days and turn it into Short ideas. Use for 'what's trending', 'this week's news' or 'find topics'."
---

# DailyClip trend research

Adapted from the MIT-licensed niche-research skill in https://github.com/charlie947/social-media-skills, rebuilt for the DailyClip channel. It uses web search only. It does not log in anywhere or scrape.

## Step 1. Niche
Default niche: GTA 6 (PS5). If the user names another topic (for example another game), use that. Use today's real date for every search.

## Step 2. Search
Run separate web searches for the last 7 days, such as:
- '[topic] news'
- '[topic] update patch'
- '[topic] tips tricks'
- '[topic] glitch OR easter egg'
- '[topic] rumor OR leak'
Open the best results and check the visible publish date. Drop anything older than 7 days or without a clear date.

## Step 3. Sort into themes
Group items into themes. Keep themes with real attention, a clear debate, or something new a player can show in their own footage.

## Step 4. Output
First line: 'As of [today's date]'. Then a table with the columns:
| Topic | Source and date | What is reported | Confirmed or rumor | Short idea (hook line) | Footage the user would need | Risk (spoiler, copyright, rumor) |
End with a coverage note naming the searches used and any gaps. Say if fewer than 5 themes qualify; do not pad.
Add a 'top 3 for this week' line, favoring topics the user can show with their own captures.

## Rules
- Never invent links, dates or facts. Rumors and leaks are labeled 'reported, not confirmed' or left out. Never show leaked footage or spoil the story.
- Do not use or recommend scraping comments or logging into platforms.
- Cite each claim to the source found. List the source links.
- Official sources (the publisher, platform) outrank rumor sites. Say which a claim came from.
- No em dashes.