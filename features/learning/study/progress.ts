import type { UserLearningState } from '@/types/learning';
import { evaluateAchievements, type EvaluatedAchievement } from '../progression';
import { isValidId, validateUserState } from '@/utils/validation';
import { studyWorlds } from './catalog';

export const statusLabels = {
  pending: 'Pendente',
  active: 'Em andamento',
  done: 'Concluído',
};

export const assessmentLabels = {
  understood: 'Entendi',
  practice: 'Preciso praticar',
  review: 'Preciso revisar',
};

export const topics = ['Python', 'Automação', 'IA'] as const;
export type StudyStatus = keyof typeof statusLabels;
export type Assessment = keyof typeof assessmentLabels;
export type StudyTopic = (typeof topics)[number];

export interface Review {
  interval: number;
  due: string;
  completedAt?: string;
}

export interface ItemProgress {
  status: StudyStatus;
  assessment?: Assessment;
  firstCompletedAt?: string;
  reviews?: Review[];
}

export interface Note {
  id: string;
  topic: StudyTopic;
  kind: 'Anotação' | 'Dúvida';
  text: string;
  createdAt: string;
  reviews: Review[];
}

export interface StudyProgress {
  xp: number;
  lastItemId?: string;
  items: Record<string, ItemProgress>;
  notes: Note[];
}

const legacyKey = 'tatu_learning_progress_v2';
const emptyProfile: UserLearningState = {
  userName: 'Explorador',
  xp: 0,
  streakDays: 0,
  completedModulesCount: 0,
  totalModulesCount: 0,
  currentModuleId: 'html-mod-1',
  completedLessonIds: [],
  avatarMood: 'happy',
  soundEnabled: true,
};

function readLegacyProfile() {
  try {
    return validateUserState(JSON.parse(localStorage.getItem(legacyKey) || 'null'), emptyProfile);
  } catch {
    return emptyProfile;
  }
}

export function readLegacyProgress() {
  const profile = readLegacyProfile();
  const completedIds = new Set([...(profile.completedLessonIds ?? []), ...(profile.completedQuestIds ?? [])]);
  const titles = new Map<string, string>();
  let completedModules = 0;
  try {
    const modules = JSON.parse(localStorage.getItem(legacyKey + '_modules') || '[]');
    if (Array.isArray(modules)) {
      for (const module of modules) {
        if (!Array.isArray(module?.lessons)) continue;
        if (module.status === 'completed') completedModules += 1;
        for (const lesson of module.lessons) {
          if (!isValidId(lesson?.id)) continue;
          if (lesson.isCompleted === true) completedIds.add(lesson.id);
          if (typeof lesson.title === 'string') titles.set(lesson.id, lesson.title);
        }
      }
    }
  } catch {
    // Completion IDs may still be available from the legacy profile.
  }
  return {
    profile: {
      ...profile,
      completedLessonIds: [...completedIds],
      completedModulesCount: Math.max(profile.completedModulesCount, completedModules),
    },
    lessons: [...completedIds].map((id) => titles.get(id) ?? id),
  };
}

export function dateKey(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}

const dateFormatter = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' });

export function formatStudyDate(day: string) {
  return dateFormatter.format(new Date(day.slice(0, 10) + 'T12:00:00'));
}

export function scheduleReviews(date: Date): Review[] {
  let previous = '';
  return [1, 3, 7].map((interval) => {
    const due = new Date(date);
    due.setDate(due.getDate() + interval);
    while (due.getDay() === 0 || due.getDay() === 6 || dateKey(due) <= previous) {
      due.setDate(due.getDate() + 1);
    }
    previous = dateKey(due);
    return { interval, due: previous };
  });
}

export function pendingReviews(progress: StudyProgress) {
  return [
    ...Object.entries(progress.items).flatMap(([id, item]) =>
      item.status === 'done' ? (item.reviews ?? []).map((review) => ({ ...review, id, source: 'item' as const })) : [],
    ),
    ...progress.notes.flatMap((note) => note.reviews.map((review) => ({ ...review, id: note.id, source: 'note' as const }))),
  ].filter((review) => !review.completedAt).sort((a, b) => a.due.localeCompare(b.due));
}

const studyAchievementCopy: Record<string, [string, string]> = {
  'ach-first-code': ['Você concluiu sua primeira atividade.', 'Conclua uma aula ou exercício.'],
  'ach-streak-1': ['Você registrou seu primeiro dia de estudo.', 'Estude ou revise em um dia.'],
  'ach-streak-3': ['Você estudou em três dias diferentes.', 'Estude ou revise em três dias diferentes.'],
  'ach-module-1': ['Você concluiu um módulo de estudos.', 'Conclua um mundo de Python.'],
  'ach-triad': ['Você concluiu três atividades.', 'Conclua três aulas ou exercícios.'],
};

export function studyAchievements(progress: StudyProgress, legacy: UserLearningState): EvaluatedAchievement[] {
  const completedItems = Object.entries(progress.items).filter(([, item]) => item.firstCompletedAt);
  const completedWorlds = studyWorlds.filter((world) =>
    world.groups.every((group) => group.items.every((item) => progress.items[item.id]?.firstCompletedAt)),
  ).length;
  const completedReviews = [
    ...Object.values(progress.items),
    ...progress.notes,
  ].flatMap((entry) => (entry.reviews ?? []).flatMap((review) => review.completedAt ? [review.completedAt] : []));
  const studyDays = new Set([
    ...completedItems.map(([, item]) => item.firstCompletedAt!.slice(0, 10)),
    ...completedReviews.map((date) => date.slice(0, 10)),
    ...progress.notes.map((note) => note.createdAt.slice(0, 10)),
  ]);
  const existing = evaluateAchievements({
    ...legacy,
    xp: progress.xp,
    streakDays: Math.max(legacy.streakDays, studyDays.size),
    completedModulesCount: legacy.completedModulesCount + completedWorlds,
    completedLessonIds: [...(legacy.completedLessonIds ?? []), ...completedItems.map(([id]) => id)],
  });
  return [
    ...existing.map((achievement) => {
      const copy = studyAchievementCopy[achievement.id];
      return copy ? { ...achievement, description: copy[0], criteriaText: copy[1] } : achievement;
    }),
    {
      id: 'ach-first-review',
      title: 'Memória em dia',
      description: 'Você concluiu a primeira revisão programada.',
      criteriaText: 'Conclua uma revisão.',
      category: 'mastery',
      icon: 'award',
      xpBonus: 20,
      unlocked: completedReviews.length > 0,
    },
  ];
}
