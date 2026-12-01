import { useEffect, useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { studyWorlds, type StudyItem } from './catalog';
import { assessmentLabels, statusLabels, type Assessment, type ItemProgress, type StudyStatus } from './progress';
import type { StudyTracker } from './useStudyProgress';

const statusColor: Record<StudyStatus, string> = {
  pending: 'text-[#B0B6CB]',
  active: 'text-[#C0B6FF]',
  done: 'text-[#C8F03D]',
};

interface JourneyProps {
  tracker: StudyTracker;
  target?: StudyItem;
  initialItem?: StudyItem;
}

export function Journey({ tracker, target, initialItem }: JourneyProps) {
  const initialWorld = studyWorlds.find((world) =>
    world.groups.some((group) => group.items.some((item) => item.id === initialItem?.id)),
  ) ?? studyWorlds[0];
  const [number, setNumber] = useState(initialWorld.number);
  const world = studyWorlds[number - 1];
  const { items } = tracker.progress;

  useEffect(() => {
    if (!target) return;
    const summary = document.getElementById('study-' + target.id)?.querySelector('summary');
    summary?.focus({ preventScroll: true });
    summary?.scrollIntoView({ block: 'center' });
  }, [target]);

  return (
    <section aria-labelledby="journey-title" className="space-y-5">
      <div>
        <h1 id="journey-title" className="text-3xl font-extrabold">Jornada de Python</h1>
        <p className="text-sm text-[#B0B6CB]">Aulas e exercícios do Curso em Vídeo.</p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Mundos de Python" role="group">
        {studyWorlds.map(({ number: worldNumber, title }) => (
          <button
            key={worldNumber}
            type="button"
            aria-pressed={number === worldNumber}
            onClick={() => setNumber(worldNumber)}
            className="min-h-16 cursor-pointer rounded-2xl border border-[#2C3247] bg-[#1B1F2E] px-3 py-2 text-left hover:bg-[#232840] aria-pressed:border-[#C8F03D]/45 aria-pressed:text-[#C8F03D]"
          >
            <span className="block font-baloo text-lg font-bold">Mundo {worldNumber}</span>
            <span className="block text-xs text-[#B0B6CB]">{title}</span>
          </button>
        ))}
      </div>
      <a href={world.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-[#C8F03D] hover:underline">
        Curso oficial do Mundo {world.number} <ExternalLink size={14} aria-hidden="true" />
      </a>
      <div key={world.number} className="space-y-2">
        {world.groups.map((group, index) => {
          const containsInitialItem = group.items.some((item) => item.id === initialItem?.id);
          const open = world.number === initialWorld.number && initialItem ? containsInitialItem : index === 0;
          const completed = group.items.filter((item) => items[item.id]?.status === 'done').length;

          return (
            <details key={group.id} open={open} className="group/world rounded-2xl border border-[#2C3247] bg-[#1B1F2E]">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl p-4 [&::-webkit-details-marker]:hidden">
                <span className="font-semibold">{group.title}</span>
                <span className="flex shrink-0 items-center gap-2 text-sm text-[#B0B6CB]">
                  <span aria-label={`${completed} de ${group.items.length} concluídos`}>{completed}/{group.items.length}</span>
                  <ChevronDown size={16} className="group-open/world:rotate-180" aria-hidden="true" />
                </span>
              </summary>
              <div className="divide-y divide-[#2C3247] border-t border-[#2C3247] px-3 sm:px-4">
                {group.items.map((item) => (
                  <StudyRow
                    key={item.id}
                    item={item}
                    progress={items[item.id]}
                    open={item.id === target?.id}
                    onStatus={tracker.setItemStatus}
                    onAssessment={tracker.setAssessment}
                  />
                ))}
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}

interface StudyRowProps {
  item: StudyItem;
  progress?: ItemProgress;
  open: boolean;
  onStatus: StudyTracker['setItemStatus'];
  onAssessment: StudyTracker['setAssessment'];
}

function StudyRow({ item, progress, open, onStatus, onAssessment }: StudyRowProps) {
  const status = progress?.status ?? 'pending';
  const action = item.kind === 'exercise' ? 'Abrir exercício' : 'Abrir aula';
  return (
    <details id={'study-' + item.id} open={open} className="group/item">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-2 rounded-md py-3 [&::-webkit-details-marker]:hidden">
        <ChevronDown size={15} className="shrink-0 text-[#B0B6CB] group-open/item:rotate-180" aria-hidden="true" />
        <span className="min-w-0 flex-1 break-words text-sm">{item.title}</span>
        <span className={`shrink-0 text-right text-xs ${statusColor[status]}`}>{statusLabels[status]}</span>
      </summary>
      <div className="space-y-3 pb-4 pl-6">
        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          onClick={() => { void onStatus(item, 'active', true); }}
          className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#C8F03D] hover:underline"
        >
          {action} no Curso em Vídeo <ExternalLink size={14} aria-hidden="true" />
        </a>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="study-label">
            Status
            <select className="study-input" value={status} onChange={(event) => onStatus(item, event.target.value as StudyStatus)}>
              {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label className="study-label">
            Autoavaliação
            <select
              className="study-input"
              value={progress?.assessment ?? ''}
              onChange={(event) => onAssessment(item.id, (event.target.value || undefined) as Assessment | undefined)}
            >
              <option value="">Sem avaliação</option>
              {Object.entries(assessmentLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
        </div>
      </div>
    </details>
  );
}
