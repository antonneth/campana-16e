import { ExamMilestone, SubjectConfig } from '../types/campaign';

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function escapeIcsText(raw: string): string {
  return raw
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function unescapeIcsText(raw: string): string {
  return raw
    .replace(/\\n/gi, '\n')
    .replace(/\\,/g, ',')
    .replace(/\\;/g, ';')
    .replace(/\\\\/g, '\\');
}

function parseStartTime(timeLabel: string): { h: number; m: number } | null {
  const m = timeLabel.match(/(\d{1,2}):(\d{2})/);
  if (!m) return null;
  const h = Math.min(23, Math.max(0, Number(m[1])));
  const min = Math.min(59, Math.max(0, Number(m[2])));
  return { h, m: min };
}

function addHours(
  dateKey: string,
  h: number,
  m: number,
  durationMinutes = 90
): { dateKey: string; h: number; m: number } {
  const [y, mo, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, (mo || 1) - 1, d || 1, h, m, 0);
  dt.setMinutes(dt.getMinutes() + durationMinutes);
  return {
    dateKey: `${dt.getFullYear()}-${pad2(dt.getMonth() + 1)}-${pad2(dt.getDate())}`,
    h: dt.getHours(),
    m: dt.getMinutes(),
  };
}

function toCompactDate(dateKey: string): string {
  return dateKey.replace(/-/g, '');
}

/**
 * Generates a valid Google Calendar "Add Event" URL pre-filled with title, date,
 * start/end times, notes, and location. Works on PC, Android, iPhone, and iPad.
 */
export function buildGoogleCalendarUrl(event: ExamMilestone): string {
  const title =
    event.eventKind === 'event'
      ? event.callLabel || event.subjectName
      : `${event.subjectName} · ${event.callLabel}`;
  const detailsParts = [
    event.subjectName && event.eventKind === 'event' ? `Área: ${event.subjectName}` : '',
    event.specialBadge ? `Etiqueta: ${event.specialBadge}` : '',
    event.notes || '',
    'Creado desde Campaña 16E',
  ].filter(Boolean);

  let datesParam = '';
  if (event.allDay) {
    const [y, mo, d] = event.dateKey.split('-').map(Number);
    const next = new Date(y, (mo || 1) - 1, (d || 1) + 1);
    const nextKey = `${next.getFullYear()}${pad2(next.getMonth() + 1)}${pad2(
      next.getDate()
    )}`;
    datesParam = `${toCompactDate(event.dateKey)}/${nextKey}`;
  } else {
    const startT = parseStartTime(event.timeLabel) || { h: 9, m: 0 };
    const endT = event.endTimeLabel
      ? parseStartTime(event.endTimeLabel)
      : null;
    const endObj = endT
      ? { dateKey: event.dateKey, h: endT.h, m: endT.m }
      : addHours(event.dateKey, startT.h, startT.m, 90);
    datesParam = `${toCompactDate(event.dateKey)}T${pad2(startT.h)}${pad2(
      startT.m
    )}00/${toCompactDate(endObj.dateKey)}T${pad2(endObj.h)}${pad2(endObj.m)}00`;
  }

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: datesParam,
    details: detailsParts.join('\n'),
  });
  if (event.location) params.set('location', event.location);
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Generates RFC 5545 iCalendar (.ics) content compatible with Apple Calendar (iPad/iPhone/Mac)
 * and Google Calendar import.
 */
export function buildIcsContent(
  events: ExamMilestone[],
  calendarName = 'Campaña 16E'
): string {
  const now = new Date();
  const dtStamp = `${now.getUTCFullYear()}${pad2(now.getUTCMonth() + 1)}${pad2(
    now.getUTCDate()
  )}T${pad2(now.getUTCHours())}${pad2(now.getUTCMinutes())}${pad2(
    now.getUTCSeconds()
  )}Z`;

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Campana16E//StudyCalendar//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcsText(calendarName)}`,
  ];

  for (const ev of events) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(ev.dateKey)) continue;
    const summary =
      ev.eventKind === 'event'
        ? ev.callLabel || ev.subjectName
        : `${ev.shortCode} · ${ev.subjectName} (${ev.callLabel})`;

    const descParts = [
      ev.notes || '',
      ev.specialBadge ? `Etiqueta: ${ev.specialBadge}` : '',
    ].filter(Boolean);

    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${ev.id}@campana16e.local`);
    lines.push(`DTSTAMP:${dtStamp}`);

    if (ev.allDay) {
      const [y, mo, d] = ev.dateKey.split('-').map(Number);
      const next = new Date(y, (mo || 1) - 1, (d || 1) + 1);
      const nextKey = `${next.getFullYear()}${pad2(next.getMonth() + 1)}${pad2(
        next.getDate()
      )}`;
      lines.push(`DTSTART;VALUE=DATE:${toCompactDate(ev.dateKey)}`);
      lines.push(`DTEND;VALUE=DATE:${nextKey}`);
    } else {
      const startT = parseStartTime(ev.timeLabel) || { h: 9, m: 0 };
      const endT = ev.endTimeLabel ? parseStartTime(ev.endTimeLabel) : null;
      const endObj = endT
        ? { dateKey: ev.dateKey, h: endT.h, m: endT.m }
        : addHours(ev.dateKey, startT.h, startT.m, 90);
      lines.push(
        `DTSTART:${toCompactDate(ev.dateKey)}T${pad2(startT.h)}${pad2(
          startT.m
        )}00`
      );
      lines.push(
        `DTEND:${toCompactDate(endObj.dateKey)}T${pad2(endObj.h)}${pad2(
          endObj.m
        )}00`
      );
    }

    lines.push(`SUMMARY:${escapeIcsText(summary)}`);
    if (descParts.length > 0) {
      lines.push(`DESCRIPTION:${escapeIcsText(descParts.join('\n'))}`);
    }
    if (ev.location) {
      lines.push(`LOCATION:${escapeIcsText(ev.location)}`);
    }
    lines.push('END:VEVENT');
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function downloadIcsFile(
  events: ExamMilestone[],
  filename = 'campana-16e.ics'
): void {
  const ics = buildIcsContent(events);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Parses an exported .ics file from Google Calendar or Apple/iPad Calendar
 * and converts VEVENT entries into ExamMilestone objects.
 */
export function parseIcsIntoEvents(
  icsRaw: string,
  subjects: SubjectConfig[]
): ExamMilestone[] {
  const unfolded = icsRaw.replace(/\r?\n[ \t]/g, '');
  const blocks = unfolded.split(/BEGIN:VEVENT/i).slice(1);
  const results: ExamMilestone[] = [];
  const defaultSubj = subjects[0];

  for (let i = 0; i < blocks.length; i++) {
    const body = blocks[i].split(/END:VEVENT/i)[0] || '';
    const getField = (name: string): string => {
      const m = body.match(new RegExp(`^${name}(?:;[^:]*)?:(.*)$`, 'im'));
      return m ? m[1].trim() : '';
    };

    const summary = unescapeIcsText(getField('SUMMARY'));
    const dtStart = getField('DTSTART');
    const dtEnd = getField('DTEND');
    const uid = getField('UID');
    const description = unescapeIcsText(getField('DESCRIPTION'));
    const location = unescapeIcsText(getField('LOCATION'));

    if (!summary || !dtStart) continue;

    const dm = dtStart.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2}))?/);
    if (!dm) continue;

    const dateKey = `${dm[1]}-${dm[2]}-${dm[3]}`;
    const allDay = !dm[4];
    const timeLabel = allDay ? 'Todo el día' : `${dm[4]}:${dm[5]}`;

    let endTimeLabel: string | undefined;
    if (!allDay && dtEnd) {
      const em = dtEnd.match(/T(\d{2})(\d{2})/);
      if (em) endTimeLabel = `${em[1]}:${em[2]}`;
    }

    // Try matching subject keyword from title
    const lowerSummary = summary.toLowerCase();
    const matchedSubj = subjects.find(
      (s) =>
        lowerSummary.includes(s.shortCode.toLowerCase()) ||
        lowerSummary.includes(s.subjectName.toLowerCase().split(' ')[0])
    );
    const subj = matchedSubj || defaultSubj;

    results.push({
      id: `ics-${uid ? uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32) : `${dateKey}-${i}`}`,
      dateKey,
      timeLabel,
      endTimeLabel,
      allDay,
      subjectId: matchedSubj?.subjectId || 'general',
      subjectName: matchedSubj?.subjectName || 'Calendario externo',
      shortCode: matchedSubj?.shortCode || 'EVT',
      callLabel: summary,
      callType: 'first',
      eventKind: 'event',
      notes: description || undefined,
      location: location || undefined,
      externalSource: 'ics',
      specialBadge: 'Importado',
    });
  }

  return results;
}
