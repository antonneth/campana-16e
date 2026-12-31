import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  ExternalLink,
  Download,
  Trash2,
} from 'lucide-react';
import {
  AgendaEventCategory,
  ExamMilestone,
  SubjectConfig,
} from '../types/campaign';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../utils/calendarIcs';
import {
  detectSubjectIdFromText,
  getAgendaCategoryMeta,
  isOfficialExamMilestone,
} from '../utils/rankSystem';

interface QuickEventSheetProps {
  isOpen: boolean;
  initialDateKey: string;
  editingEvent?: ExamMilestone | null;
  subjects: SubjectConfig[];
  onClose: () => void;
  onSave: (event: ExamMilestone) => void;
  onDelete?: (eventId: string) => void;
}

const EVENT_CATEGORIES: AgendaEventCategory[] = [
  'general',
  'clase',
  'importante',
  'deberes',
];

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
  const [startTime, setStartTime] = useState('16:00');
  const [endTime, setEndTime] = useState('17:30');
  const [category, setCategory] = useState<AgendaEventCategory>('general');
  const [subjectId, setSubjectId] = useState<string>('general');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');

  const isEditingOfficialExam = Boolean(
    editingEvent && isOfficialExamMilestone(editingEvent)
  );

  useEffect(() => {
    if (!isOpen) return;
    if (editingEvent) {
      const official = isOfficialExamMilestone(editingEvent);
      setTitle(
        official
          ? editingEvent.subjectName
          : editingEvent.callLabel || editingEvent.subjectName
      );
      setDateKey(editingEvent.dateKey);
      setAllDay(Boolean(editingEvent.allDay));
      setStartTime(
        editingEvent.allDay || !editingEvent.timeLabel.includes(':')
          ? '16:00'
          : editingEvent.timeLabel.slice(0, 5)
      );
      setEndTime(editingEvent.endTimeLabel || '17:30');
      setCategory(editingEvent.eventCategory || 'general');
      setSubjectId(editingEvent.subjectId || 'general');
      setLocation(editingEvent.location || '');
      setNotes(editingEvent.notes || '');
    } else {
      setTitle('');
      setDateKey(initialDateKey);
      setAllDay(false);
      setStartTime('16:00');
      setEndTime('17:30');
      setCategory('general');
      setSubjectId('general');
      setLocation('');
      setNotes('');
    }
  }, [isOpen, initialDateKey, editingEvent]);

  if (!isOpen) return null;

  const effectiveSubjectId =
    subjectId !== 'general'
      ? subjectId
      : detectSubjectIdFromText(title, subjects) || 'general';
  const selectedSubj = subjects.find((s) => s.subjectId === effectiveSubjectId);
  const catMeta = getAgendaCategoryMeta(category);

  const buildPayload = (): ExamMilestone => {
    if (isEditingOfficialExam && editingEvent) {
      return {
        ...editingEvent,
        dateKey,
        timeLabel: allDay ? 'Todo el día' : startTime || editingEvent.timeLabel,
        endTimeLabel: allDay ? undefined : endTime || undefined,
        allDay,
        location: location.trim() || undefined,
        notes: notes.trim() || undefined,
      };
    }

    const cleanTitle =
      title.trim() ||
      (selectedSubj
        ? `${catMeta.label} · ${selectedSubj.shortCode}`
        : catMeta.label);

    return {
      id:
        editingEvent?.id ||
        `ev-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      dateKey,
      timeLabel: allDay ? 'Todo el día' : startTime || '16:00',
      endTimeLabel: allDay ? undefined : endTime || undefined,
      allDay,
      subjectId: selectedSubj?.subjectId || 'general',
      subjectName: selectedSubj?.subjectName || catMeta.label,
      shortCode: selectedSubj?.shortCode || catMeta.label.toUpperCase(),
      callLabel: cleanTitle,
      callType: 'first',
      notes: notes.trim() || undefined,
      location: location.trim() || undefined,
      eventKind: 'event',
      eventCategory: category,
      externalSource: editingEvent?.externalSource,
    };
  };

  const handleSave = () => {
    if (!dateKey) return;
    if (!title.trim() && !selectedSubj && !isEditingOfficialExam) return;
    onSave(buildPayload());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[95] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm sm:px-4 pwa-safe-modal-pad animate-slide-up"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-[#181B22] border border-[#2C313E] overflow-hidden shadow-2xl max-h-full flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="px-5 py-4 border-b border-[#262A34] flex items-center justify-between gap-3 shrink-0">
          <button
            onClick={onClose}
            className="text-sm font-semibold text-[#9CA3AF] hover:text-[#E6E8EC] transition px-1"
          >
            Cancelar
          </button>
          <h2 className="text-sm font-extrabold text-[#E6E8EC] tracking-wide">
            {isEditingOfficialExam
              ? 'Horario / aula de examen'
              : editingEvent
              ? 'Editar evento'
              : 'Añadir a la agenda'}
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
          {/* Title Field */}
          <input
            type="text"
            autoFocus
            disabled={isEditingOfficialExam}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSave();
              }
            }}
            placeholder="Título (ej. Clase con el profesor, Sagrada Familia...)"
            className="w-full px-4 py-3.5 rounded-2xl bg-[#12151B] border border-[#262A34] text-base font-bold text-[#E6E8EC] placeholder:text-[#6B7280] focus:outline-none focus:border-[#10B981] disabled:opacity-70"
          />

          {/* Clean Agenda Categories (NO Exam buttons!) */}
          {!isEditingOfficialExam && (
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                Tipo
              </div>
              <div className="flex flex-wrap gap-2">
                {EVENT_CATEGORIES.map((cat) => {
                  const meta = getAgendaCategoryMeta(cat);
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                        active
                          ? 'bg-[#E6E8EC] border-[#E6E8EC] text-[#0F1115]'
                          : 'bg-[#12151B] border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC]'
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: meta.accentHex }}
                      />
                      {meta.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Date & Time Grouped Card */}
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

          {/* Subject Picker Chips (optional for events / classes / homework) */}
          {!isEditingOfficialExam && (
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                Asignatura (opcional)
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
                  Ninguna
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
                      style={active ? { borderColor: s.accentHex } : undefined}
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
          )}

          {/* Location & Notes */}
          <div className="space-y-2.5">
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ubicación (opcional, ej. Despacho / Aula / Barcelona)"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#12151B] border border-[#262A34] text-xs text-[#E6E8EC] placeholder:text-[#6B7280] focus:outline-none focus:border-[#10B981]"
              />
            </div>

            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Notas o detalles..."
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
                    `${(title || 'evento')
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, '-')}.ics`
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#12151B] border border-[#262A34] text-[11px] font-bold text-[#E6E8EC] hover:border-[#10B981] transition"
              >
                <Download className="w-3.5 h-3.5 text-[#60A5FA]" />
                iPad (.ics)
              </button>
            </div>

            {editingEvent && onDelete && !isEditingOfficialExam && (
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
