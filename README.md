# makefun-news-image-20261205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/jis987/makefun-news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/jis987/makefun-news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

**One image that sums up the world's news of Saturday 5 December 2026** — laid out as a
newspaper front page: the day's lead story, two pictured stories, 24 brief stories across
regions and fields, six illustrated scenes and a ticker of the rest of the day. 33 stories
in all, every one sourced on the page.

![The World in One Image — Saturday 5 December 2026](entry.png)

## The day, in brief

- **Jet down in the Gulf** — a US F-16 crashed near the Strait of Hormuz; its pilot was
  rescued with the help of an unmanned drone boat. Iran claimed another US F-16 shot it
  down; Tehran said it would strike US bases in the region. (Reuters / AP / Al Jazeera)
- **Strikes kill 12 in Kyiv and hit a Dnipro dam** — Russian missiles struck the capital
  and a dam on the Dnipro river. (Reuters)
- **Probe tastes an asteroid** — China's Tianwen-2 sampled near-Earth asteroid
  Kamo'oalewa, the smallest body ever sampled. (Xinhua)
- **Riyadh answers the Houthis** — Saudi Arabia announced a military response, citing
  civilian protection. (Reuters)
- **Tanker attacked off Fujairah** — another tanker was hit near Fujairah. (UKMTO)
- **Nvidia misses its SEC filing** — shares fell 7.8% on the expected filing delay.
  (Semafor)
- **Wall Street slides on AI fears** — Dow −0.8%, S&P −1.5%, Nasdaq −2.4%. (AFP)
- **Jobs shock: 6,000 lost** — November payrolls fell against a forecast +90,000 gain;
  unemployment 4.0%. (BLS)
- **OpenAI trails its revenue goal** — about $50bn annualised, ~20% below its Q4 target.
  (Wall Street Journal)
- **Waltz named press secretary** — Trump picked UN ambassador Mike Waltz. (AP)
- **Bolton jailed for six months** — over classified material used in his memoir. (AP)
- **Fort Hood gunman executed** — Nidal Hasan was executed by firing squad. (AP)
- **Trump pardons Billie Holiday** — posthumous pardon over a 1950s drug conviction. (AP)
- **MI6 chief warns of AI catastrophe** — "potentially catastrophic" AI risks. (Reuters)
- **Investor: AI could end humanity** — an Anthropic investor warned of extinction within
  a few years. (Anthropic)
- **Cognition raises $3bn at $78bn** — Devin's maker raised over $3bn. (Company reports)
- **Alibaba opens a giant AI model** — Qwen4-35B, open model, million-token context.
  (Alibaba)
- **HIV drug reaches Zambia for $40** — generic lenacapavir, nearly 100% effective, at
  ~$40 a person a year. (Global Fund)
- **Lagarde offered the WEF chair** — the Forum board's unanimous choice. (WEF)
- **West presses Putin for a talks date** — EU, NATO and Kyiv urged Moscow to set one.
  (Reuters)
- **Moscow summons Western envoys** — over an alleged leaked call transcript. (Reuters)
- **France halves Russian tourist visas** — to be halved, 2025–2027. (French government)
- **France deports climate academic** — Andreas Malm, after a night detained in Paris.
  (French government)
- **Papua riots kill 64; 11,100 flee** — riots left 64 dead, 69 hurt. (Indonesian police)
- **Tunnel truck fire kills 26** — a truck fire in a Fujian tunnel. (Xinhua)
- **23 migrants die off Tunisia** — 23 migrants died as their boat sank.
  (Tunisian authorities)
- **Gunmen kill 8 at Reko Diq mine** — eight killed; hostages include two Australians. (AP)
- Also: Platini sues FIFA over 2015 events; Dior shows Irish tweed, linen and lace in
  Dublin; a NASA astronaut will run the Memphis marathon on the space-station treadmill;
  Ireland qualify for the 2027 Women's World Cup; Man Utd–Coventry delayed 95 minutes by
  a fan blockade; a Princeton researcher was freed from ICE detention after a judge's
  ruling.

## How the image was made

The front page was composed in HTML/CSS from the day's reporting (twelve original
watercolour illustrations were drawn for it: the F-16 over the Gulf, Kyiv under fire, the
asteroid probe, and nine small scenes from markets to a marathon in orbit) and rendered
to `entry.png` (1024×1024, 536,826 bytes) with a real headless-Chrome render — every word
on the page is typeset text, nothing is AI-generated lettering. The twelve illustrations
are original artwork made for this page.

## The program

`main.ts` (Node 22, standard library only) validates `entry.png` — PNG signature, IHDR
dimensions and the IEND trailer — then copies it to `$MAKEFUN_OUTPUT_DIR/entry.png`.
No network, no clock, no randomness — two runs write byte-identical output.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
