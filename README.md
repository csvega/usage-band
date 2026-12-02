# usage-band

[한국어](#한국어) · [English](#english)

```
구간 ████████░░░░░░░░░░░░ 42% (12/2 18:00 리셋)        주간 ██████░░░░░░░░░░░░░░ 30% (12/6 09:00 리셋)
```

## 한국어

Claude Code 프롬프트 위에 사용량을 막대 두 개로 한 줄에 보여 주는 mod입니다. 왼쪽은 5시간 구간 사용량, 오른쪽은 주간 사용량이며, 각각 퍼센트와 리셋 시각을 함께 표시합니다.

막대 색상:

| 사용량 | 색 |
| --- | --- |
| 50% 미만 | 초록 |
| 50% 이상 | 노랑 |
| 70% 이상 | 주황 |
| 90% 이상 | 빨강 |

Claude Code가 새 사용량 수치를 받을 때마다 저절로 갱신됩니다. Claude 구독 계정이 필요합니다. API 키로 쓰면 수치가 없어 표시되지 않으며, 세션을 시작한 뒤 첫 응답이 오기 전까지는 보이지 않습니다.

### 설치

Claude Code 터미널 세션의 프롬프트에서:

```
/plugin install usage-band --marketplace csvega/usage-band
```

marketplace 추가를 물으면 `y`, 범위는 user를 고르면 모든 세션에서 켜집니다.

셸에서:

```
claude plugin install usage-band --marketplace csvega/usage-band
```

데스크톱 앱: 프롬프트 옆 + → Plugins → Add marketplace에 `csvega/usage-band` 입력 → Add plugin.

## English

A Claude Code mod that shows your rate-limit usage as two bars in one line above the prompt: the 5-hour window on the left and the weekly window on the right, each with its percentage and reset time.

Bar colors:

| Usage | Color |
| --- | --- |
| under 50% | green |
| 50% or more | yellow |
| 70% or more | orange |
| 90% or more | red |

It updates whenever Claude Code receives new usage figures. It needs a Claude subscription: with an API key there are no figures and the band stays hidden. It also stays hidden until the first response of a session.

### Install

At the prompt of a Claude Code terminal session:

```
/plugin install usage-band --marketplace csvega/usage-band
```

Answer `y` to add the marketplace, then pick the user scope to load it in every session.

From a shell:

```
claude plugin install usage-band --marketplace csvega/usage-band
```

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `csvega/usage-band`, then Add plugin.
