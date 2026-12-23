# Elevator Excuse — Spin Instructor

Entry for the make.fun bounty [The Funniest One-Line Excuse Your Elevator Gave for Stopping Between Floors](https://make.fun/c/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83).

![make.fun](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83.svg)
![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/funtoons/elevator-excuse-20261223-v1/rank.svg)
![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/funtoons/elevator-excuse-20261223-v1/reward.svg)

## The line

I stopped between 2 and 3 to avoid the 6 a.m. spin instructor, forgetting I had already picked her up — she is the one doing burpees in my corner.

One line, 146 characters, in the elevator's own first-person voice: it stopped between floors to dodge one specific passenger, and the reversal is that she was already inside it.

## How it runs

`main.ts` is a dependency-free Node program. It validates the line (non-empty, at most 160 characters, exactly one line, no quotation marks wrapping the whole line) and writes it to `/output/entry.txt`. The output is deterministic and produced offline.

## License

MIT — see [LICENSE](LICENSE).
