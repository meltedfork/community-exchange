import { buildIcs, formatTime, formatTimeRange } from './eventTime'
import { event as baseEvent } from '~/test/fixtures/events'

// Semicolon and comma on purpose: the calendar file must escape them
const event = {
  ...baseEvent,
  title: 'Free Art Supplies; winter edition',
  description: 'Yarn, paper, more',
}

describe('formatTime', () => {
  it('drops :00 on the hour', () => {
    expect(formatTime('2026-12-05T14:00:00-06:00')).toBe('2pm')
  })

  it('keeps minutes when they are not :00', () => {
    expect(formatTime('2026-05-16T13:30:00-05:00')).toBe('1:30pm')
  })

  it('shows Chicago time even when the timestamp is UTC', () => {
    // 20:00 UTC in December is 2pm in Chicago
    expect(formatTime('2026-12-05T20:00:00Z')).toBe('2pm')
  })
})

describe('formatTime with bad input', () => {
  it('returns an empty string instead of throwing', () => {
    expect(formatTime('not a date')).toBe('')
    expect(formatTime(undefined)).toBe('')
    expect(formatTime('')).toBe('')
  })
})

describe('formatTimeRange', () => {
  it('joins start and end with "to"', () => {
    expect(formatTimeRange(event.starts_at, event.ends_at)).toBe('2pm to 4pm')
  })

  it('shows just the start when the end is missing or bad', () => {
    expect(formatTimeRange(event.starts_at, undefined)).toBe('2pm')
    expect(formatTimeRange(event.starts_at, 'oops')).toBe('2pm')
  })

  it('is empty when the start is missing or bad', () => {
    expect(formatTimeRange('oops', event.ends_at)).toBe('')
  })
})

describe('buildIcs', () => {
  const ics = buildIcs(event)

  it('uses CRLF line endings, as the calendar format requires', () => {
    expect(ics.endsWith('\r\n')).toBe(true)
    expect(ics.split('\r\n')[0]).toBe('BEGIN:VCALENDAR')
  })

  it('writes start and end in UTC', () => {
    expect(ics).toContain('DTSTART:20261205T200000Z')
    expect(ics).toContain('DTEND:20261205T220000Z')
  })

  it('gives the event a stable unique id', () => {
    expect(ics).toContain('UID:2026-12-05-supplies@communityexchange.art')
  })

  it('escapes commas and semicolons', () => {
    expect(ics).toContain('SUMMARY:Free Art Supplies\\; winter edition')
    expect(ics).toContain(
      'LOCATION:Foobar Room\\, Foobar Library\\, 123 Example Street\\, Springfield IL 00000'
    )
  })

  it('includes the map link', () => {
    expect(ics).toContain('URL:https://example.com/map')
  })
})

describe('buildIcs with optional fields missing', () => {
  const { map_url, description, ...bare } = event
  const ics = buildIcs(bare)

  it('leaves out the URL line when there is no map link', () => {
    expect(ics).not.toContain('URL:')
  })

  it('never writes "undefined" into the file', () => {
    expect(ics).not.toContain('undefined')
  })
})
