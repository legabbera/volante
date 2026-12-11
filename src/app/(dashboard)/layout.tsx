'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bot,
  CalendarClock,
  Car,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Lock,
  LogOut,
  ShieldCheck,
  Tags,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { VolanteLogo } from '@/components/ui/volante-logo';
import { useVolante } from '@/components/providers';
import { DEMO_USERS, ModuleRoute, ROLE_PERMISSIONS } from '@/lib/mock-data';
import { TimeFilter, UserRole } from '@/types/volante';

const NAV_ITEMS: {
  href: ModuleRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { href: '/dashboard', label: 'Visão Geral & KPIs', icon: LayoutDashboard },
  { href: '/alunos', label: 'Etapas CNH & Alunos', icon: GraduationCap },
  { href: '/agenda', label: 'Agenda Prática', icon: CalendarClock },
  { href: '/precos-estoque', label: 'Preços & Estoque', icon: Tags },
  { href: '/frota', label: 'Frota & Manutenção', icon: Car },
  { href: '/whatsapp-ia', label: 'WhatsApp IA', icon: Bot },
];

const FILTERS: TimeFilter[] = ['Hoje', 'Semana', 'Mês', 'Ano'];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() as ModuleRoute;
  const router = useRouter();
  const { currentUser, loginAsRole, timeFilter, setTimeFilter, aiEnabled } = useVolante();

  const allowedRoutes = ROLE_PERMISSIONS[currentUser.role] || [];
  const hasPermission = !NAV_ITEMS.some((n) => n.href === pathname) || allowedRoutes.includes(pathname);

  const handleQuickRoleSwitch = (nextRole: UserRole) => {
    loginAsRole(nextRole);
    const nextAllowed = ROLE_PERMISSIONS[nextRole];
    if (!nextAllowed.includes(pathname)) {
      router.push(nextAllowed[0] || '/dashboard');
    }
  };

  return (
    <div className="flex min-h-screen bg-canvas text-text-primary">
      {/* Sidebar Desktop */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-subtle bg-surface p-5 lg:flex">
        <div>
          <Link href={allowedRoutes[0] || '/dashboard'} className="block pb-6">
            <VolanteLogo />
          </Link>

          <div className="mb-4 rounded-xl border border-subtle bg-canvas p-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-primary text-xs font-extrabold text-white">
                {currentUser.initials}
              </div>
              <div className="min-w-0">
                <div className="truncate text-xs font-extrabold">{currentUser.name}</div>
                <div className="flex items-center gap-1 text-[10.5px] font-bold text-accent-primary">
                  <ShieldCheck className="h-3 w-3 shrink-0" />
                  <span className="truncate">{currentUser.roleLabel}</span>
                </div>
              </div>
            </div>
          </div>

          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              const allowed = allowedRoutes.includes(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${
                    active
                      ? 'bg-accent-primary text-white shadow-md'
                      : allowed
                        ? 'text-text-muted hover:bg-subtle/60 hover:text-text-primary'
                        : 'text-text-muted/45 hover:bg-subtle/30'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                  {!allowed && <Lock className="ml-auto h-3.5 w-3.5 opacity-60" />}
                  {allowed && item.href === '/whatsapp-ia' && (
                    <span
                      className={`ml-auto h-2 w-2 rounded-full ${
                        aiEnabled ? 'bg-emerald-400' : 'bg-amber-400'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-subtle pt-4">
          <div className="px-1">
            <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-text-muted">
              Testar Nível de Acesso
            </label>
            <select
              aria-label="Alternar nível de acesso"
              value={currentUser.role}
              onChange={(e) => handleQuickRoleSwitch(e.target.value as UserRole)}
              className="w-full rounded-xl border border-subtle bg-canvas px-2.5 py-1.5 text-xs font-bold text-text-primary outline-none focus:border-accent-primary"
            >
              {DEMO_USERS.map((u) => (
                <option key={u.id} value={u.role}>
                  {u.roleLabel}
                </option>
              ))}
            </select>
          </div>

          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-bold text-text-muted transition hover:bg-subtle/60 hover:text-text-primary"
          >
            <Globe className="h-4 w-4" /> Ver Site B2C
          </Link>
          <Link
            href="/login"
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-bold text-red-500 transition hover:bg-red-500/10"
          >
            <LogOut className="h-4 w-4" /> Trocar Usuário / Sair
          </Link>
        </div>
      </aside>

      {/* Área Principal */}
      <div className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-0">
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-subtle bg-surface/90 px-4 py-3 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3 lg:hidden">
            <VolanteLogo compact />
          </div>

          <div className="inline-flex rounded-xl border border-subtle bg-canvas p-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setTimeFilter(f)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  timeFilter === f
                    ? 'bg-accent-primary text-white shadow-sm'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-1.5 rounded-xl border border-accent-primary/30 bg-accent-primary/10 px-3 py-1.5 text-xs font-bold text-accent-primary sm:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5" /> Nível: {currentUser.roleLabel}
            </span>
            <ThemeToggle />
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6">
          {hasPermission ? (
            children
          ) : (
            <div className="mx-auto my-12 max-w-lg rounded-3xl border border-red-500/30 bg-surface p-8 text-center shadow-xl">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/15 text-red-500">
                <Lock className="h-7 w-7" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-extrabold">
                Acesso Restrito por Nível
              </h2>
              <p className="mt-2 text-sm text-text-muted">
                O perfil atual (<strong>{currentUser.roleLabel}</strong>) não possui permissão
                para acessar este módulo. Troque para o nível <strong>Dono</strong> na barra
                lateral ou acesse uma área liberada para sua função.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href={allowedRoutes[0] || '/login'}
                  className="rounded-xl bg-accent-primary px-5 py-2.5 text-xs font-bold text-white"
                >
                  Ir para Meu Painel
                </Link>
                <button
                  type="button"
                  onClick={() => handleQuickRoleSwitch('dono')}
                  className="rounded-xl border border-subtle bg-canvas px-5 py-2.5 text-xs font-bold text-text-primary hover:border-accent-primary"
                >
                  Entrar como Dono (Acesso Total)
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Bottom Bar Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-subtle bg-surface/95 py-2 backdrop-blur-md lg:hidden">
        {NAV_ITEMS.filter((item) => allowedRoutes.includes(item.href))
          .slice(0, 5)
          .map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-bold ${
                  active ? 'text-accent-primary' : 'text-text-muted'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label.split(' ')[0]}</span>
              </Link>
            );
          })}
      </nav>
    </div>
  );
}
