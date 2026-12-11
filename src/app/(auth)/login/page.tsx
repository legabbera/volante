'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Car,
  Crown,
  Headphones,
  Lock,
  Mail,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { VolanteLogo } from '@/components/ui/volante-logo';
import { useVolante } from '@/components/providers';
import { DEMO_USERS } from '@/lib/mock-data';
import { UserRole } from '@/types/volante';

const ROLE_ICONS: Record<UserRole, React.ComponentType<{ className?: string }>> = {
  dono: Crown,
  instrutor: Car,
  vendedor: Briefcase,
  atendente: Headphones,
};

const ROLE_LANDING: Record<UserRole, string> = {
  dono: '/dashboard',
  instrutor: '/agenda',
  vendedor: '/precos-estoque',
  atendente: '/alunos',
};

export default function LoginPage() {
  const router = useRouter();
  const { loginAsRole } = useVolante();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lower = email.toLowerCase();
    const matched =
      DEMO_USERS.find((u) => lower.includes(u.role) || u.email === lower) || DEMO_USERS[0];
    loginAsRole(matched.role);
    router.push(ROLE_LANDING[matched.role]);
  };

  const handleDemoAccess = (role: UserRole) => {
    const user = DEMO_USERS.find((u) => u.role === role) || DEMO_USERS[0];
    setEmail(user.email);
    setPassword('volante2026');
    loginAsRole(role);
    setTimeout(() => {
      router.push(ROLE_LANDING[role]);
    }, 150);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Metade Esquerda (50% Desktop — Brand Showcase) */}
      <div className="bg-road-pattern relative hidden flex-col justify-between p-12 text-white lg:flex">
        <VolanteLogo variant="white" />

        <div className="max-w-lg">
          <h1 className="font-display text-4xl font-extrabold leading-tight">
            Gestão completa de Auto Escola com controle de acesso por função.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            Conecte recepção, vendedores, instrutores e direção em tempo real: acompanhamento
            de etapas do Detran, agenda sem conflito de veículos, estoque e WhatsApp IA.
          </p>

          <div className="mt-8 grid gap-3">
            <div className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
              <span className="text-xs font-medium text-white/85">Aprovação no 1º exame Detran</span>
              <span className="inline-flex items-center gap-1 font-data text-lg font-bold text-emerald-300">
                <Award className="h-4 w-4" /> 94%
              </span>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
              <span className="text-xs font-medium text-white/85">CNHs emitidas no ano</span>
              <span className="font-data text-lg font-bold text-amber-300">1.280</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
              <span className="text-xs font-medium text-white/85">Avaliação média dos alunos</span>
              <span className="inline-flex items-center gap-1 font-data text-lg font-bold text-amber-300">
                <Star className="h-4 w-4 fill-amber-300" /> 4.9★
              </span>
            </div>
          </div>
        </div>

        <div className="text-xs text-white/60">
          © 2026 Auto Escola Volante • Sistema CFC Multi-Nível
        </div>
      </div>

      {/* Metade Direita (50% Desktop — Autenticação + 4 Perfis Demo) */}
      <div className="flex flex-col justify-between bg-canvas p-6 sm:p-10 lg:p-12">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-text-muted transition hover:text-accent-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Voltar ao Site
          </Link>
          <ThemeToggle />
        </div>

        <div className="mx-auto my-6 w-full max-w-lg rounded-3xl border border-subtle bg-surface p-7 shadow-xl sm:p-8">
          <div className="mb-5">
            <h2 className="font-display text-2xl font-extrabold text-text-primary">
              Entrar no Sistema Volante
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Acesse com suas credenciais ou teste os 4 níveis de permissão em 1 clique.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-text-primary">
                E-mail ou Usuário
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-text-muted" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="dono@volantecfc.com.br"
                  className="w-full rounded-xl border border-subtle bg-canvas py-2.5 pl-10 pr-4 text-sm text-text-primary outline-none focus:border-accent-primary"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-text-primary">Senha</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-text-muted" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-subtle bg-canvas py-2.5 pl-10 pr-4 text-sm text-text-primary outline-none focus:border-accent-primary"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-primary px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:opacity-95"
            >
              Entrar no Painel
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Acesso Demonstração com Níveis de Acesso */}
          <div className="mt-6 border-t border-subtle pt-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-accent-primary">
                <Zap className="h-3.5 w-3.5 text-amber-500" /> Acesso Rápido Demonstração
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-text-muted">
                <Sparkles className="h-3 w-3" /> 4 Níveis de Acesso
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {DEMO_USERS.map((u) => {
                const Icon = ROLE_ICONS[u.role];
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => handleDemoAccess(u.role)}
                    className="group flex items-start gap-3 rounded-2xl border border-subtle bg-canvas p-3 text-left transition hover:border-accent-primary hover:bg-accent-primary/5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-primary/15 text-accent-primary transition group-hover:scale-105">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-text-primary capitalize">
                        {u.roleLabel}
                      </div>
                      <div className="mt-0.5 line-clamp-2 text-[10.5px] leading-snug text-text-muted">
                        {u.description}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="text-center text-[11px] text-text-muted">
          Auto Escola Volante &bull; Permissões ativas por perfil no menu lateral
        </div>
      </div>
    </div>
  );
}
