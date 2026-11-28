# DealHound — Black Friday & Cyber Monday 2026

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Ardikhj/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Ardikhj/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A real Black Friday / Cyber Monday deal finder: **51 deals**, each read on 28 Nov 2026 in a published deals roundup that names the store and the price — The Shortcut, Popular Science, Benzinga/TradingView, blackfriday.studio, CNN Underscored, Bon Appétit and others. Every deal shows its product, store, sale price, usual price, discount, store link, check time and source, plus an honest verdict (all-time low / strong / good / routine sale).

## What it does

- Search across all 51 deals, filter by category (TVs, Audio, Laptops, Tablets, Gaming, Phones, Wearables, Home, Kitchen, Toys, Streaming, PC parts), store and minimum discount.
- Sort by biggest discount %, biggest $ saving, lowest or highest price.
- A page for every deal, with the same product compared across stores when it is listed twice (AirPods Pro 3 at four stores; MacBook Neo at Amazon vs Target).
- Static files only — no build step, no network request. Serve `app/` with any static server and open `app/index.html`.

## How prices were checked

Each deal was read on 28 Nov 2026 (03:45 UTC) in a deals source that names the store. The source is printed on every deal card and detail page. “All-time low” is claimed only where a source says the price is the lowest tracked; small cuts are labelled “routine sale” with the reason in the note. Prices change fast — the store link is the final word. See `app/data.js` for the full list with sources and check times.

## Run it

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

Hand it in:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built for the [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01) bounty on make.fun. My referral link: https://make.fun/r/w0ek3axk
