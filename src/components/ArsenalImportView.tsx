import React, { useRef, useState } from 'react';
import {
  Upload,
  Download,
  FileJson,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Trash2,
  FileCode2,
} from 'lucide-react';
import { CampaignState, ImportedSubjectPackage } from '../types/campaign';
import {
  SAMPLE_JSON_TEMPLATE,
  parseAndValidateImportJson,
} from '../utils/jsonValidator';
import { exportBackupDownload } from '../utils/storage';

interface ArsenalImportViewProps {
  state: CampaignState;
  onImportPackages: (packages: ImportedSubjectPackage[]) => {
    addedTopics: number;
    upsertedExercises: number;
    upsertedChapters: number;
    addedFormulas: number;
  };
  onRestoreFullBackup: (backup: CampaignState) => void;
  onFactoryReset: () => void;
}

export const ArsenalImportView: React.FC<ArsenalImportViewProps> = ({
  state,
  onImportPackages,
  onRestoreFullBackup,
  onFactoryReset,
}) => {
  const [jsonInput, setJsonInput] = useState<string>('');
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [copiedSchema, setCopiedSchema] = useState<boolean>(false);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const processRawJsonString = (rawText: string, sourceLabel?: string) => {
    const validation = parseAndValidateImportJson(rawText);
    if (!validation.ok) {
      setStatusMsg({
        type: 'error',
        text: validation.error || 'Error al validar el archivo JSON.',
      });
      return;
    }

    if (validation.fullBackup) {
      onRestoreFullBackup(validation.fullBackup);
      setStatusMsg({
        type: 'success',
        text: `${sourceLabel ? `[${sourceLabel}] ` : ''}Copia de seguridad completa restaurada.`,
      });
      setJsonInput('');
      return;
    }

    if (validation.packages) {
      const res = onImportPackages(validation.packages);
      setStatusMsg({
        type: 'success',
        text: `${sourceLabel ? `[${sourceLabel}] ` : ''}Actualizado: ${
          validation.packages.length
        } paquete(s), ${res.addedTopics} tema(s) nuevo(s), ${
          res.upsertedExercises
        } ejercicio(s), ${res.upsertedChapters} capítulo(s) y ${
          res.addedFormulas
        } fórmula(s).`,
      });
      setJsonInput('');
    }
  };

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const allPackages: ImportedSubjectPackage[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const content = await file.text();
      const validation = parseAndValidateImportJson(content);

      if (!validation.ok) {
        setStatusMsg({
          type: 'error',
          text: `Error en "${file.name}": ${validation.error}`,
        });
        return;
      }

      if (validation.fullBackup) {
        onRestoreFullBackup(validation.fullBackup);
        setStatusMsg({
          type: 'success',
          text: `Copia de seguridad restaurada desde "${file.name}".`,
        });
        return;
      }

      if (validation.packages) {
        allPackages.push(...validation.packages);
      }
    }

    if (allPackages.length > 0) {
      const res = onImportPackages(allPackages);
      setStatusMsg({
        type: 'success',
        text: `${files.length} archivo(s) procesado(s): ${res.addedTopics} tema(s), ${res.upsertedExercises} ejercicio(s), ${res.upsertedChapters} capítulo(s) y ${res.addedFormulas} fórmula(s).`,
      });
    }
  };

  const handleCopyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(SAMPLE_JSON_TEMPLATE);
      setCopiedSchema(true);
      setTimeout(() => setCopiedSchema(false), 2000);
    } catch {
      setJsonInput(SAMPLE_JSON_TEMPLATE);
    }
  };

  return (
    <div className="font-sans text-[#E6E8EC] space-y-10 animate-slide-up min-w-0">
      <div className="rounded-2xl bg-[#181B22] border border-[#262A34] p-6 sm:p-8 space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9CA3AF]">
          Persistencia Local · Importación y Copia de Seguridad
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#E6E8EC] tracking-tight">
          Datos y JSON
        </h1>
      </div>

      {statusMsg && (
        <div
          className={`p-5 rounded-2xl border flex items-start gap-3 ${
            statusMsg.type === 'success'
              ? 'bg-[#10B981]/[0.1] border-[#10B981]/55 text-[#E6E8EC]'
              : 'bg-[#EF4444]/[0.1] border-[#EF4444]/55 text-[#E6E8EC]'
          }`}
        >
          {statusMsg.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
          )}
          <div className="text-sm leading-relaxed">{statusMsg.text}</div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start min-w-0">
        {/* Left 7 Cols */}
        <div className="lg:col-span-7 rounded-2xl bg-[#181B22] border border-[#262A34] p-6 sm:p-8 space-y-6 min-w-0">
          <div className="space-y-2">
            <h2 className="text-xl font-extrabold text-[#E6E8EC]">
              Importar boletines, formularios y capítulos
            </h2>
            <p className="text-sm text-[#9CA3AF] leading-[1.68]">
              Soporta paquetes JSON con temas, ejercicios,{' '}
              <strong className="text-[#E6E8EC]">formulaSheet</strong>,{' '}
              <strong className="text-[#E6E8EC]">bookChapters</strong> e{' '}
              <strong className="text-[#E6E8EC]">isKeyExercise</strong>.
            </p>
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              handleFiles(e.dataTransfer.files);
            }}
            onClick={() => fileInputRef.current?.click()}
            className={`p-9 rounded-2xl border-2 border-dashed text-center cursor-pointer transition space-y-2.5 ${
              isDragging
                ? 'bg-[#10B981]/[0.08] border-[#10B981]'
                : 'bg-[#14171E] border-[#262A34] hover:border-[#363C4A]'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              multiple
              onChange={(e) => {
                handleFiles(e.target.files);
                e.target.value = '';
              }}
              className="hidden"
            />
            <Upload className="w-7 h-7 text-[#10B981] mx-auto" />
            <div className="text-sm font-bold text-[#E6E8EC]">
              Arrastra aquí tus archivos .json o haz clic para explorar
            </div>
            <p className="text-xs text-[#9CA3AF]">
              Acepta boletines por asignatura o copias de seguridad completas
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                Pegar JSON directamente
              </label>
              <button
                type="button"
                onClick={() => {
                  setJsonInput(SAMPLE_JSON_TEMPLATE);
                  setStatusMsg(null);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#10B981] hover:underline"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                Cargar ejemplo
              </button>
            </div>

            <textarea
              rows={11}
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder='{\n  "subjectId": "analitica",\n  "subjectName": "Química Analítica",\n  "topics": [ ... ]\n}'
              className="w-full p-4 rounded-xl bg-[#12151B] border border-[#262A34] text-xs text-[#E6E8EC] placeholder:text-[#6B7280] focus:outline-none focus:border-[#10B981] leading-relaxed"
            />

            <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
              {jsonInput.trim().length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setJsonInput('');
                    setStatusMsg(null);
                  }}
                  className="px-4 py-2 rounded-full text-xs font-bold text-[#9CA3AF] hover:text-[#E6E8EC]"
                >
                  Limpiar
                </button>
              )}
              <button
                type="button"
                disabled={!jsonInput.trim()}
                onClick={() => processRawJsonString(jsonInput, 'Editor JSON')}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#E6E8EC] text-[#0F1115] font-bold text-xs tracking-wide hover:bg-[#F3F4F8] disabled:opacity-35 transition"
              >
                <FileJson className="w-4 h-4" />
                Validar e importar
              </button>
            </div>
          </div>
        </div>

        {/* Right 5 Cols */}
        <div className="lg:col-span-5 space-y-6 min-w-0">
          <div className="p-6 sm:p-7 rounded-2xl bg-[#181B22] border border-[#262A34] space-y-5">
            <div className="space-y-1.5">
              <h3 className="text-lg font-extrabold text-[#E6E8EC]">
                Copia de seguridad completa
              </h3>
              <p className="text-xs text-[#9CA3AF] leading-[1.68]">
                Exporta las 7 asignaturas, ejercicios, capítulos, formularios, progreso, calendario (16 Dic – 4 Feb) y notas en un archivo .json.
              </p>
            </div>

            <button
              onClick={() => exportBackupDownload(state)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#E6E8EC] text-[#0F1115] font-bold text-xs tracking-wide hover:bg-[#F3F4F8] transition"
            >
              <Download className="w-4 h-4" />
              Exportar copia de seguridad (.json)
            </button>

            <div className="pt-4 border-t border-[#262A34] space-y-2.5 text-xs">
              <div className="font-bold uppercase tracking-wider text-[#9CA3AF] text-[10px]">
                Inventario actual
              </div>
              {state.subjects.map((s) => {
                const exCount = s.topics.reduce(
                  (a, t) => a + t.exercises.length,
                  0
                );
                const chCount = (s.bookChapters || []).length;
                return (
                  <div
                    key={s.subjectId}
                    className="flex items-center justify-between gap-2 py-0.5 min-w-0"
                  >
                    <span className="text-[#E6E8EC] font-semibold truncate flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: s.accentHex }}
                      />
                      {s.shortCode} · {s.subjectName}
                    </span>
                    <span className="text-[#9CA3AF] shrink-0">
                      {exCount > 0 ? `${exCount} ej.` : `${chCount} cap.`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-[#181B22] border border-[#262A34] space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#E6E8EC]">
                Plantilla de ejemplo
              </h3>
              <button
                onClick={handleCopyTemplate}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1F232D] border border-[#262A34] text-xs font-bold text-[#E6E8EC] hover:border-[#363C4A] transition"
              >
                {copiedSchema ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#10B981]" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copiar
                  </>
                )}
              </button>
            </div>

            <pre className="p-4 rounded-xl bg-[#12151B] border border-[#262A34] text-[11px] text-[#9CA3AF] overflow-x-auto max-h-60 leading-relaxed">
              {SAMPLE_JSON_TEMPLATE}
            </pre>
          </div>

          <div className="p-6 rounded-2xl bg-[#181B22] border border-[#262A34] flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-[#E6E8EC]">
                Restaurar estado inicial
              </div>
              <div className="text-[11px] text-[#9CA3AF] mt-0.5">
                Reinicia el progreso manteniendo el catálogo completo (16 Dic – 4 Feb).
              </div>
            </div>

            {!confirmReset ? (
              <button
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EF4444]/10 border border-[#EF4444]/50 text-xs font-bold text-[#EF4444] hover:bg-[#EF4444] hover:text-[#E6E8EC] transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Reiniciar
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1.5 text-xs font-semibold text-[#9CA3AF] hover:text-[#E6E8EC]"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    onFactoryReset();
                    setConfirmReset(false);
                    setStatusMsg({
                      type: 'success',
                      text: 'Estado reiniciado a los valores iniciales.',
                    });
                  }}
                  className="px-4 py-2 rounded-full bg-[#EF4444] text-[#E6E8EC] font-bold text-xs"
                >
                  Confirmar
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
