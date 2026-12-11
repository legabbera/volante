'use client';

import { useState } from 'react';
import { AlertCircle, CalendarCheck, Car, CheckCircle2, Clock, User } from 'lucide-react';
import { useVolante } from '@/components/providers';
import { TODAY_ISO } from '@/lib/mock-data';

const TIME_SLOTS = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

export default function AgendaPage() {
  const { students, instructors, fleet, lessons, scheduleLesson } = useVolante();
  const [date, setDate] = useState(TODAY_ISO);
  const [timeSlot, setTimeSlot] = useState('14:00');
  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [instructorId, setInstructorId] = useState(instructors[0]?.id || '');
  const [vehicleId, setVehicleId] = useState(fleet[0]?.id || '');
  const [conflictAlert, setConflictAlert] = useState<string | null>(null);

  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    const res = scheduleLesson({ date, timeSlot, studentId, instructorId, vehicleId });
    setConflictAlert(res.ok ? null : res.error || 'Conflito de horário');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
          Agenda de Aulas Práticas (Bloqueio Anti-Conflito)
        </h1>
        <p className="text-sm text-text-muted">
          O sistema impede automaticamente choque de horário de instrutor, carro/moto ou aluno.
          (Teste tentando agendar às <strong>14:00</strong> com Marcelo Tavares!)
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Formulário de Agendamento */}
        <form
          onSubmit={handleSchedule}
          className="space-y-4 rounded-2xl border border-subtle bg-surface p-5 shadow-sm lg:col-span-5"
        >
          <h2 className="font-display text-lg font-extrabold">Agendar Nova Aula Prática</h2>

          {conflictAlert && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/15 p-3 text-xs font-bold text-red-600 dark:text-red-300">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{conflictAlert}</span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-text-muted">Data</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-subtle bg-canvas px-3 py-2 text-sm outline-none focus:border-accent-primary"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-text-muted">Horário</label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full rounded-xl border border-subtle bg-canvas px-3 py-2 text-sm outline-none focus:border-accent-primary"
              >
                {TIME_SLOTS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-text-muted">Aluno</label>
            <select
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="w-full rounded-xl border border-subtle bg-canvas px-3 py-2.5 text-sm outline-none focus:border-accent-primary"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} (Cat. {s.category} • {s.practicalHoursDone}/{s.practicalHoursTarget}h)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-text-muted">Instrutor</label>
            <select
              value={instructorId}
              onChange={(e) => setInstructorId(e.target.value)}
              className="w-full rounded-xl border border-subtle bg-canvas px-3 py-2.5 text-sm outline-none focus:border-accent-primary"
            >
              {instructors.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.name} (Cat. {i.categories.join('/')} • {i.approvalRatePct}% aprov.)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-text-muted">Veículo da Frota</label>
            <select
              value={vehicleId}
              onChange={(e) => setVehicleId(e.target.value)}
              className="w-full rounded-xl border border-subtle bg-canvas px-3 py-2.5 text-sm outline-none focus:border-accent-primary"
            >
              {fleet.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.model} ({v.plate}) — {v.status}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-primary px-4 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95"
          >
            <CalendarCheck className="h-4 w-4" /> Confirmar Horário sem Choque
          </button>
        </form>

        {/* Grade de Aulas Marcadas */}
        <div className="space-y-3 rounded-2xl border border-subtle bg-surface p-5 shadow-sm lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold">
              Horários Agendados ({lessons.length})
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" /> Validação Anti-Choque Ativa
            </span>
          </div>

          <div className="space-y-2.5">
            {lessons.map((les) => (
              <div
                key={les.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-subtle bg-canvas p-3.5 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-center justify-center rounded-xl bg-accent-primary/15 px-3 py-2 font-data text-accent-primary">
                    <Clock className="h-3.5 w-3.5" />
                    <span className="text-sm font-extrabold">{les.timeSlot}</span>
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-text-primary">
                      {les.studentName}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-3 text-xs text-text-muted">
                      <span className="inline-flex items-center gap-1">
                        <User className="h-3.5 w-3.5 text-accent-primary" /> {les.instructorName}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Car className="h-3.5 w-3.5 text-amber-500" /> {les.vehicleLabel}
                      </span>
                    </div>
                  </div>
                </div>

                <span
                  className={`font-data w-fit rounded-lg px-2.5 py-1 text-xs font-bold ${
                    les.status === 'Em Aula'
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                      : 'bg-subtle text-text-primary'
                  }`}
                >
                  {les.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
