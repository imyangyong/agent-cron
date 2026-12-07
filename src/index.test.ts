import { describe, expect, it } from 'vitest'
import { hello } from './index'

describe('hello', () => {
  it('returns default greeting', () => {
    expect(hello()).toBe('Hello, agent-cron!')
  })

  it('greets custom name', () => {
    expect(hello('world')).toBe('Hello, world!')
  })
})
