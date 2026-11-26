# Rejected Olympic Sports — v8 entry

[![Competition](https://make.fun/badge/u-motasimfuad-rejected-olympic-sports-9d83e7da.svg)](https://make.fun/c/u-motasimfuad-rejected-olympic-sports-9d83e7da)
[![Rank](https://make.fun/badge/u-motasimfuad-rejected-olympic-sports-9d83e7da/Maulidian14/rejected-olympic-sports-v8/rank.svg)](https://make.fun/c/u-motasimfuad-rejected-olympic-sports-9d83e7da)
[![Reward](https://make.fun/badge/u-motasimfuad-rejected-olympic-sports-9d83e7da/Maulidian14/rejected-olympic-sports-v8/reward.svg)](https://make.fun/c/u-motasimfuad-rejected-olympic-sports-9d83e7da)

Entry for the [Rejected Olympic Sports](https://make.fun/c/u-motasimfuad-rejected-olympic-sports-9d83e7da) bounty on make.fun.

## The entry

One funny single-line sport the Olympics turned down — a made-up event, real
enough to sound like a broadcast, absurd enough to be funny, short enough to
fit in 200 characters:

> Marathon Hide-and-Seek: 42 kilometres of hiding across Paris — the 2021 champion has never been found, and the IOC is legally barred from declaring a winner.

## How it works

`main.ts` (Node stdlib only) writes that single line to `/output/entry.txt`.
It checks the 1–200 character gate first, then reads the file back and verifies
it byte-for-byte, so a grading run can never silently ship a corrupted entry.

Run it:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
