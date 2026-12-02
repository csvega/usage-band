# usage-band

A Claude Code mod that shows your rate-limit usage as two bars in one line above the prompt: the 5-hour window on the left and the weekly window on the right, each with its percentage and reset time. Bars turn yellow at 70% and red at 90%. It updates whenever Claude Code receives new usage figures, and needs a Claude subscription (the figures are empty otherwise, and the band stays hidden until the first response of a session).

```
구간 ████████░░░░░░░░░░░░ 42% (12/2 18:00 리셋)        주간 ██████░░░░░░░░░░░░░░ 30% (12/6 09:00 리셋)
```

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install usage-band --marketplace csvega/usage-band
```

Answer `y` to add the marketplace, then pick a scope (user scope loads it in every session).

From a shell:

```
claude plugin install usage-band --marketplace csvega/usage-band
```

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `csvega/usage-band`, then Add plugin.
