export const EVENT_TIME_ZONE = 'America/Chicago'

// A Date for a valid timestamp, or null for a missing or bad one.
// Formatting an invalid date throws, which would crash the whole page.
export function parseDate(iso) {
  if (!iso) return null
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? null : date
}

// "2pm" or "1:30pm", in Oak Park time no matter where the visitor is.
// Empty string for a missing or bad timestamp.
export function formatTime(iso) {
  const date = parseDate(iso)
  if (!date) return ''
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: EVENT_TIME_ZONE,
    hour: 'numeric',
    minute: '2-digit',
  }).formatToParts(date)
  const get = (type) => parts.find((p) => p.type === type)?.value ?? ''
  const minute = get('minute')
  return `${get('hour')}${minute === '00' ? '' : `:${minute}`}${get('dayPeriod').toLowerCase()}`
}

// "2pm to 4pm"; just "2pm" without a valid end; empty without a valid start
export function formatTimeRange(startsAt, endsAt) {
  const start = formatTime(startsAt)
  const end = formatTime(endsAt)
  if (!start) return ''
  return end ? `${start} to ${end}` : start
}

// iCalendar (.ics) file for "Add to calendar"
const icsDate = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
const icsText = (value = '') =>
  String(value).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')

export function buildIcs(event) {
  const location = [event.room, event.venue, event.address].filter(Boolean).join(', ')
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//The Community Exchange//Events//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.id}@communityexchange.art`,
    `DTSTAMP:${icsDate(new Date().toISOString())}`,
    `DTSTART:${icsDate(event.starts_at)}`,
    `DTEND:${icsDate(event.ends_at)}`,
    `SUMMARY:${icsText(event.title)}`,
    `DESCRIPTION:${icsText(event.description)}`,
    `LOCATION:${icsText(location)}`,
    event.map_url ? `URL:${event.map_url}` : null,
    'END:VEVENT',
    'END:VCALENDAR',
  ].filter(Boolean)
  return lines.join('\r\n') + '\r\n'
}

export function downloadIcs(event) {
  const blob = new Blob([buildIcs(event)], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${event.id}.ics`
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
