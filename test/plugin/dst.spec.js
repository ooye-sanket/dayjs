import dayjs from '../../../src/index.js'
import utc from '../../../src/plugin/utc/index.js'
import timezone from '../../../src/plugin/timezone/index.js'

dayjs.extend(utc)
dayjs.extend(timezone)

describe('Timezone DST correctness', () => {

  test('Europe/London DST offset should be +60 minutes in July', () => {
    const input = '2020-07-30T12:00:00Z'
    const d = dayjs.tz(input, 'Europe/London')
   
    expect(d.format('YYYY-MM-DD HH:mm')).toBe('2020-07-30 13:00')
  })
  test('America/New_York DST offset should be -240 minutes in July', () => {
    const input = '2020-07-30T12:00:00Z'
    const d = dayjs.tz(input, 'America/New_York')

    expect(d.format('YYYY-MM-DD HH:mm')).toBe('2020-07-30 08:00')
  })
  test('startOf("day") should not rollback date in timezone', () => {
    const input = '2025-11-07T23:00:00Z'
    const d = dayjs.tz(input, 'Europe/Berlin')
    const start = d.startOf('day')
  
    expect(start.format('YYYY-MM-DD HH:mm')).toBe('2025-11-08 00:00')
  })
})
