'use client';

import { Car, Fuel, Gauge, RefreshCw, Wrench } from 'lucide-react';
import { useVolante } from '@/components/providers';

export default function FrotaPage() {
  const { fleet, cycleVehicleStatus, addVehicleKm } = useVolante();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
          Controle de Frota (Carros &amp; Motos)
        </h1>
        <p className="text-sm text-text-muted">
          Monitore quilometragem, combustível, próxima revisão preventiva e disponibilidade para
          as aulas práticas.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {fleet.map((veh) => {
          const kmToService = veh.nextServiceKm - veh.km;
          const needsAttention = kmToService <= 800;

          return (
            <div
              key={veh.id}
              className="flex flex-col justify-between rounded-2xl border border-subtle bg-surface p-5 shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-data rounded-md border border-subtle bg-canvas px-2 py-0.5 text-xs font-extrabold">
                      {veh.plate}
                    </span>
                    <h3 className="mt-2 font-display text-base font-extrabold">{veh.model}</h3>
                    <p className="text-xs text-text-muted">
                      {veh.type} &bull; Ano {veh.year}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                      veh.status === 'Disponível'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : veh.status === 'Em Aula'
                          ? 'bg-[#af8e38]/20 text-[#715830] dark:text-[#e9d721]'
                          : 'bg-red-500/15 text-red-600 dark:text-red-300'
                    }`}
                  >
                    {veh.status}
                  </span>
                </div>

                <div className="mt-4 space-y-2.5 rounded-xl bg-canvas p-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-text-muted">
                      <Gauge className="h-3.5 w-3.5 text-accent-primary" /> Hodômetro Atual
                    </span>
                    <strong className="font-data text-text-primary">
                      {veh.km.toLocaleString('pt-BR')} km
                    </strong>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-text-muted">
                      <Wrench className="h-3.5 w-3.5 text-amber-500" /> Revisão
                    </span>
                    <strong
                      className={`font-data ${
                        needsAttention ? 'text-red-500' : 'text-text-primary'
                      }`}
                    >
                      {kmToService <= 0
                        ? 'Vencida!'
                        : `Faltam ${kmToService.toLocaleString('pt-BR')} km`}
                    </strong>
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-text-muted">
                        <Fuel className="h-3.5 w-3.5 text-emerald-500" /> Combustível
                      </span>
                      <strong className="font-data">{veh.fuelPct}%</strong>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-subtle">
                      <div
                        className={`h-full rounded-full ${
                          veh.fuelPct < 35 ? 'bg-red-500' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${veh.fuelPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-subtle pt-3">
                <button
                  type="button"
                  onClick={() => addVehicleKm(veh.id, 25)}
                  className="inline-flex items-center gap-1 rounded-xl border border-subtle bg-canvas px-3 py-2 text-xs font-bold text-text-primary hover:border-accent-primary"
                >
                  <Car className="h-3.5 w-3.5" /> +25 km
                </button>
                <button
                  type="button"
                  onClick={() => cycleVehicleStatus(veh.id)}
                  className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-accent-primary px-3.5 py-2 text-xs font-bold text-white transition hover:opacity-90"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Alternar Status
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
