'use client';

import { useState } from 'react';
import { Minus, Package, Plus, Tags } from 'lucide-react';
import { useVolante } from '@/components/providers';
import { formatBRL } from '@/lib/mock-data';

export default function PrecosEstoquePage() {
  const { currentUser, packages, updatePackagePixPrice, inventory, updateInventoryQty } =
    useVolante();
  const [editingPkgId, setEditingPkgId] = useState<string | null>(null);
  const [draftPrice, setDraftPrice] = useState<string>('');

  const canEditPrices = currentUser.role === 'dono';

  return (
    <div className="space-y-8">
      {/* 1. TABELA DE PREÇOS */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h1 className="flex items-center gap-2 font-display text-2xl font-extrabold sm:text-3xl">
              <Tags className="h-6 w-6 text-accent-primary" />
              Tabela Oficial de Preços &amp; Pacotes CNH
            </h1>
            <p className="text-sm text-text-muted">
              Valores atualizados para Pix/à vista e parcelamento no cartão.
              {canEditPrices
                ? ' Como Dono, você pode ajustar os preços em tempo real.'
                : ' Visualização comercial e de secretaria.'}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-subtle bg-surface shadow-sm">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-subtle bg-canvas text-xs font-extrabold uppercase tracking-wider text-text-muted">
              <tr>
                <th className="px-5 py-3.5">Pacote / Serviço</th>
                <th className="px-4 py-3.5">Carga Horária</th>
                <th className="px-4 py-3.5">À Vista (Pix)</th>
                <th className="px-4 py-3.5">Cartão</th>
                <th className="px-4 py-3.5">Parcelamento</th>
                {canEditPrices && <th className="px-5 py-3.5 text-right">Ação</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-subtle">
              {packages.map((pkg) => {
                const isEditing = editingPkgId === pkg.id;
                return (
                  <tr key={pkg.id} className="transition hover:bg-canvas/60">
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-text-primary">{pkg.name}</div>
                      <div className="text-xs text-text-muted">{pkg.description}</div>
                    </td>
                    <td className="px-4 py-3.5 font-data text-xs text-text-muted">
                      {pkg.theoryHours > 0 ? `${pkg.theoryHours}h teór. + ` : ''}
                      {pkg.practicalHours > 0 ? `${pkg.practicalHours}h prát.` : 'Taxa Detran'}
                    </td>
                    <td className="px-4 py-3.5 font-data font-extrabold text-accent-primary">
                      {isEditing ? (
                        <input
                          type="number"
                          value={draftPrice}
                          onChange={(e) => setDraftPrice(e.target.value)}
                          className="w-28 rounded-lg border border-accent-primary bg-canvas px-2 py-1 text-sm text-text-primary outline-none"
                        />
                      ) : (
                        formatBRL(pkg.pixPrice)
                      )}
                    </td>
                    <td className="px-4 py-3.5 font-data text-xs font-bold text-text-primary">
                      {formatBRL(pkg.cardPrice)}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-text-muted">{pkg.installments}</td>
                    {canEditPrices && (
                      <td className="px-5 py-3.5 text-right">
                        {isEditing ? (
                          <button
                            type="button"
                            onClick={() => {
                              updatePackagePixPrice(pkg.id, Number(draftPrice) || pkg.pixPrice);
                              setEditingPkgId(null);
                            }}
                            className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white"
                          >
                            Salvar
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingPkgId(pkg.id);
                              setDraftPrice(String(pkg.pixPrice));
                            }}
                            className="rounded-lg border border-subtle bg-canvas px-3 py-1.5 text-xs font-bold text-text-primary hover:border-accent-primary"
                          >
                            Editar Pix
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. CONTROLE DE ESTOQUE DE INSUMOS & MATERIAIS */}
      <section className="space-y-4">
        <div>
          <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold">
            <Package className="h-6 w-6 text-amber-500" />
            Controle de Estoque (Apostilas, EPIs &amp; Insumos CFC)
          </h2>
          <p className="text-sm text-text-muted">
            Registre entradas e saídas de apostilas, coletes, cones e óleo da frota com alerta
            automático de estoque mínimo.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-subtle bg-surface shadow-sm">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-subtle bg-canvas text-xs font-extrabold uppercase tracking-wider text-text-muted">
              <tr>
                <th className="px-5 py-3.5">Item / Material</th>
                <th className="px-4 py-3.5">Categoria</th>
                <th className="px-4 py-3.5">Atual / Mínimo</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Movimentar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-subtle">
              {inventory.map((item) => {
                const ratio = item.quantity / Math.max(1, item.minQuantity);
                const isCritical = item.quantity <= item.minQuantity * 0.65;
                const isWarning = !isCritical && item.quantity <= item.minQuantity;

                return (
                  <tr key={item.id} className="transition hover:bg-canvas/60">
                    <td className="px-5 py-3.5 font-bold text-text-primary">{item.name}</td>
                    <td className="px-4 py-3.5 text-xs text-text-muted">{item.category}</td>
                    <td className="px-4 py-3.5 font-data text-xs">
                      <strong className="text-sm text-text-primary">
                        {item.quantity} {item.unit}
                      </strong>{' '}
                      <span className="text-text-muted">/ mín. {item.minQuantity}</span>
                      <div className="mt-1.5 h-1.5 w-32 overflow-hidden rounded-full bg-subtle">
                        <div
                          className={`h-full rounded-full ${
                            isCritical
                              ? 'bg-red-500'
                              : isWarning
                                ? 'bg-amber-500'
                                : 'bg-emerald-500'
                          }`}
                          style={{ width: `${Math.min(100, Math.round(ratio * 55))}%` }}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                          isCritical
                            ? 'bg-red-500/15 text-red-600 dark:text-red-300'
                            : isWarning
                              ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                              : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        }`}
                      >
                        {isCritical ? 'Crítico • Repor' : isWarning ? 'Atenção' : 'OK'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateInventoryQty(item.id, -1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-subtle bg-canvas text-text-primary transition hover:border-red-500 hover:text-red-500"
                          title="Dar baixa (-1)"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateInventoryQty(item.id, 1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-subtle bg-canvas text-text-primary transition hover:border-emerald-500 hover:text-emerald-500"
                          title="Dar entrada (+1)"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
