import React, { useEffect, useState } from 'react';
import {
  X,
  Calendar,
  Clock,
  MapPin,
  ExternalLink,
  Download,
  Trash2,
} from 'lucide-react';
import { ExamCallType, ExamMilestone, SubjectConfig } from '../types/campaign';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../utils/calendarIcs';

interface QuickEventSheetProps {
  isOpen: boolean;
  initialDateKey: string;
  editingEvent?: ExamMilestone | null;
  subjects: SubjectConfig[];
  onClose: () => void;
  onSave: (event: ExamMilestone) => void;
  onDelete?: (eventId: string) => void;
}

export const QuickEventSheet: React.FC<QuickEventSheetProps> = ({
  isOpen,
  initialDateKey,
  editingEvent,
  subjects,
  onClose,
  onSave,
  onDelete,
}) => {
  const [title, setTitle] = useState('');
  const [dateKey, setDateKey] = useState(initialDateKey);
  const [allDay, setAllDay] = useState(false);
  const [startTime, setStartTime] = useState('15:30');
  const [endTime, setEndTime] = useState('17:00');
  const [eventKind, setEventKind] = useState<'event' | 'exam'>('event');
  const [callType, setCallType] = useState<ExamCallType>('first');
  const [subjectId, setSubjectId] = useState<string>('general');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [badge, setBadge] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (editingEvent) {
      setTitle(editingEvent.callLabel || editingEvent.subjectName);
      setDateKey(editingEvent.dateKey);
      setAllDay(Boolean(editingEvent.allDay));
      setStartTime(
        editingEvent.allDay || !editingEvent.timeLabel.includes(':')
          ? '15:30'
          : editingEvent.timeLabel.slice(0, 5)
      );
      setEndTime(editingEvent.endTimeLabel || '17:00');
      setEventKind(editingEvent.eventKind || 'exam');
      setCallType(editingEvent.callType);
      setSubjectId(editingEvent.subjectId || 'general');
      setLocation(editingEvent.location || '');
      setNotes(editingEvent.notes || '');
      setBadge(editingEvent.specialBadge || '');
    } else {
      setTitle('');
      setDateKey(initialDateKey);
      setAllDay(false);
      setStartTime('15:30');
      setEndTime('17:00');
      setEventKind('event');
      setCallType('first');
      setSubjectId('general');
      setLocation('');
      setNotes('');
      setBadge('');
    }
  }, [isOpen, initialDateKey, editingEvent]);

  if (!isOpen) return null;

  const selectedSubj = subjects.find((s) => s.subjectId === subjectId);

  const buildPayload = (): ExamMilestone => {
    const cleanTitle = title.trim() || selectedSubj?.subjectName || 'Evento';
    return {
      id: editingEvent?.id || `ev-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      dateKey,
      timeLabel: allDay ? 'Todo el día' : startTime || '15:30',
      endTimeLabel: allDay ? undefined : endTime || undefined,
      allDay,
      subjectId: selectedSubj?.subjectId || 'general',
      subjectName: selectedSubj?.subjectName || cleanTitle,
      shortCode: selectedSubj?.shortCode || 'EVT',
      callLabel: cleanTitle,
      callType,
      specialBadge: badge.trim() || undefined,
      notes: notes.trim() || undefined,
      location: location.trim() || undefined,
      eventKind,
      externalSource: editingEvent?.externalSource,
    };
  };

  const handleSave = () => {
    if (!dateKey) return;
    if (!title.trim() && !selectedSubj) return;
    onSave(buildPayload());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[95] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm sm:p-4 animate-slide-up"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-[#181B22] border border-[#2C313E] overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* iPad / Google Calendar style top bar */}
        <div className="px-5 py-4 border-b border-[#262A34] flex items-center justify-between gap-3 shrink-0">
          <button
            onClick={onClose}
            className="text-sm font-semibold text-[#9CA3AF] hover:text-[#E6E8EC] transition px-1"
          >
            Cancelar
          </button>
          <h2 className="text-sm font-extrabold text-[#E6E8EC] tracking-wide">
            {editingEvent ? 'Editar evento' : 'Nuevo evento'}
          </h2>
          <button
            onClick={handleSave}
            className="px-4 py-1.5 rounded-full bg-[#10B981] text-[#052E1F] text-xs font-extrabold hover:bg-[#34D399] transition"
          >
            Guardar
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
          {/* Big Title Field (iPad style) */}
          <input
            type="text"
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSave();
              }
            }}
            placeholder="Añadir título (ej. Tutoría, Dentista, Simulacro...)"
            className="w-full px-4 py-3.5 rounded-2xl bg-[#12151B] border border-[#262A34] text-base font-bold text-[#E6E8EC] placeholder:text-[#6B7280] focus:outline-none focus:border-[#10B981]"
          />

          {/* Event Kind Selector */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['event', 'first', 'Evento'],
                ['exam', 'first', 'Examen 1ª'],
                ['exam', 'second_target', 'Examen 2ª'],
                ['exam', 'second_reserve', 'Reserva'],
              ] as const
            ).map(([k, ct, label]) => {
              const active = eventKind === k && callType === ct;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    setEventKind(k);
                    setCallType(ct);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                    active
                      ? ct === 'second_target'
                        ? 'bg-[#EF4444] border-[#EF4444] text-white'
                        : 'bg-[#E6E8EC] border-[#E6E8EC] text-[#0F1115]'
                      : 'bg-[#12151B] border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Date & Time Grouped Card (iPad Calendar feel) */}
          <div className="rounded-2xl bg-[#12151B] border border-[#262A34] divide-y divide-[#262A34]">
            <div className="px-4 py-3.5 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#E6E8EC]">
                <Calendar className="w-4 h-4 text-[#9CA3AF]" />
                Todo el día
              </span>
              <button
                type="button"
                onClick={() => setAllDay((p) => !p)}
                className={`w-11 h-6 rounded-full p-0.5 transition ${
                  allDay ? 'bg-[#10B981]' : 'bg-[#2B3140]'
                }`}
                aria-label="Todo el día"
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                    allDay ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="px-4 py-3 flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#9CA3AF]">Fecha</span>
              <input
                type="date"
                value={dateKey}
                onChange={(e) => setDateKey(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-[#181B22] border border-[#262A34] text-xs font-bold text-[#E6E8EC] focus:outline-none focus:border-[#10B981]"
              />
            </div>

            {!allDay && (
              <div className="px-4 py-3 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#9CA3AF]">
                  <Clock className="w-3.5 h-3.5" />
                  Hora
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="px-2.5 py-1.5 rounded-xl bg-[#181B22] border border-[#262A34] text-xs font-bold text-[#E6E8EC] focus:outline-none focus:border-[#10B981]"
                  />
                  <span className="text-[#6B7280] text-xs">→</span>
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="px-2.5 py-1.5 rounded-xl bg-[#181B22] border border-[#262A34] text-xs font-bold text-[#E6E8EC] focus:outline-none focus:border-[#10B981]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Subject / Color Picker Chips */}
          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF]">
              Asignatura / Color
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSubjectId('general')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                  subjectId === 'general'
                    ? 'bg-[#E6E8EC] border-[#E6E8EC] text-[#0F1115]'
                    : 'bg-[#12151B] border-[#262A34] text-[#9CA3AF]'
                }`}
              >
                General
              </button>
              {subjects.map((s) => {
                const active = subjectId === s.subjectId;
                return (
                  <button
                    key={s.subjectId}
                    type="button"
                    onClick={() => setSubjectId(s.subjectId)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                      active
                        ? 'bg-[#1F232D] text-[#E6E8EC]'
                        : 'bg-[#12151B] border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC]'
                    }`}
                    style={
                      active
                        ? { borderColor: s.accentHex }
                        : undefined
                    }
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: s.accentHex }}
                    />
                    {s.shortCode}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Location & Notes */}
          <div className="space-y-2.5">
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ubicación (opcional, ej. Aula 204)"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#12151B] border border-[#262A34] text-xs text-[#E6E8EC] placeholder:text-[#6B7280] focus:outline-none focus:border-[#10B981]"
              />
            </div>

            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Notas o recordatorio..."
              className="w-full px-4 py-2.5 rounded-xl bg-[#12151B] border border-[#262A34] text-xs text-[#E6E8EC] placeholder:text-[#6B7280] focus:outline-none focus:border-[#10B981] resize-none"
            />
          </div>

          {/* Sync Actions: Google Calendar & Apple/iPad .ics */}
          <div className="pt-3 border-t border-[#262A34] flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  window.open(buildGoogleCalendarUrl(buildPayload()), '_blank')
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#12151B] border border-[#262A34] text-[11px] font-bold text-[#E6E8EC] hover:border-[#10B981] transition"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#10B981]" />
                Google Calendar
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadIcsFile(
                    [buildPayload()],
                    `${(title || 'evento').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#12151B] border border-[#262A34] text-[11px] font-bold text-[#E6E8EC] hover:border-[#10B981] transition"
              >
                <Download className="w-3.5 h-3.5 text-[#60A5FA]" />
                iPad (.ics)
              </button>
            </div>

            {editingEvent && onDelete && (
              <button
                type="button"
                onClick={() => {
                  onDelete(editingEvent.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#EF4444]/10 border border-[#EF4444]/35 text-[11px] font-bold text-[#EF4444] hover:bg-[#EF4444]/20"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Borrar
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
