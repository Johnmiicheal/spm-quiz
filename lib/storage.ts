import { UserProgress, SectionProgress } from "./types";

const STORAGE_KEY = "spm-quiz-progress";

const defaultProgress: UserProgress = {
  sections: {},
  totalXP: 0,
  streak: 0,
};

export function getProgress(): UserProgress {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    return JSON.parse(raw);
  } catch {
    return defaultProgress;
  }
}

export function saveQuizResult(
  sectionId: string,
  score: number,
  totalQuestions: number,
  xpEarned: number
) {
  const progress = getProgress();
  const existing = progress.sections[sectionId];

  const sectionProgress: SectionProgress = {
    bestScore: existing ? Math.max(existing.bestScore, score) : score,
    totalQuestions,
    totalXP: (existing?.totalXP ?? 0) + xpEarned,
    attempts: (existing?.attempts ?? 0) + 1,
    lastAttempt: new Date().toISOString(),
  };

  progress.sections[sectionId] = sectionProgress;
  progress.totalXP += xpEarned;

  const today = new Date().toDateString();
  const lastPlayed = progress.lastPlayed
    ? new Date(progress.lastPlayed).toDateString()
    : null;

  if (lastPlayed !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (lastPlayed === yesterday.toDateString()) {
      progress.streak += 1;
    } else if (lastPlayed !== today) {
      progress.streak = 1;
    }
  }
  progress.lastPlayed = new Date().toISOString();

  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  return progress;
}
