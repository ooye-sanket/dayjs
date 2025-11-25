import dayjs from '../../src/index.js'

describe('Issue #2980 - undefined input should be invalid', () => {
  test('dayjs(undefined) should be Invalid Date', () => {
    const d = dayjs(undefined)
    expect(d.isValid()).toBe(false)
    expect(d.format('YYYY-MM-DD')).toBe('Invalid Date')
  })

  test('dayjs(null) should remain Invalid Date', () => {
    expect(dayjs(null).isValid()).toBe(false)
  })

  test('dayjs("") should remain Invalid Date', () => {
    expect(dayjs("").isValid()).toBe(false)
  })
})
