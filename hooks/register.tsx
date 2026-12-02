import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Limit } from '../types'

const limits = atom({ plugin: 'usage-band', key: 'limits' } as const, [] as Limit[])
const WIDTH = 10

export const bar = (pct: number) => {
  const n = Math.max(0, Math.min(WIDTH, Math.round((pct / 100) * WIDTH)))
  return '█'.repeat(n) + '░'.repeat(WIDTH - n)
}

const color = (pct: number) =>
  pct >= 90 ? 'red' : pct >= 70 ? '#FFA500' : pct >= 50 ? 'yellow' : 'green'

const resetLabel = (iso?: string) => {
  if (!iso) return ''
  const d = new Date(iso)
  const hm = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  return ` (resets ${d.getMonth() + 1}/${d.getDate()} ${hm})`
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const r = await next(e)
    const { rateLimits } = await $.session.usage()
    await update($, limits, () => rateLimits)
    return r
  })

  on('session.measure', async ($, e, next) => {
    if (e.changed.includes('rateLimits')) await update($, limits, () => e.rateLimits)
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const all = await read($, limits)
    const five = all.find(l => l.kind === 'five_hour')
    const week = all.find(l => l.kind === 'seven_day')
    if (e.props.hasSurvey || (!five && !week)) return next(e)

    const { Box, Text } = $.ui.resolve(e)
    const cell = (label: string, l?: Limit) =>
      l ? (
        <Text>
          {label} <Text color={color(l.percentUsed)}>{bar(l.percentUsed)}</Text> {l.percentUsed}%
          <Text dimColor>{resetLabel(l.resetsAt)}</Text>
        </Text>
      ) : (
        <Text dimColor>{label} -</Text>
      )

    return (
      <Box justifyContent="space-between" flexGrow={1}>
        {cell('Session', five)}
        {cell('Weekly', week)}
      </Box>
    )
  })
}
