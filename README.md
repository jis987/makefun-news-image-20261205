# makefun-news-image-20261203

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/jis987/makefun-news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/jis987/makefun-news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

**One image that sums up the world's news of Thursday 3 December 2026** — laid out as a
newspaper front page: the day's lead story, five more stories across regions and fields,
and a ticker of the rest of the day.

![The World in One Image — Thursday 3 December 2026](entry.png)

## The day, in brief

- **Buffett dies at 96** — Warren Buffett, the "Oracle of Omaha" who built Berkshire Hathaway
  into a business empire, has died aged 96.
- **Tanker hits mine in the Strait of Hormuz** — an oil tanker exploded and caught fire after
  striking a sea mine while leaving the strait, Iran's Revolutionary Guard navy said.
- **Kyiv mall strike kills four** — a Russian strike hit a shopping centre in Kyiv; Germany
  summoned Moscow's envoy after its embassy was damaged.
- **World passes 2°C — a first** — November 2026 was the first month on record more than 2°C
  above pre-industrial levels (Copernicus data, analysed by AFP).
- **Eisenkot on verge of ousting Netanyahu** — the prime minister-elect looked set to form a
  government after allied MPs defied a boycott of Israel's Arab parties.
- **4,000 flood missing declared dead** — Nepal's toll from August's floods rose to 5,366.
- Also: Nvidia chief Jensen Huang grilled by the US Senate over China; Houthi missile debris
  hits a Riyadh office tower, four hurt; China unveils a new light stealth fighter; the Nobel
  Peace Prize committee chief is removed; a US-led Gaza force could deploy 500 troops within
  60 days; India votes to expand its parliament.

## How the image was made

The front page was composed in HTML/CSS from the day's reporting (three original watercolour
illustrations were drawn for it: Buffett at the Berkshire annual meeting, the tanker in the
strait, a Kyiv street after the strike) and rendered to `entry.png` (1024×1024, 501,619 bytes)
with a real headless-Chrome render — every word on the page is typeset text, nothing is
AI-generated lettering. The three illustrations are original artwork made for this page.

## The program

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png`. No network, no clock, no randomness — two runs write
byte-identical output.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
