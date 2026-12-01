import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { playLevelUpSound, playXpGainSound } from '@/lib/soundEffects';
import { calculateLevelProgress, detectLevelUp, XP_RULES, type EvaluatedAchievement, type PlayerLevel } from '../progression';
import { studyItems, type StudyItem } from './catalog';
import {
  dateKey, pendingReviews, readLegacyProgress, scheduleReviews, studyAchievements,
  type Assessment, type ItemProgress, type Note, type StudyProgress, type StudyStatus,
} from './progress';

const storageKey = 'tatu_python_study_v1';

function readProgress(fallback: StudyProgress): StudyProgress {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (Number.isInteger(stored?.xp) && stored.xp >= 0 && stored.items && Array.isArray(stored.notes)) {
      return stored;
    }
  } catch {
    // The legacy profile remains available if the Python tracker cannot be loaded.
  }
  return fallback;
}

function timestamp(now: Date) {
  return dateKey(now) + 'T' + now.toTimeString().slice(0, 8) + '.' + String(now.getMilliseconds()).padStart(3, '0');
}

export function useStudyProgress() {
  const [{ profile, lessons: legacyLessons }] = useState(readLegacyProgress);
  const [progress, setProgress] = useState(() => readProgress({ xp: profile.xp, items: {}, notes: [] }));
  const latest = useRef(progress);
  const [today, setToday] = useState(() => dateKey());
  const [storageError, setStorageError] = useState(false);
  const [xpDelta, setXpDelta] = useState<{ id: number; amount: number; type: 'gain' } | null>(null);
  const [levelUp, setLevelUp] = useState<PlayerLevel | null>(null);
  const [achievement, setAchievement] = useState<EvaluatedAchievement | null>(null);
  const closeLevelUp = useCallback(() => setLevelUp(null), []);
  const closeAchievement = useCallback(() => setAchievement(null), []);

  useEffect(() => {
    const refreshDate = () => setToday(dateKey());
    const syncProgress = (event: StorageEvent) => {
      if (event.key !== storageKey) return;
      latest.current = readProgress(latest.current);
      setProgress(latest.current);
    };
    const interval = window.setInterval(refreshDate, 60_000);
    document.addEventListener('visibilitychange', refreshDate);
    window.addEventListener('storage', syncProgress);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', refreshDate);
      window.removeEventListener('storage', syncProgress);
    };
  }, []);

  type ProgressUpdate = (current: StudyProgress, now: Date) => StudyProgress;

  async function save(update: ProgressUpdate) {
    try {
      if (navigator.locks) {
        return await navigator.locks.request(storageKey, () => commit(update));
      }
      return commit(update);
    } catch {
      setStorageError(true);
      return false;
    }
  }

  function commit(update: ProgressUpdate) {
    const current = readProgress(latest.current);
    const now = new Date();
    setToday(dateKey(now));
    const next = update(current, now);
    if (next === current) return true;

    const previousIds = new Set(studyAchievements(current, profile).filter((item) => item.unlocked).map((item) => item.id));
    const earned = studyAchievements(next, profile).filter((item) => item.unlocked && !previousIds.has(item.id));
    next.xp += earned.reduce((sum, item) => sum + item.xpBonus, 0);
    // Achievement bonuses can also cross the Centena de XP milestone.
    const century = studyAchievements(next, profile).find((item) => item.id === 'ach-century');
    if (century?.unlocked && !previousIds.has(century.id) && !earned.some((item) => item.id === century.id)) {
      earned.push(century);
      next.xp += century.xpBonus;
    }
    next.xp = Math.min(next.xp, 10_000_000);

    localStorage.setItem(storageKey, JSON.stringify(next));
    setStorageError(false);
    latest.current = next;
    setProgress(next);
    if (earned.length) setAchievement(earned[0]);
    const levelChange = detectLevelUp(current.xp, next.xp);
    if (levelChange) setLevelUp(levelChange.newLevel);
    if (next.xp > current.xp) {
      setXpDelta({ id: now.getTime(), amount: next.xp - current.xp, type: 'gain' });
      const play = levelChange ? playLevelUpSound : playXpGainSound;
      play(profile.soundEnabled !== false);
    }
    return true;
  }

  function setItemStatus(item: StudyItem, status: StudyStatus, preserveCompletion = false) {
    return save((current, now) => {
      const previous = current.items[item.id];
      const previousStatus = previous?.status ?? 'pending';
      if (preserveCompletion && previousStatus === 'done') return current;
      const lastItemId = status === 'pending' ? current.lastItemId : item.id;
      if (previousStatus === status && lastItemId === current.lastItemId) return current;
      const entry = { ...previous, status };
      let xp = current.xp;
      if (status === 'done' && !entry.firstCompletedAt) {
        entry.firstCompletedAt = timestamp(now);
        entry.reviews = scheduleReviews(now);
        xp += item.kind === 'exercise' ? XP_RULES.STANDARD_STEP_XP : 0;
      }
      return { ...current, xp, lastItemId, items: { ...current.items, [item.id]: entry } };
    });
  }

  function setAssessment(itemId: string, assessment?: Assessment) {
    save((current) => {
      const previous = current.items[itemId] as ItemProgress | undefined;
      return { ...current, items: { ...current.items, [itemId]: { status: 'pending', ...previous, assessment } } };
    });
  }

  function saveNote(input: Pick<Note, 'topic' | 'kind' | 'text'>, id?: string) {
    return save((current, now) => ({
      ...current,
      notes: id
        ? current.notes.map((note) => note.id === id ? { ...note, ...input } : note)
        : [{ ...input, id: crypto.getRandomValues(new Uint32Array(2)).join('-'), createdAt: timestamp(now), reviews: scheduleReviews(now) }, ...current.notes],
    }));
  }

  function completeReview(target: ReturnType<typeof pendingReviews>[number]) {
    save((current, now) => {
      const entry = target.source === 'item' ? current.items[target.id] : current.notes.find((note) => note.id === target.id);
      if (!entry?.reviews || ('status' in entry && entry.status !== 'done')) return current;
      const review = entry.reviews.find((candidate) => candidate.interval === target.interval);
      if (!review || review.completedAt || review.due > dateKey(now)) return current;
      const reviews = entry.reviews.map((candidate) =>
        candidate === review ? { ...candidate, completedAt: timestamp(now) } : candidate,
      );
      const next = { ...current, xp: current.xp + XP_RULES.STANDARD_STEP_XP };
      if (target.source === 'item') {
        next.items = { ...current.items, [target.id]: { ...current.items[target.id], reviews } };
      } else {
        next.notes = current.notes.map((note) => note.id === target.id ? { ...note, reviews } : note);
      }
      return next;
    });
  }

  const overview = useMemo(() => {
    const completed = studyItems.filter((item) => progress.items[item.id]?.status === 'done').length;
    const lastIndex = studyItems.findIndex((item) => item.id === progress.lastItemId);
    const isUnfinished = (item: StudyItem) => progress.items[item.id]?.status !== 'done';
    return {
      completed,
      next: studyItems.find((item, index) => index >= lastIndex && isUnfinished(item)) ?? studyItems.find(isUnfinished),
      reviews: pendingReviews(progress),
      achievements: studyAchievements(progress, profile).filter((item) => item.unlocked),
      level: calculateLevelProgress(progress.xp).currentLevel,
    };
  }, [progress, profile]);

  return {
    progress, profile, today, overview, legacyLessons, storageError,
    setItemStatus, setAssessment, saveNote, completeReview,
    xpDelta, levelUp, closeLevelUp, achievement, closeAchievement,
  };
}

export type StudyTracker = ReturnType<typeof useStudyProgress>;
