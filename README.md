# The World in One Day — 6 December 2026

[![news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/Wanxt27/news-image-20261206-entry/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/Wanxt27/news-image-20261206-entry/reward.svg)](https://make.fun/bounty/news-image-20261206)

One image that sums up the world's news of **Sunday, 6 December 2026**: a dense
one-page newspaper front page — masthead, six lead stories, and 94 more in brief —
**100 verified stories** in total, from every region and every beat.

## The six biggest stories of the day

1. **Fort Hood gunman executed by firing squad** — Maj. Nidal Hasan, who killed
   13 at the Texas base in 2009, is put to death; the first US military execution
   since 1961.
2. **Bitcoin crashes through $45,000 to about $43,100** — down roughly 25% in a
   week; $3.7bn of positions liquidated in 24 hours as the post-quantum crypto
   scare spreads.
3. **26 killed in expressway tunnel blaze in China** — a truck catches fire in a
   tunnel in eastern China; 26 people trapped inside are killed.
4. **Saudi coalition launches 'decisive response' as Houthis threaten Riyadh** —
   the Houthis threaten Riyadh sites and fire a missile at the capital.
5. **Eight hostages killed in attack on Barrick mine in Pakistan** — separatist
   gunmen storm the Reko Diq copper-gold project in Balochistan; an Australian
   and two South Africans are among the dead; all seven gunmen killed.
6. **F-16 pilot rescued by unmanned boat after jet goes down near Iran** — the
   pilot is safe after ejecting over the Strait of Hormuz; the US investigates
   whether friendly fire brought the jet down.

The other 94 stories cover the Iran war's shadow over Washington's shutdown talks,
the MI6 chief's 600,000 Russian dead figure, Kyiv struck for a fifth day running,
Gaza's storm-flooded tent camps, the Quad's 13 counter-terror principles, China's
satellite missile-interception test, the Nvidia filing delay and investigation,
TSMC's fifth Arizona fab, Hadjar's first F1 pole in Abu Dhabi, Utah's Big 12
comeback, Wembanyama's 40 in the NBA Cup, Pretorius's record cricket centuries,
Laurence Rosenthal's death at 100, and Greece's Arctic cold snap — every story
verified against reporting from Reuters, AP, BBC, Al Jazeera, Japan Today, SCMP,
The Verge, WSJ and others, first reported 6 December 2026.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), checking the PNG/JPEG
magic bytes, the 1 MiB size limit, and verifying the copy matches the source
by bytes and by sha256, logging its kind, size and sha256.
