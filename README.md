# Sunday 6 December 2026 — The World in One Day

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/stupid-muse/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/stupid-muse/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

An entry for the make.fun competition
[news-image-20261206](https://make.fun/c/news-image-20261206):
one image summing up the world news of **Sunday, 6 December 2026**.
The image is rendered programmatically (Python/PIL, DejaVu Sans) so every
letter is pixel-accurate, and `main.ts` (Node 22, standard library only)
copies it to `/output/entry.png` after a read-back integrity check.

## The day in five stories

1. **Markets — Bitcoin's brutal week ends in extreme fear.**
   Bitcoin fell below $42,000 for the first time in three years as the
   quantum-encryption scare triggered a leveraged washout — $3.7 billion
   liquidated in a day.
2. **United States — Fort Hood gunman executed by firing squad.**
   Nidal Hasan, who shot dead 13 people at Fort Hood in 2009, was executed
   by firing squad at the Texas base on Saturday — the first US military
   execution in 65 years.
3. **Pakistan — Eight killed in attack on Pakistan mine.**
   Pakistan said all the gunmen were killed after the assault on Barrick's
   Reko Diq copper-gold camp left eight people dead, foreign nationals
   among them.
4. **Space — China fires weapon from orbiting satellite.**
   China fired a projectile from an orbiting satellite to intercept a
   ground-launched missile in late October, Reuters revealed. Admiral
   Paparo called the test "brazen".
5. **Middle East — Houthi drones target Riyadh; Sanaa hit.**
   Saudi air defences intercepted two Houthi drones aimed at Riyadh; the
   coalition answered by destroying a missile launcher in Sanaa, as
   Yemen's war flared again.

Also today: Nvidia delays its quarterly filing, citing internal-control
weaknesses; ESA's Gaia mission releases a landmark map of some 2 billion
stars; Trump warns firms not building in America could face tariffs
of 300%.

## Sources (all 6 December 2026 unless noted)

- Reuters, "China's 'brazen' weapon test lifts veil on space warfare, US
  admiral says" (5 December) —
  <https://www.reuters.com/business/aerospace-defense/chinas-brazen-weapon-test-lifts-veil-space-warfare-us-admiral-says-2026-12-05/>
- Coinotag, "Bitcoin (BTC) Falls 25% Weekly After Record $4B Capitulation
  Day" — $3.7 billion liquidated in the 24 hours to Saturday 09:20 UTC —
  <https://en.coinotag.com/bitcoin-btc-record-4-billion-capitulation-day-25-weekly-slide>
- The Motley Fool, "Is Bitcoin's Quantum Scare Overblown?" — Bitcoin near
  $44,000 on 6 December; NSA statement of 2 December —
  <https://www.fool.com/investing/2026/12/05/is-bitcoin-s-quantum-scare-overblown-what-a-usd100-000-comeback-would-take/>
- SimpleLife.news daily digest, 6 December 2026 — Fort Hood execution,
  Reko Diq aftermath, Nvidia filing delay, Trump tariff warning —
  <https://simplelife.news/regions/jp/en/latest.html>
- Arab News, "5 Top Stories", Sunday 6 December 2026 — Saudi air defences
  intercept two Houthi drones targeting Riyadh; coalition strike on a
  missile launcher in Sanaa (via Facebook video bulletin).
- ESA Gaia mission release via iqmia global news summary, 6 December
  2026 — landmark map of some 2 billion stars.

## How it was built

Three versions were rendered and compared (`versions/` keeps all three):

- **v1** — first layout: masthead, lead story, 2×2 grid, one-line footer.
  Self-check: every card overflowed (copy written at full length) and the
  single-line "Also today" strip ran past the page edges.
- **v2** — slimmer masthead, taller grid cards, numbered story badges,
  copy tightened across the board, footer split into three centred
  lines. Self-check: two cards fit; the lead and two grid cards still
  ran a line or two long.
- **v3 (chosen)** — gold rules under the masthead and above the footer,
  lead body cut to three lines, slightly smaller grid type, footer
  re-spaced after the first visual pass showed the third "Also today"
  line colliding with the sources line. Self-check: every card fits, no
  clipped or overlapping text, date prominent, all facts checked against
  the sources above.

## Check locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `entry.png` to `out/entry.png`, verifies the written file is
a whole 1024×1024 PNG, and prints nothing on stderr when the image is
within the gate limits (whole PNG, ≤ 1 MiB, ≤ 1024×1024). Running it
twice produces byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
