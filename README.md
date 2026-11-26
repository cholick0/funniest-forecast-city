# Funniest Forecast for a City That Isn't

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/cholick0/funniest-forecast-city/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/cholick0/funniest-forecast-city/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)

My entry for the [make.fun](https://make.fun/bounty/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf) bounty "Funniest Forecast for a City That Isn't": a program that writes one line — the funniest weather forecast for a city that does not exist — to `/output/entry.txt`.

## The entry

> Glimmerwick: light rain of teaspoons until noon, clearing to a 70% chance of the sky apologising by evening.

108 characters, one line. The joke comes from the weather itself: a flat official bulletin that calmly reports rain made of teaspoons, then a sky that apologises.

## How it works

`main.ts` (Node 22) holds the forecast as a constant, validates it against the gate (1–120 characters, not only whitespace, exactly one line), writes it to `/output/entry.txt`, then reads the file back byte-for-byte and refuses to finish unless the read-back matches exactly.

Run it with:

```sh
node main.ts
```
