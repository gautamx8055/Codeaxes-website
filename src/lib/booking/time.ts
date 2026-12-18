import type { BookingConfig } from './config';
const formatters = new Map<string, Intl.DateTimeFormat>();
function formatter(zone: string) {
  let f = formatters.get(zone);
  if (!f) {
    f = new Intl.DateTimeFormat('en-CA', {
      timeZone: zone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    });
    formatters.set(zone, f);
  }
  return f;
}
export function localParts(time: number, zone: string) {
  const p = Object.fromEntries(
    formatter(zone)
      .formatToParts(new Date(time))
      .filter((p) => p.type !== 'literal')
      .map((p) => [p.type, Number(p.value)]),
  );
  return { year: p.year, month: p.month, day: p.day, hour: p.hour, minute: p.minute, second: p.second };
}
export function dateInZone(time: number, zone: string) {
  const p = localParts(time, zone);
  return `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`;
}
export function addDate(date: string, days: number) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
/** Return both instants for a repeated local time; none for a skipped DST time. */
export function zonedInstants(date: string, minute: number, zone: string): number[] {
  const [year, month, day] = date.split('-').map(Number),
    hour = Math.floor(minute / 60),
    min = minute % 60;
  const naive = Date.UTC(year, month - 1, day, hour, min);
  const offsets = new Set<number>();
  for (const shift of [-36, -12, 0, 12, 36]) {
    const sample = naive + shift * 3600000,
      p = localParts(sample, zone);
    offsets.add(
      Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(sample / 1000) * 1000,
    );
  }
  return [...offsets]
    .map((offset) => naive - offset)
    .filter((time) => {
      const p = localParts(time, zone);
      return p.year === year && p.month === month && p.day === day && p.hour === hour && p.minute === min;
    })
    .sort((a, b) => a - b);
}
export function candidateSlots(c: BookingConfig, now = Date.now()) {
  const first = dateInZone(now, c.timeZone),
    slots: { start: string; end: string; busyStart: string; busyEnd: string }[] = [];
  const earliest = now + c.noticeHours * 3600000,
    latest = now + c.horizonDays * 86400000;
  for (let i = 0; i <= c.horizonDays + 1; i++) {
    const date = addDate(first, i),
      day = new Date(`${date}T12:00:00Z`).getUTCDay();
    if (!c.weekdays.includes(day) || c.blockedDates.includes(date)) continue;
    for (let minute = c.startMinute; minute + c.duration <= c.endMinute; minute += c.step) {
      for (const start of zonedInstants(date, minute, c.timeZone)) {
        const end = start + c.duration * 60000;
        if (start < earliest || start > latest) continue;
        slots.push({
          start: new Date(start).toISOString(),
          end: new Date(end).toISOString(),
          busyStart: new Date(start - c.bufferBefore * 60000).toISOString(),
          busyEnd: new Date(end + c.bufferAfter * 60000).toISOString(),
        });
      }
    }
  }
  return slots.sort((a, b) => a.start.localeCompare(b.start));
}
export const intersects = (aStart: string, aEnd: string, bStart: string, bEnd: string) =>
  Date.parse(aStart) < Date.parse(bEnd) && Date.parse(bStart) < Date.parse(aEnd);
