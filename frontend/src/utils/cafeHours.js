/** Interpret opening times in the café timezone, never the visitor's timezone. */
export function isCafeOpenNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(date)
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]))
  const weekend = values.weekday === 'Sat' || values.weekday === 'Sun'
  const minutes = Number(values.hour) * 60 + Number(values.minute)
  return minutes >= (weekend ? 9 : 8) * 60 && minutes < (weekend ? 23 : 22) * 60
}
