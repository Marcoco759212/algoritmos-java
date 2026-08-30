import { lessons } from './content';

export type ProgressState = {
  completedLessonSlugs: string[];
  solvedChallengeIds: string[];
  streak: number;
  lastVisit: string;
};

const KEY = 'algoritmos-java-progress';
const defaultState: ProgressState = { completedLessonSlugs: [], solvedChallengeIds: [], streak: 1, lastVisit: '' };

export function readProgress(): ProgressState {
  if (typeof window === 'undefined') return defaultState;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? { ...defaultState, ...JSON.parse(raw) } : defaultState;
  } catch {
    return defaultState;
  }
}

export function saveProgress(progress: ProgressState) {
  window.localStorage.setItem(KEY, JSON.stringify(progress));
  window.dispatchEvent(new CustomEvent('algoritmos-progress'));
}

export function touchVisit(progress: ProgressState): ProgressState {
  const today = new Date().toISOString().slice(0, 10);
  if (progress.lastVisit === today) return progress;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const next = { ...progress, lastVisit: today, streak: progress.lastVisit === yesterday ? progress.streak + 1 : progress.streak };
  saveProgress(next);
  return next;
}

export function progressPercent(progress: ProgressState) {
  return Math.round((progress.completedLessonSlugs.length / lessons.length) * 100);
}

export function toggleLesson(slug: string, progress: ProgressState) {
  const exists = progress.completedLessonSlugs.includes(slug);
  return { ...progress, completedLessonSlugs: exists ? progress.completedLessonSlugs.filter((item) => item !== slug) : [...progress.completedLessonSlugs, slug] };
}

export function solveChallenge(id: string, progress: ProgressState) {
  return progress.solvedChallengeIds.includes(id) ? progress : { ...progress, solvedChallengeIds: [...progress.solvedChallengeIds, id] };
}