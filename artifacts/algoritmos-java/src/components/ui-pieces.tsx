import { Check, ChevronRight, Circle, Clock3, Code2, LockKeyhole } from 'lucide-react';
import { Link } from 'wouter';
import type { Difficulty, Lesson } from '@/lib/content';
import type { ProgressState } from '@/lib/progress';

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const styles = difficulty === 'Inicial' ? 'bg-secondary text-secondary-foreground' : difficulty === 'Intermedio' ? 'bg-primary/15 text-foreground' : 'bg-accent/15 text-accent';
  return <span className={`inline-flex rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wide ${styles}`} data-testid={`badge-difficulty-${difficulty}`}>{difficulty}</span>;
}

export function LessonRow({ lesson, progress, index }: { lesson: Lesson; progress: ProgressState; index: number }) {
  const done = progress.completedLessonSlugs.includes(lesson.slug);
  return <Link href={`/leccion/${lesson.slug}`} className={`stagger-in delay-${Math.min(index + 1, 5)} group flex items-center gap-4 border-b border-border/70 py-4 transition-colors last:border-0 hover:bg-muted/45 ${done ? 'opacity-75' : ''}`} data-testid={`link-lesson-${lesson.slug}`}>
    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs ${done ? 'border-accent bg-accent text-accent-foreground' : 'border-border bg-card text-muted-foreground'}`}>{done ? <Check size={14} /> : String(index + 1).padStart(2, '0')}</span>
    <span className="min-w-0 flex-1"><span className={`block truncate text-sm font-semibold ${done ? 'line-through decoration-accent/60' : ''}`}>{lesson.title}</span><span className="mt-1 flex items-center gap-3 text-xs text-muted-foreground"><span className="flex items-center gap-1"><Clock3 size={12} /> {lesson.duration}</span><DifficultyBadge difficulty={lesson.difficulty} /></span></span>
    <ChevronRight size={17} className="text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
  </Link>;
}

export function CodeBlock({ code, activeLine }: { code: string; activeLine?: number }) {
  return <div className="overflow-hidden rounded-2xl border border-[#26364a] bg-[#132338] shadow-[0_12px_30px_hsl(215_42%_15%_/_0.14)]" data-testid="code-block">
    <div className="flex items-center justify-between border-b border-[#2a3f55] px-4 py-3"><div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-[#df826a]" /><span className="h-2 w-2 rounded-full bg-[#ddb85c]" /><span className="h-2 w-2 rounded-full bg-[#76bca4]" /></div><span className="font-mono text-[10px] text-[#8ca0b7]">Solution.java</span><Code2 size={14} className="text-[#8ca0b7]" /></div>
    <pre className="overflow-x-auto p-5 text-[12px] leading-7 text-[#d8e1ea]"><code>{code.split('\n').map((line, i) => <span key={`${i}-${line}`} className={`block min-w-max ${activeLine === i + 1 ? 'rounded bg-[#e3a84d]/15 text-[#f4c976]' : ''}`}><span className="mr-5 inline-block w-4 select-none text-right text-[#62758b]">{i + 1}</span>{line || ' '}</span>)}</code></pre>
  </div>;
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return <div className="rounded-2xl border border-dashed border-border bg-card/60 px-6 py-14 text-center"><Circle className="mx-auto mb-4 text-muted-foreground" size={28} strokeWidth={1.4} /><h3 className="font-mono text-sm font-bold">{title}</h3><p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">{body}</p></div>;
}

export function LockedLabel() {
  return <span className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-muted-foreground"><LockKeyhole size={12} /> próximo</span>;
}