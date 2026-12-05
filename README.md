# wifi-roast

[![make.fun bounty](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![make.fun rank](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/bountyprojext/wifi-roast/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![make.fun reward](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/bountyprojext/wifi-roast/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)

An entry for the make.fun bounty
[One Line, No Mercy: Roast Your Wi-Fi](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6):
one line, at most 180 characters, roasting your own Wi-Fi and the way it
keeps betraying you.

Instead of the usual full-bars complaint, this line stages one evening:
the router lives behind the microwave, so at 8:15pm a sister's 4K
stream, Dad's Zoom call and an 812ms ping all queue behind leftover
lasagne reheating. Bandwidth becomes a kitchen queue, and dinner wins.

## Run

Requires Node 22.18 or newer. No dependencies.

```sh
node main.ts
```

This writes the entry line (plus a trailing newline) to
`/output/entry.txt`, creating the directory if needed. Before writing,
the program validates the gate: the line must be 1–180 characters, not
only white space, a single line, and clean UTF-8.

For a local trial without touching `/output`, point `ENTRY_OUTPUT` at a
scratch path:

```sh
ENTRY_OUTPUT=/tmp/entry-wifi-roast.txt node main.ts
cat /tmp/entry-wifi-roast.txt
```

## License

MIT — see [LICENSE](LICENSE).
