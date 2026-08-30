import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { Lesson } from '@/lib/content';

export function AlgorithmVisualizer({ lesson }: { lesson: Lesson }) {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [arrayText, setArrayText] = useState(lesson.steps[0]?.values.join(', ') ?? '');
  const current = lesson.steps[Math.min(step, lesson.steps.length - 1)];
  const values = useMemo(() => arrayText.split(',').map((v) => Number(v.trim())).filter((v) => Number.isFinite(v)).slice(0, 12), [arrayText]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setStep((old) => {
      if (old >= lesson.steps.length - 1) { setRunning(false); return old; }
      return old + 1;
    }), 1100);
    return () => window.clearInterval(timer);
  }, [running, lesson.steps.length]);

  useEffect(() => { setStep(0); setRunning(false); setArrayText(lesson.steps[0]?.values.join(', ') ?? ''); }, [lesson.slug, lesson.steps]);
  const reset = () => { setStep(0); setRunning(false); };
  return <section className="overflow-hidden rounded-2xl border border-border bg-card" data-testid="visualizer">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4"><div><div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[.14em]"><span className="h-2 w-2 animate-pulse rounded-full bg-accent" /> visualizador</div><p className="mt-1 text-xs text-muted-foreground">Observa cómo piensa el algoritmo.</p></div><div className="flex items-center gap-1.5 rounded-lg bg-muted p-1"><button onClick={() => setStep((s) => Math.max(0, s - 1))} className="rounded-md p-1.5 hover:bg-card" data-testid="button-visualizer-previous"><ChevronLeft size={16} /></button><span className="px-2 font-mono text-[11px] text-muted-foreground">{step + 1} / {lesson.steps.length}</span><button onClick={() => setStep((s) => Math.min(lesson.steps.length - 1, s + 1))} className="rounded-md p-1.5 hover:bg-card" data-testid="button-visualizer-next"><ChevronRight size={16} /></button></div></div>
    <div className="p-5 md:p-7">
      <div className="mb-7 grid gap-4 md:grid-cols-[1fr_220px] md:items-end"><div><span className="font-mono text-xs text-primary">PASO {String(step + 1).padStart(2, '0')} · {current.label.toUpperCase()}</span><h3 className="mt-2 text-lg font-semibold" data-testid="text-visualizer-step">{current.detail}</h3></div><label className="block"><span className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"><SlidersHorizontal size={12} /> arreglo de ejemplo</span><input value={arrayText} onChange={(e) => setArrayText(e.target.value)} className="w-full rounded-lg border border-input bg-background px-3 py-2 font-mono text-xs outline-none transition-colors focus:border-primary" data-testid="input-visualizer-array" /></label></div>
      <div className="flex min-h-[132px] items-end justify-center gap-2 rounded-xl border border-border/70 bg-background px-3 pb-5 pt-7 paper-grid sm:gap-3">{values.map((value, i) => { const highlighted = i === Math.min(step, values.length - 1); const height = Math.max(28, Math.min(106, Math.abs(value) * 5 + 26)); return <div key={`${value}-${i}`} className="flex flex-col items-center gap-2" data-testid={`bar-array-${i}`}><span className={`font-mono text-[11px] ${highlighted ? 'font-bold text-primary' : 'text-muted-foreground'}`}>{value}</span><div className={`w-8 rounded-t-md transition-all duration-500 sm:w-11 ${highlighted ? 'bg-primary shadow-[0_0_0_3px_hsl(var(--primary)/.16)]' : 'bg-secondary'}`} style={{ height }} /></div>; })}</div>
      <div className="mt-6 flex items-center justify-between"><button onClick={reset} className="flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground" data-testid="button-visualizer-reset"><RotateCcw size={14} /> Reiniciar</button><button onClick={() => setRunning((r) => !r)} className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground transition-transform hover:-translate-y-0.5" data-testid="button-visualizer-play">{running ? <Pause size={14} /> : <Play size={14} />}{running ? 'Pausar' : 'Ejecutar paso a paso'}</button></div>
    </div>
  </section>;
}