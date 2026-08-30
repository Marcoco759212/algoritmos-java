import { useEffect, useState } from 'react';
import { Check, Lightbulb, Play, RotateCcw, Target, Terminal } from 'lucide-react';
import { challenges, type Challenge, type Difficulty } from '@/lib/content';
import { readProgress, saveProgress, solveChallenge, type ProgressState } from '@/lib/progress';
import { DifficultyBadge, EmptyState } from '@/components/ui-pieces';

const filters = ['Todos', 'Inicial', 'Intermedio', 'Desafío'] as const;

function ChallengeCard({ challenge, progress, onSolved }: { challenge: Challenge; progress: ProgressState; onSolved: (id: string) => void }) {
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<'idle' | 'success' | 'error'>('idle');
  const solved = progress.solvedChallengeIds.includes(challenge.id);
  const check = () => { if (answer.trim().toLowerCase().replace(/\s/g, '') === challenge.answer.toLowerCase().replace(/\s/g, '')) { setFeedback('success'); onSolved(challenge.id); } else setFeedback('error'); };
  return <article className={`stagger-in rounded-2xl border bg-card p-5 transition-shadow hover:shadow-[0_10px_30px_hsl(215_42%_15%_/_0.08)] md:p-6 ${solved ? 'border-accent/50' : 'border-border'}`} data-testid={`card-challenge-${challenge.id}`}>
    <div className="mb-5 flex items-start justify-between gap-3"><div><div className="mb-2 flex items-center gap-2"><span className="rounded-md bg-muted px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{challenge.topic}</span><DifficultyBadge difficulty={challenge.difficulty} /></div><h2 className="text-lg font-semibold">{challenge.title}</h2></div>{solved && <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground"><Check size={16} /></span>}</div>
    <p className="min-h-[48px] text-sm leading-6 text-muted-foreground">{challenge.prompt}</p>
    <div className="mt-5 overflow-hidden rounded-xl border border-[#26364a] bg-[#132338]"><div className="flex items-center gap-2 border-b border-[#2a3f55] px-4 py-2.5"><Terminal size={13} className="text-[#8ca0b7]" /><span className="font-mono text-[10px] text-[#8ca0b7]">Tu respuesta</span></div><pre className="overflow-x-auto p-4 font-mono text-[11px] leading-6 text-[#d8e1ea]">{challenge.starterCode}</pre></div>
    <div className="mt-4 flex gap-2"><input value={answer} onChange={(e) => { setAnswer(e.target.value); setFeedback('idle'); }} placeholder="Escribe la línea que falta..." className={`min-w-0 flex-1 rounded-lg border bg-background px-3 py-2.5 font-mono text-[11px] outline-none focus:border-primary ${feedback === 'error' ? 'border-destructive' : 'border-input'}`} data-testid={`input-answer-${challenge.id}`} /><button onClick={check} className="flex shrink-0 items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-primary-foreground transition-transform hover:-translate-y-0.5" data-testid={`button-check-${challenge.id}`}><Play size={13} fill="currentColor" /> Revisar</button></div>
    {feedback === 'success' && <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-accent" data-testid={`status-challenge-${challenge.id}`}><Check size={14} /> Correcto. Esa intuición ya es tuya.</p>}
    {feedback === 'error' && <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-destructive" data-testid={`status-challenge-${challenge.id}`}>Aún no. Revisa la pista y prueba otra vez.</p>}
    <div className="mt-4 border-t border-border/70 pt-3"><p className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"><Lightbulb size={14} className="mt-0.5 shrink-0 text-primary" /><span><strong className="text-foreground">Pista:</strong> {challenge.hint}</span></p></div>
  </article>;
}

export default function ChallengesPage() {
  const [filter, setFilter] = useState<typeof filters[number]>('Todos');
  const [topic, setTopic] = useState('Todos');
  const [progress, setProgress] = useState<ProgressState>(() => readProgress());
  useEffect(() => { const sync = () => setProgress(readProgress()); window.addEventListener('algoritmos-progress', sync); return () => window.removeEventListener('algoritmos-progress', sync); }, []);
  const filtered = challenges.filter((challenge) => (filter === 'Todos' || challenge.difficulty === filter) && (topic === 'Todos' || challenge.topic === topic));
  const onSolved = (id: string) => { const next = solveChallenge(id, progress); setProgress(next); saveProgress(next); };
  return <div className="space-y-9"><header className="stagger-in flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="font-mono text-[10px] uppercase tracking-[.2em] text-primary">práctica deliberada</p><h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Retos pequeños.<br /><span className="text-accent">Victorias reales.</span></h1><p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">Completa una línea, mira qué cambia y construye confianza en cada intento.</p></div><div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3"><Target size={18} className="text-primary" /><div><p className="font-mono text-lg font-bold">{progress.solvedChallengeIds.length}<span className="text-muted-foreground">/4</span></p><p className="text-[10px] text-muted-foreground">retos resueltos</p></div></div></header>
    <div className="flex flex-col gap-3 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between"><div className="flex flex-wrap gap-2">{filters.map((item) => <button key={item} onClick={() => setFilter(item)} className={`rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${filter === item ? 'border-foreground bg-foreground text-background' : 'border-border bg-card text-muted-foreground hover:text-foreground'}`} data-testid={`button-filter-${item}`}>{item}</button>)}</div><select value={topic} onChange={(e) => setTopic(e.target.value)} className="w-fit rounded-lg border border-input bg-card px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground outline-none" data-testid="select-challenge-topic"><option>Todos</option><option>Búsqueda</option><option>Ordenamiento</option><option>Estructuras</option></select></div>
    {filtered.length ? <div className="grid gap-5 lg:grid-cols-2">{filtered.map((challenge) => <ChallengeCard key={challenge.id} challenge={challenge} progress={progress} onSolved={onSolved} />)}</div> : <EmptyState title="No hay retos con estos filtros" body="Prueba otra combinación: el algoritmo correcto a veces aparece cuando ampliamos el rango." />}
    <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground"><RotateCcw size={13} /> Tus respuestas y avances se guardan en este navegador.</div>
  </div>;
}