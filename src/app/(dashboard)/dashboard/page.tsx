'use client';

import Link from 'next/link';
import {
  AlertTriangle,
  Award,
  Bot,
  CalendarClock,
  Car,
  DollarSign,
  GraduationCap,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useVolante } from '@/components/providers';
import { CNH_STAGES, KPI_BY_PERIOD, formatBRL } from '@/lib/mock-data';

export default function DashboardPage() {
  const { timeFilter, students, lessons, fleet, inventory } = useVolante();
  const kpi = KPI_BY_PERIOD[timeFilter];

  const lowStockItems = inventory.filter((i) => i.quantity <= i.minQuantity);
  const maintenanceVehicles = fleet.filter(
    (v) => v.status === 'Manutenção' || v.nextServiceKm - v.km <= 800
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Cockpit Volante &amp; KPIs do Negócio
          </h1>
          <p className="text-sm text-text-muted">
            Período: <strong className="text-text-primary">{timeFilter}</strong> &bull; Visão
            integrada de matrículas, aprovação Detran, aulas práticas e receita.
          </p>
        </div>
      </div>

      {/* OS 5 KPIs FUNCIONAIS RELACIONADOS AO NEGÓCIO */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {/* KPI 1: Alunos Ativos */}
        <div className="rounded-2xl border border-subtle bg-surface p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-text-muted">Alunos em Processo</span>
            <GraduationCap className="h-4 w-4 text-accent-primary" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-data text-2xl font-extrabold">{kpi.activeStudents}</span>
            <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-300">
              {kpi.studentsDelta}
            </span>
          </div>
          <div className="mt-3 flex h-6 items-end gap-1">
            {kpi.sparkline.map((v, i) => {
              const max = Math.max(...kpi.sparkline, 1);
              return (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-accent-primary/60"
                  style={{ height: `${Math.max(20, Math.round((v / max) * 100))}%` }}
                />
              );
            })}
          </div>
        </div>

        {/* KPI 2: Taxa de Aprovação Detran */}
        <div className="rounded-2xl border border-subtle bg-surface p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-text-muted">Aprovação 1ª Tentativa</span>
            <Award className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-data text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {kpi.approvalRatePct}%
            </span>
            <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-300">
              {kpi.approvalDelta}
            </span>
          </div>
          <p className="mt-3 text-xs text-text-muted">
            Prontos p/ exame:{' '}
            <strong className="font-data text-text-primary">
              {students.filter((s) => s.stage === 'exame_pratico').length} alunos
            </strong>
          </p>
        </div>

        {/* KPI 3: Aulas Práticas */}
        <div className="rounded-2xl border border-subtle bg-surface p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-text-muted">Aulas Práticas</span>
            <CalendarClock className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-data text-2xl font-extrabold">{kpi.lessonsCompleted}</span>
            <span className="text-xs text-text-muted">realizadas</span>
          </div>
          <p className="mt-3 text-xs text-text-muted">
            Agenda ativa hoje:{' '}
            <strong className="font-data text-accent-primary">{lessons.length} horários</strong>
          </p>
        </div>

        {/* KPI 4: Faturamento & Ticket Médio */}
        <div className="rounded-2xl border border-subtle bg-surface p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-text-muted">Faturamento &amp; Ticket</span>
            <DollarSign className="h-4 w-4 text-accent-primary" />
          </div>
          <div className="mt-2 font-data text-2xl font-extrabold text-accent-primary">
            {formatBRL(kpi.revenue)}
          </div>
          <p className="mt-3 text-xs text-text-muted">
            Ticket médio: <strong className="font-data text-text-primary">{formatBRL(kpi.avgTicket)}</strong>
          </p>
        </div>

        {/* KPI 5: Conversão WhatsApp IA */}
        <div className="rounded-2xl border border-subtle bg-surface p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-text-muted">Conversão WhatsApp IA</span>
            <Bot className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-data text-2xl font-extrabold text-amber-600 dark:text-amber-400">
              {kpi.aiConversionPct}%
            </span>
            <span className="text-xs text-text-muted">({kpi.aiEnrollments} matrículas)</span>
          </div>
          <p className="mt-3 text-xs text-text-muted">
            <strong className="font-data text-text-primary">{kpi.aiLeads}</strong> leads qualificados
          </p>
        </div>
      </div>

      {/* Gráfico de Faturamento + Resumo Etapas Detran */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="rounded-2xl border border-subtle bg-surface p-5 shadow-sm lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-extrabold">
                Faturamento por Matrículas ({timeFilter})
              </h2>
              <p className="text-xs text-text-muted">
                Desempenho consolidado de vendas A, B, AB e Adições
              </p>
            </div>
            <TrendingUp className="h-5 w-5 text-accent-primary" />
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={kpi.chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(109,130,134,0.2)" />
                <XAxis dataKey="label" stroke="var(--text-muted)" fontSize={12} />
                <YAxis stroke="var(--text-muted)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--bg-subtle)',
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                />
                <Bar
                  dataKey="faturamento"
                  name="Faturamento (R$)"
                  fill="#1d4ed8"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Funil de Etapas CNH + Alertas */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-subtle bg-surface p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-base font-extrabold">Distribuição Etapas Detran</h2>
              <Link href="/alunos" className="text-xs font-bold text-accent-primary hover:underline">
                Gerenciar →
              </Link>
            </div>
            <div className="space-y-2">
              {CNH_STAGES.map((st) => {
                const count = students.filter((s) => s.stage === st.id).length;
                return (
                  <div
                    key={st.id}
                    className="flex items-center justify-between rounded-xl bg-canvas px-3 py-2 text-xs"
                  >
                    <span className="font-semibold text-text-primary">{st.label}</span>
                    <span className="font-data rounded-md bg-accent-primary/15 px-2 py-0.5 font-extrabold text-accent-primary">
                      {count} aluno{count === 1 ? '' : 's'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Alertas de Estoque e Frota */}
          <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              <AlertTriangle className="h-4 w-4" /> Alertas de Frota &amp; Estoque
            </div>
            <div className="mt-2 space-y-1.5 text-xs text-text-primary">
              <div>
                • <strong>{lowStockItems.length}</strong> itens abaixo do estoque mínimo (
                <Link href="/precos-estoque" className="font-bold text-accent-primary underline">
                  Ver Estoque
                </Link>
                )
              </div>
              <div className="flex items-center gap-1">
                <Car className="h-3.5 w-3.5 text-amber-500" />
                <span>
                  <strong>{maintenanceVehicles.length}</strong> veículos próximos à revisão / em
                  manutenção (
                  <Link href="/frota" className="font-bold text-accent-primary underline">
                    Ver Frota
                  </Link>
                  )
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
