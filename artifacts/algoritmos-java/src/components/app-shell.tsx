import { useEffect, useState, type ReactNode } from 'react';
import { BookOpen, Flame, GitBranch, Home, Menu, Route as RouteIcon, Sparkles, Target, X } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { progressPercent, readProgress, touchVisit, type ProgressState } from '@/lib/progress';

const navItems = [
  { href: '/', label: 'Inicio', icon: Home },
  { href: '/ruta', label: 'Mi ruta', icon: RouteIcon },
  { href: '/retos', label: 'Retos', icon: Target },
  { href: '/progreso', label: 'Progreso', icon: GitBranch },
];

export function AppShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState<ProgressState>(() => readProgress());

  useEffect(() => {
    setProgress(touchVisit(readProgress()));
    const sync = () => setProgress(readProgress());
    window.addEventListener('algoritmos-progress', sync);
    return () => window.removeEventListener('algoritmos-progress', sync);
  }, []);

  const closeMobile = () => setMobileOpen(false);
  return (
    <div className="min-h-[100dvh] bg-background">
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[272px] flex-col bg-sidebar text-sidebar-foreground transition-transform duration-300 md:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between px-7 py-7">
          <Link href="/" onClick={closeMobile} className="flex items-center gap-3" data-testid="link-brand">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sidebar-primary font-mono text-lg font-bold text-sidebar-primary-foreground shadow-[3px_3px_0_hsl(var(--sidebar-accent))]">{'</>'}</span>
            <span><span className="block font-mono text-sm font-bold tracking-tight">algoritmos</span><span className="block font-mono text-xs text-sidebar-accent-foreground">.java</span></span>
          </Link>
          <button onClick={closeMobile} className="rounded-lg p-2 text-sidebar-accent-foreground md:hidden" data-testid="button-close-menu"><X size={18} /></button>
        </div>

        <div className="mx-5 mb-7 rounded-2xl border border-sidebar-border bg-sidebar-accent/40 p-4">
          <div className="mb-3 flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-[.18em] text-sidebar-accent-foreground">Tu cuaderno</span><Sparkles size={14} className="text-sidebar-primary" /></div>
          <div className="mb-2 flex items-end justify-between"><span className="font-mono text-2xl font-bold">{progressPercent(progress)}%</span><span className="text-xs text-sidebar-accent-foreground">{progress.completedLessonSlugs.length}/8 lecciones</span></div>
          <div className="h-1.5 overflow-hidden rounded-full bg-sidebar/70"><div className="h-full rounded-full bg-sidebar-primary transition-all duration-500" style={{ width: `${progressPercent(progress)}%` }} /></div>
          <div className="mt-3 flex items-center gap-2 text-xs text-sidebar-accent-foreground"><Flame size={13} className="text-sidebar-primary" /> {progress.streak} días de racha</div>
        </div>

        <nav className="flex-1 space-y-1 px-4">
          <p className="mb-3 px-3 font-mono text-[10px] uppercase tracking-[.2em] text-sidebar-accent-foreground/60">Espacio de estudio</p>
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = href === '/' ? location === '/' : location.startsWith(href);
            return <Link href={href} onClick={closeMobile} key={href} data-testid={`link-nav-${label.toLowerCase().replace(' ', '-')}`} className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors ${active ? 'bg-sidebar-primary font-semibold text-sidebar-primary-foreground' : 'text-sidebar-accent-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground'}`}><Icon size={17} strokeWidth={active ? 2.5 : 1.8} /><span>{label}</span>{active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-sidebar-primary-foreground" />}</Link>;
          })}
          <div className="my-7 border-t border-sidebar-border" />
          <p className="mb-3 px-3 font-mono text-[10px] uppercase tracking-[.2em] text-sidebar-accent-foreground/60">Atajos</p>
          <Link href="/leccion/big-o" onClick={closeMobile} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-sidebar-accent-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-sidebar-foreground" data-testid="link-sidebar-recommended"><BookOpen size={17} /><span>Lección recomendada</span></Link>
        </nav>
        <div className="border-t border-sidebar-border px-7 py-5"><p className="font-mono text-[10px] leading-relaxed text-sidebar-accent-foreground/60">“La claridad llega<br />paso a paso.”</p></div>
      </aside>

      <div className="md:pl-[272px]">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-border/80 bg-background/90 px-5 backdrop-blur-md md:px-10">
          <button onClick={() => setMobileOpen(true)} className="rounded-lg border border-border bg-card p-2 md:hidden" data-testid="button-open-menu"><Menu size={20} /></button>
          <div className="hidden items-center gap-2 text-xs text-muted-foreground md:flex"><span className="font-mono text-primary">~/</span><span>laboratorio</span><span>/</span><span className="text-foreground">{location === '/' ? 'inicio' : location.slice(1).split('/')[0]}</span></div>
          <div className="ml-auto flex items-center gap-3"><div className="hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground sm:flex"><span className="h-2 w-2 rounded-full bg-accent" /> guardado localmente</div><div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary font-mono text-xs font-bold text-secondary-foreground" data-testid="avatar-user">AM</div></div>
        </header>
        <main className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 md:py-10">{children}</main>
      </div>
      {mobileOpen && <button aria-label="Cerrar menú" onClick={closeMobile} className="fixed inset-0 z-30 bg-sidebar/35 md:hidden" data-testid="button-menu-overlay" />}
    </div>
  );
}