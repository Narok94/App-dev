import { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import { Header } from '@/components/layout/Header';
import { MobileNav, type StudyTab } from '@/components/layout/MobileNav';
import { AchievementToast } from '@/components/ui/AchievementToast';
import { LevelUpModal } from '@/components/ui/LevelUpModal';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { TatuMascot } from '@/features/mascot/components/TatuMascot';
import { Journey } from '@/features/learning/study/Journey';
import { MyLearning } from '@/features/learning/study/MyLearning';
import { studyItems, type StudyItem } from '@/features/learning/study/catalog';
import { useStudyProgress, type StudyTracker } from '@/features/learning/study/useStudyProgress';

export default function AppPage() {
  const [navigation, setNavigation] = useState<{ tab: StudyTab; item?: StudyItem; reviews?: boolean }>({ tab: 'home' });
  const tracker = useStudyProgress();
  const reduceMotion = useReducedMotion();

  function navigate(tab: StudyTab, item?: StudyItem, reviews?: boolean) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setNavigation({ tab, item, reviews });
  }

  function openItem(item: StudyItem) {
    navigate('journey', item);
  }

  useEffect(() => {
    if (!navigation.reviews) return;
    const reviews = document.getElementById('study-reviews');
    reviews?.focus({ preventScroll: true });
    reviews?.scrollIntoView({ block: 'start' });
  }, [navigation]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 pt-[var(--page-padding-top)] pr-[max(1rem,calc(var(--sar)+1rem))] pb-[var(--page-padding-bottom)] pl-[max(1rem,calc(var(--sal)+1rem))] sm:gap-5">
        <Header xp={tracker.progress.xp} level={tracker.overview.level} xpDelta={tracker.xpDelta} />
        <div className="sticky top-[var(--sat)] z-10 rounded-2xl">
          <MobileNav currentTab={navigation.tab} onTabChange={(tab) => navigate(tab)} />
        </div>
        {tracker.storageError && (
          <p role="alert" className="rounded-xl border border-[#FF6B4A]/40 bg-[#FF6B4A]/10 p-3 text-sm">
            O navegador não conseguiu salvar esta alteração. Confira o armazenamento disponível e tente novamente.
          </p>
        )}
        <motion.main
          key={navigation.tab + (navigation.item?.id ?? '')}
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
        >
          {navigation.tab === 'home' && (
            <StudyHome tracker={tracker} onOpenItem={openItem} onOpenReviews={() => navigate('learning', undefined, true)} />
          )}
          {navigation.tab === 'journey' && (
            <Journey tracker={tracker} target={navigation.item} initialItem={navigation.item ?? tracker.overview.next} />
          )}
          {navigation.tab === 'learning' && <MyLearning tracker={tracker} onOpenItem={openItem} />}
        </motion.main>
      </div>
      <LevelUpModal level={tracker.levelUp} isOpen={Boolean(tracker.levelUp)} onClose={tracker.closeLevelUp} />
      <AchievementToast achievement={tracker.achievement} onClose={tracker.closeAchievement} />
    </MotionConfig>
  );
}

interface StudyHomeProps {
  tracker: StudyTracker;
  onOpenItem: (item: StudyItem) => void;
  onOpenReviews: () => void;
}

function StudyHome({ tracker, onOpenItem, onOpenReviews }: StudyHomeProps) {
  const { next, completed, reviews } = tracker.overview;
  const dueCount = reviews.filter((review) => review.due <= tracker.today).length;
  const started = next ? tracker.progress.items[next.id]?.status === 'active' : false;

  return (
    <section aria-labelledby="home-title" className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 id="home-title" className="break-words text-3xl font-extrabold">Olá, {tracker.profile.userName}!</h1>
          <p className="text-sm text-[#B0B6CB]">Seu estudo de Python, automação e IA.</p>
        </div>
        <TatuMascot size="md" mood={tracker.profile.avatarMood ?? 'waving'} className="shrink-0" />
      </div>
      <div className="hero">
        <p className="mb-1 text-sm font-semibold text-[#F2F1EA]">
          {next ? next.kind === 'exercise' ? 'Próximo exercício' : 'Próxima aula' : 'Jornada concluída'}
        </p>
        <h2>{next?.title ?? 'Você concluiu a grade de Python!'}</h2>
        {next && (
          <button
            type="button"
            className="btn-primary mt-5"
            onClick={async () => { if (await tracker.setItemStatus(next, 'active', true)) onOpenItem(next); }}
          >
            {started || completed > 0 ? 'Continuar de onde parei' : 'Começar a estudar'} <ArrowRight size={18} aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="study-panel space-y-2">
          <h2 className="study-heading">Progresso geral em Python</h2>
          <p className="text-sm text-[#B0B6CB]">{completed} de {studyItems.length} atividades concluídas</p>
          <ProgressBar value={completed} max={studyItems.length} label="Progresso em Python" colorVariant="lime" />
        </div>
        <div className="study-panel space-y-2">
          <h2 className="study-heading">Revisões pendentes</h2>
          <p className="text-sm text-[#B0B6CB]">
            {dueCount ? `${dueCount} ${dueCount === 1 ? 'revisão disponível' : 'revisões disponíveis'}` : 'Nenhuma revisão pendente hoje.'}
          </p>
          <button type="button" className="study-action" onClick={onOpenReviews}>
            <CalendarDays size={16} aria-hidden="true" /> Ver revisões
          </button>
        </div>
      </div>
    </section>
  );
}
