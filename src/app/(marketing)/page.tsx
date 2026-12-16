'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Bot,
  CalendarCheck,
  Car,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { VolanteLogo } from '@/components/ui/volante-logo';
import { CNH_STAGES, INITIAL_PACKAGES, formatBRL } from '@/lib/mock-data';
import { CnhCategory } from '@/types/volante';

const CATEGORIES: { id: CnhCategory; label: string }[] = [
  { id: 'B', label: 'Carro (Cat. B)' },
  { id: 'A', label: 'Moto (Cat. A)' },
  { id: 'AB', label: 'Combo A + B' },
  { id: 'Adição', label: 'Adição de Categoria' },
];

export default function LandingPage() {
  const [selectedCategory, setSelectedCategory] = useState<CnhCategory>('B');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    const targetY = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const selectedPkg =
    INITIAL_PACKAGES.find((p) => p.category === selectedCategory) || INITIAL_PACKAGES[0];

  const mainPackages = INITIAL_PACKAGES.filter((p) => p.category !== 'Serviço');

  return (
    <div className="min-h-screen bg-canvas text-text-primary">
      {/* CABEÇALHO FIXO */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-subtle bg-surface/90 shadow-md backdrop-blur-md'
            : 'border-b border-white/10 bg-[#1f130b]/45 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#topo" onClick={(e) => handleSmoothScroll(e, 'topo')}>
            <VolanteLogo variant={scrolled ? 'default' : 'white'} />
          </a>

          <nav
            className={`hidden items-center gap-6 text-sm font-semibold md:flex ${
              scrolled ? 'text-text-muted' : 'text-white/90'
            }`}
          >
            <a
              href="#categorias"
              onClick={(e) => handleSmoothScroll(e, 'categorias')}
              className="transition hover:text-accent-primary"
            >
              Pacotes &amp; CNH
            </a>
            <a
              href="#etapas"
              onClick={(e) => handleSmoothScroll(e, 'etapas')}
              className="transition hover:text-accent-primary"
            >
              Passo a Passo Detran
            </a>
            <a
              href="#diferenciais"
              onClick={(e) => handleSmoothScroll(e, 'diferenciais')}
              className="transition hover:text-accent-primary"
            >
              Frota &amp; Agenda
            </a>
            <a
              href="#localizacao"
              onClick={(e) => handleSmoothScroll(e, 'localizacao')}
              className="transition hover:text-accent-primary"
            >
              Unidade
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              href="/login"
              className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                scrolled
                  ? 'border border-subtle bg-surface text-text-primary hover:border-accent-primary hover:text-accent-primary'
                  : 'border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20'
              }`}
            >
              Acessar Sistema / Demo
            </Link>
          </div>
        </div>
      </header>

      {/* 1. HERO SECTION COM VÍDEO DE ALGUÉM ENSINANDO A DIRIGIR */}
      <section
        id="topo"
        className="relative flex min-h-[88vh] items-center overflow-hidden bg-[#1f130b] pt-24 text-white"
      >
        {/* Vídeo em loop de instrutor profissional ensinando aluno a dirigir */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source
            src="https://cdn.coverr.co/videos/user-ai-generation-vppv7DLxvgdK/1080p.mp4"
            type="video/mp4"
          />
          <source
            src="https://cdn.coverr.co/videos/user-ai-generation-vppv7DLxvgdK/720p.mp4"
            type="video/mp4"
          />
          <source
            src="https://cdn.coverr.co/videos/user-ai-generation-qMK3Z2p23VxA/720p.mp4"
            type="video/mp4"
          />
        </video>

        {/* Overlay quente escuro para leitura nítida mantendo o vídeo visível */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1f130b]/75 via-[#1f130b]/45 to-[#1f130b]/85" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e9d721]/30 bg-[#1f130b]/60 px-4 py-1.5 text-xs font-bold text-[#e9d721] backdrop-blur-md">
              <Bot className="h-4 w-4" />
              94% de Aprovação de Primeira &bull; Agendamento Inteligente
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow sm:text-5xl lg:text-6xl">
              Conquiste sua CNH com confiança desde a{' '}
              <span className="text-[#e9d721]">primeira aula ao volante.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Instrutores credenciados pacientes, carros e motos novos com duplo comando,
              acompanhamento de todas as etapas do Detran em tempo real e agendamento rápido
              direto pelo WhatsApp.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={`https://wa.me/5521974436415?text=${encodeURIComponent(
                  `Olá! Quero saber os valores e iniciar minha habilitação na Auto Escola Volante (${selectedPkg.name}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-accent-primary px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#b01a19]/30 transition hover:opacity-95"
              >
                <MessageCircle className="h-4 w-4" />
                Simular Minha CNH no WhatsApp
              </a>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                Acessar Painel / Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SIMULADOR RÁPIDO & PACOTES B2C */}
      <section id="categorias" className="bg-canvas py-20 text-text-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-accent-primary">
                Categorias &amp; Investimento Transparente
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold">
                Escolha sua categoria e veja as condições
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-subtle bg-surface p-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    selectedCategory === cat.id
                      ? 'bg-accent-primary text-white shadow'
                      : 'text-text-muted hover:text-text-primary'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {mainPackages.map((pkg) => {
              const active = pkg.category === selectedCategory;
              return (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedCategory(pkg.category as CnhCategory)}
                  className={`relative flex cursor-pointer flex-col justify-between rounded-2xl border p-6 transition ${
                    active
                      ? 'border-accent-primary bg-surface shadow-xl ring-2 ring-accent-primary/20'
                      : 'border-subtle bg-surface hover:border-accent-primary/50'
                  }`}
                >
                  {pkg.popular && (
                    <span className="absolute -top-3 right-4 rounded-full bg-[#e9d721] px-3 py-0.5 text-[10px] font-extrabold uppercase text-[#1f130b] shadow-sm border border-[#715830]/30">
                      Mais Procurado
                    </span>
                  )}
                  <div>
                    <span className="font-data text-[11px] font-bold uppercase text-accent-primary">
                      Categoria {pkg.category}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-extrabold">{pkg.name}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-text-muted">
                      {pkg.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-subtle pt-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-semibold text-text-muted">À vista Pix</span>
                      <span className="font-data text-2xl font-extrabold text-accent-primary">
                        {formatBRL(pkg.pixPrice)}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-text-muted">
                      <span>Ou no cartão:</span>
                      <strong className="font-data text-text-primary">{pkg.installments}</strong>
                    </div>
                    <a
                      href={`https://wa.me/5521974436415?text=${encodeURIComponent(
                        `Olá! Tenho interesse no pacote "${pkg.name}" (${formatBRL(pkg.pixPrice)} no Pix) da Auto Escola Volante.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-accent-primary/10 px-3 py-2 text-xs font-bold text-accent-primary transition hover:bg-accent-primary hover:text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> Garantir Condição
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PASSO A PASSO DETRAN (SEÇÃO ESCURA) */}
      <section
        id="etapas"
        className="border-y border-[#af8e38]/25 bg-[#1f130b] py-20 text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#e9d721]">
              Transparência Total
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold">
              Você acompanha cada etapa da sua CNH sem surpresas
            </h2>
            <p className="mt-3 text-sm text-white/75 sm:text-base">
              Nosso sistema controla suas 45h teóricas, exames e 20h práticas com horário
              marcado sem conflitos.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CNH_STAGES.map((st) => (
              <div
                key={st.id}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="font-data text-xs font-bold text-[#e9d721]">
                    ETAPA 0{st.order}
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  {st.label.replace(/^\d+\.\s*/, '')}
                </h3>
                <p className="mt-1.5 text-xs text-white/70">
                  Agendamento e acompanhamento direto pela secretaria Volante e avisos no
                  WhatsApp.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DIFERENCIAIS & GESTÃO */}
      <section id="diferenciais" className="bg-canvas py-20 text-text-primary">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-extrabold uppercase tracking-widest text-accent-primary">
              Operação Inteligente Volante
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold">
              Frota revisada, horários pontuais e instrutores dedicados ao seu ritmo
            </h2>
            <div className="mt-6 space-y-3.5">
              <div className="flex items-start gap-3 rounded-2xl border border-subtle bg-surface p-4">
                <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
                <div>
                  <div className="text-sm font-bold">Agenda sem choque de horário</div>
                  <div className="text-xs text-text-muted">
                    Sistema inteligente que bloqueia reservas duplicadas de carro, moto ou
                    instrutor.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-subtle bg-surface p-4">
                <Car className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                <div>
                  <div className="text-sm font-bold">Veículos 2024/2025 com duplo comando</div>
                  <div className="text-xs text-text-muted">
                    Onix, HB20, Polo e motos Honda/Yamaha com manutenção controlada por KM.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-subtle bg-surface p-4">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                <div>
                  <div className="text-sm font-bold">Simulado prático de percurso e baliza</div>
                  <div className="text-xs text-text-muted">
                    Treino focado nos critérios reais da banca do Detran para você passar de
                    primeira.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-subtle bg-surface p-7 shadow-2xl">
              <div className="flex items-center justify-between border-b border-subtle pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-accent-primary">
                    Acompanhamento do Aluno
                  </span>
                  <h3 className="mt-1 font-display text-xl font-extrabold">
                    Exemplo de Prontuário CNH
                  </h3>
                </div>
                <ShieldCheck className="h-7 w-7 text-emerald-500" />
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-muted">Categoria escolhida</span>
                  <strong className="font-data rounded-lg bg-accent-primary/10 px-2.5 py-1 text-accent-primary">
                    {selectedPkg.name}
                  </strong>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-text-muted">Progresso Aulas Práticas</span>
                    <span className="font-data text-accent-primary">16 / 20 horas (80%)</span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-subtle">
                    <div className="h-full w-[80%] rounded-full bg-gradient-to-r from-[#b01a19] to-[#e9d721]" />
                  </div>
                </div>
                <div className="rounded-xl bg-canvas p-3.5 text-xs text-text-muted">
                  Próxima aula confirmada via WhatsApp: <strong className="text-text-primary">Hoje • 14:00 • Onix Duplo Comando</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. RODAPÉ */}
      <footer
        id="localizacao"
        className="border-t border-[#af8e38]/25 bg-[#1f130b] py-12 text-white"
      >
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3">
          <div>
            <VolanteLogo variant="white" />
            <p className="mt-3 text-xs text-white/70">
              Av. Principal, 1580 — Centro &bull; Pátio próprio de baliza coberto
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-white/70">
              <Clock className="h-3.5 w-3.5 text-amber-400" /> Seg a Sex: 07h às 21h &bull; Sáb: 08h às 14h
            </p>
          </div>

          <div className="flex flex-col justify-center">
            <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-2 text-xs font-bold text-emerald-300">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
              Turmas Teóricas Abertas esta Semana
            </div>
            <p className="mt-2 flex items-center gap-1 text-xs text-white/70">
              <MapPin className="h-3.5 w-3.5 text-amber-400" /> Próximo à estação e área de exame Detran
            </p>
          </div>

          <div className="flex flex-col items-start justify-center gap-2 md:items-end">
            <Link
              href="/login"
              className="rounded-xl bg-accent-primary px-5 py-2.5 text-xs font-bold text-white transition hover:opacity-90"
            >
              Área Administrativa / Demo →
            </Link>
            <span className="text-[11px] text-white/60">
              © 2026 Auto Escola Volante • Todos os direitos reservados
            </span>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-4 pt-5 text-center sm:px-6">
          <p className="text-xs text-white/60">
            Desenvolvido por:{" "}
            <a
              href="https://intelligence-ia.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-white/80 underline-offset-4 transition hover:text-amber-400 hover:underline"
            >
              © 2026 intelligencIA. Todos os direitos reservados.
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
