import { expect, test } from 'claude-code/testing'

import { bar } from './register'

test('bar fills by percent and clamps', () => {
  expect(bar(0)).toBe('░'.repeat(20))
  expect(bar(50)).toBe('█'.repeat(10) + '░'.repeat(10))
  expect(bar(150)).toBe('█'.repeat(20))
})
