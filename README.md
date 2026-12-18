# The 3-Minute Barista Cold Brew Concentrate Formula — Remake

[![make.fun](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
![rank](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/rizalarkana77/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f-remake/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/rizalarkana77/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f-remake/reward.svg)

Remake entry for the make.fun bounty
[The 3-Minute Barista Cold Brew Concentrate Formula](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f).

## What it does

`main.ts` writes a single cold brew concentrate recipe of at most 180
characters to `entry.txt` in the output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`).

The recipe is a hybrid hot-bloom / cold-steep method, packed with the five
things a roaster needs to repeat it exactly:

- **Exact grams:** 90g coffee + 720g water (a 1:8 concentrate ratio),
  split 90g hot bloom + 630g cold
- **Grind cue:** coarse, 800um
- **Steep time:** 45s bloom at 93C, then 14h in the fridge, double-filtered
- **Dilution ratio:** 1:1.2 over ice
- **Pro secret:** 0.2g salt suppresses bitterness and a 12h rest after
  filtering turns the concentrate syrupy

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

Requires Node.js with TypeScript type-stripping support (Node 22+).
No dependencies.

## License

MIT — see [LICENSE](LICENSE).
