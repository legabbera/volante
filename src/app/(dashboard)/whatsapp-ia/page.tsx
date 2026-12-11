'use client';

import { useState } from 'react';
import { Bot, CheckCircle2, MessageCircle, Send, Sparkles, ToggleLeft, ToggleRight } from 'lucide-react';
import { useVolante } from '@/components/providers';

interface ChatMsg {
  sender: 'aluno' | 'ia';
  text: string;
}

export default function WhatsappIaPage() {
  const { aiEnabled, setAiEnabled, addStudent } = useVolante();
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      sender: 'aluno',
      text: 'Oi! Quero tirar habilitação de carro (Cat. B). Quanto custa?',
    },
    {
      sender: 'ia',
      text: 'Olá! Aqui é a Bia da Auto Escola Volante 🚘 A 1ª Habilitação Cat. B está R$ 1.890 no Pix ou 12x de R$ 179,16 no cartão (45h teóricas + 20h práticas). Quer fazer sua pré-matrícula agora?',
    },
  ]);
  const [input, setInput] = useState('');
  const [leadName, setLeadName] = useState('Fernanda Costa');

  const handleSendSim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const text = input.trim();
    setMessages((prev) => [
      ...prev,
      { sender: 'aluno', text },
      {
        sender: 'ia',
        text: `Perfeito, ${leadName}! Já registrei seu interesse (${text}) e liberei sua pré-matrícula na Secretaria Volante para agendamento do exame médico.`,
      },
    ]);
    setInput('');
  };

  const handleCreateDemoEnrollment = () => {
    addStudent({
      name: leadName || 'Novo Aluno WhatsApp',
      cpf: '712.440.198-20',
      phone: '5521974436415',
      category: 'B',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-subtle bg-surface p-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-accent-primary" />
            <h1 className="font-display text-2xl font-extrabold">
              WhatsApp IA &amp; Simulador de Matrícula
            </h1>
          </div>
          <p className="mt-1 text-sm text-text-muted">
            Atendimento 24h para cotações A/B/AB, lembretes de aulas práticas e pré-matrícula
            direta no sistema.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAiEnabled(!aiEnabled)}
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-subtle bg-canvas px-4 py-2.5 text-xs font-extrabold transition hover:border-accent-primary"
        >
          {aiEnabled ? (
            <ToggleRight className="h-5 w-5 text-emerald-500" />
          ) : (
            <ToggleLeft className="h-5 w-5 text-text-muted" />
          )}
          <span>{aiEnabled ? 'IA Online (Atendendo)' : 'IA Pausada'}</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Simulador de Chat */}
        <div className="flex flex-col justify-between rounded-2xl border border-subtle bg-surface p-5 shadow-sm lg:col-span-7">
          <div>
            <div className="mb-4 flex items-center justify-between border-b border-subtle pb-3">
              <div className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-emerald-500" />
                <span className="text-sm font-extrabold">Simulador ao Vivo — Volante Bot</span>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-300">
                WhatsApp: (21) 97443-6415
              </span>
            </div>

            <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.sender === 'aluno' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                      m.sender === 'aluno'
                        ? 'bg-accent-primary text-white'
                        : 'border border-subtle bg-canvas text-text-primary'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSendSim} className="mt-4 flex gap-2 border-t border-subtle pt-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Simule uma pergunta do aluno (ex: Tem horário sábado?)..."
              className="flex-1 rounded-xl border border-subtle bg-canvas px-3.5 py-2.5 text-xs outline-none focus:border-accent-primary"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-accent-primary px-4 py-2.5 text-xs font-bold text-white"
            >
              <Send className="h-3.5 w-3.5" /> Enviar
            </button>
          </form>
        </div>

        {/* Automações & Pré-matrícula */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-subtle bg-surface p-5 shadow-sm">
            <h2 className="flex items-center gap-2 font-display text-base font-extrabold">
              <Sparkles className="h-4 w-4 text-amber-500" /> Regras Ativas da IA
            </h2>
            <ul className="mt-3 space-y-2.5 text-xs text-text-muted">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>Informa tabela de preços A, B, AB e Adição com cálculo de 12x.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>Envia lembrete automático 2h antes da aula prática com placa do carro/moto.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>Notifica quando o aluno conclui as 20h práticas e libera o Exame Prático.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-subtle bg-surface p-5 shadow-sm">
            <h3 className="font-display text-base font-extrabold">
              Testar Pré-Matrícula Direta no Sistema
            </h3>
            <p className="mt-1 text-xs text-text-muted">
              Converte o lead do simulador em aluno na aba <strong>Etapas CNH &amp; Alunos</strong>.
            </p>
            <input
              type="text"
              value={leadName}
              onChange={(e) => setLeadName(e.target.value)}
              placeholder="Nome do aluno simulado"
              className="mt-3 w-full rounded-xl border border-subtle bg-canvas px-3 py-2 text-xs outline-none focus:border-accent-primary"
            />
            <button
              type="button"
              onClick={handleCreateDemoEnrollment}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-500"
            >
              <CheckCircle2 className="h-4 w-4" /> Gerar Matrícula (Cat. B)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
