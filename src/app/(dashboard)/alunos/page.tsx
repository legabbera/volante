'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, GraduationCap, MessageCircle, Plus } from 'lucide-react';
import { useVolante } from '@/components/providers';
import { CNH_STAGES } from '@/lib/mock-data';
import { CnhStageId } from '@/types/volante';

export default function AlunosPage() {
  const { students, instructors, advanceStudentStage, addPracticalHour } = useVolante();
  const [stageFilter, setStageFilter] = useState<CnhStageId | 'todos'>('todos');

  const filtered =
    stageFilter === 'todos' ? students : students.filter((s) => s.stage === stageFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
            Etapas CNH / Detran &amp; Progresso dos Alunos
          </h1>
          <p className="text-sm text-text-muted">
            Acompanhe do Exame Médico ao Exame Prático, lance horas práticas e avance etapas em 1
            clique.
          </p>
        </div>
      </div>

      {/* Filtro por Etapa Detran */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setStageFilter('todos')}
          className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
            stageFilter === 'todos'
              ? 'bg-accent-primary text-white shadow'
              : 'border border-subtle bg-surface text-text-muted hover:text-text-primary'
          }`}
        >
          Todos ({students.length})
        </button>
        {CNH_STAGES.map((st) => {
          const count = students.filter((s) => s.stage === st.id).length;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setStageFilter(st.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                stageFilter === st.id
                  ? 'bg-accent-primary text-white shadow'
                  : 'border border-subtle bg-surface text-text-muted hover:text-text-primary'
              }`}
            >
              {st.shortLabel} ({count})
            </button>
          );
        })}
      </div>

      {/* Lista / Cards de Alunos */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((student) => {
          const stageObj = CNH_STAGES.find((st) => st.id === student.stage) || CNH_STAGES[0];
          const inst = instructors.find((i) => i.id === student.instructorId);
          const practicalPct = Math.round(
            (student.practicalHoursDone / Math.max(1, student.practicalHoursTarget)) * 100
          );

          return (
            <div
              key={student.id}
              className="flex flex-col justify-between rounded-2xl border border-subtle bg-surface p-5 shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-accent-primary" />
                      <h3 className="font-display text-lg font-extrabold">{student.name}</h3>
                    </div>
                    <div className="mt-0.5 font-data text-xs text-text-muted">
                      CPF: {student.cpf} &bull; Matrícula: {student.enrolledAt}
                    </div>
                  </div>
                  <span className="font-data rounded-lg bg-accent-primary/15 px-2.5 py-1 text-xs font-extrabold text-accent-primary">
                    Cat. {student.category}
                  </span>
                </div>

                {/* Etapa Atual Visual (Stepper) */}
                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-bold text-text-primary">Etapa: {stageObj.label}</span>
                    <span className="font-data text-text-muted">{stageObj.order}/6</span>
                  </div>
                  <div className="grid grid-cols-6 gap-1">
                    {CNH_STAGES.map((st) => (
                      <div
                        key={st.id}
                        className={`h-2 rounded-full ${
                          st.order <= stageObj.order ? 'bg-accent-primary' : 'bg-subtle'
                        }`}
                        title={st.label}
                      />
                    ))}
                  </div>
                </div>

                {/* Progresso Horas Práticas */}
                <div className="mt-4 rounded-xl bg-canvas p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-text-muted">
                      Aulas Práticas ({inst?.name || 'Sem instrutor'})
                    </span>
                    <span className="font-data font-bold text-text-primary">
                      {student.practicalHoursDone}/{student.practicalHoursTarget}h ({practicalPct}%)
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-subtle">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#b01a19] to-[#e9d721] transition-all"
                      style={{ width: `${Math.min(100, practicalPct)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Ações */}
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-subtle pt-3">
                <a
                  href={`https://wa.me/${student.phone}?text=${encodeURIComponent(
                    `Olá ${student.name}! Aqui é da Auto Escola Volante sobre sua etapa atual (${stageObj.label}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-700 dark:text-emerald-300"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => addPracticalHour(student.id)}
                  disabled={student.practicalHoursDone >= student.practicalHoursTarget}
                  className="inline-flex items-center gap-1 rounded-xl border border-subtle bg-canvas px-3 py-2 text-xs font-bold text-text-primary transition hover:border-accent-primary disabled:opacity-45"
                >
                  <Plus className="h-3.5 w-3.5" /> +1h Prática
                </button>

                {student.stage !== 'exame_pratico' ? (
                  <button
                    type="button"
                    onClick={() => advanceStudentStage(student.id)}
                    className="ml-auto inline-flex items-center gap-1 rounded-xl bg-accent-primary px-3.5 py-2 text-xs font-bold text-white transition hover:opacity-90"
                  >
                    Avançar Etapa <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <span className="ml-auto inline-flex items-center gap-1 rounded-xl bg-emerald-500/15 px-3 py-2 text-xs font-bold text-emerald-600 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Pronto p/ Prova
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
