import { useState, type FormEvent } from 'react';
import { Award, Check, Copy, ExternalLink } from 'lucide-react';
import { itemsById, studyItems, studyWorlds, type StudyItem } from './catalog';
import { assessmentLabels, formatStudyDate, topics, type Note, type StudyTopic } from './progress';
import type { StudyTracker } from './useStudyProgress';

interface MyLearningProps {
  tracker: StudyTracker;
  onOpenItem: (item: StudyItem) => void;
}

export function MyLearning({ tracker, onOpenItem }: MyLearningProps) {
  const { progress, overview, today } = tracker;
  const notesById = new Map(progress.notes.map((note) => [note.id, note]));
  return (
    <section aria-labelledby="learning-title" className="space-y-5">
      <h1 id="learning-title" className="text-3xl font-extrabold">Meu aprendizado</h1>
      <div id="study-reviews" tabIndex={-1} className="study-panel scroll-mt-24 space-y-3">
        <h2 className="study-heading">Revisões programadas</h2>
        <p className="text-sm text-[#B0B6CB]">Após 1, 3 e 7 dias, com ajustes para dias de segunda a sexta.</p>
        {overview.reviews.some((review) => review.due <= today) ? (
          <ul className="divide-y divide-[#2C3247]">
            {overview.reviews.filter((review) => review.due <= today).map((review) => {
              const item = review.source === 'item' ? itemsById.get(review.id) : undefined;
              const note = review.source === 'note' ? notesById.get(review.id) : undefined;
              return (
                <li key={`${review.source}-${review.id}-${review.interval}`} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <div className="min-w-0 flex-1 basis-44">
                    {item ? (
                      <button type="button" onClick={() => onOpenItem(item)} className="cursor-pointer text-left text-sm font-semibold text-[#F2F1EA] hover:underline">
                        {item.title}
                      </button>
                    ) : (
                      <details>
                        <summary className="cursor-pointer text-sm font-semibold">{note?.kind} · {note?.topic}</summary>
                        <p className="mt-2 whitespace-pre-wrap break-words text-sm">{note?.text}</p>
                      </details>
                    )}
                    <p className="text-xs text-[#B0B6CB]">Dia {review.interval} · Prevista para {formatStudyDate(review.due)}</p>
                  </div>
                  <button type="button" className="study-action" onClick={() => tracker.completeReview(review)}>
                    <Check size={16} aria-hidden="true" /> Marcar como revisado
                  </button>
                </li>
              );
            })}
          </ul>
        ) : <p className="text-sm">Nenhuma revisão pendente hoje.</p>}
        {overview.reviews.some((review) => review.due > today) && (
          <details className="border-t border-[#2C3247] pt-3 text-sm">
            <summary className="cursor-pointer font-semibold">Próximas revisões</summary>
            <ul className="mt-2 space-y-2 text-[#B0B6CB]">
              {overview.reviews.filter((review) => review.due > today).map((review) => {
                const note = notesById.get(review.id);
                const title = review.source === 'item' ? itemsById.get(review.id)?.title : `${note?.kind} · ${note?.topic}`;
                return <li key={`${review.source}-${review.id}-${review.interval}`}>{formatStudyDate(review.due)} · {title} · Dia {review.interval}</li>;
              })}
            </ul>
          </details>
        )}
      </div>
      <StudyNotes notes={progress.notes} onSave={tracker.saveNote} />
      <StudyHistory tracker={tracker} />
      <ShareProgress tracker={tracker} />
    </section>
  );
}

function StudyNotes({ notes, onSave }: { notes: Note[]; onSave: StudyTracker['saveNote'] }) {
  const [editing, setEditing] = useState<Note>();
  const [text, setText] = useState('');
  const [topic, setTopic] = useState<StudyTopic>('Python');
  const [kind, setKind] = useState<Note['kind']>('Anotação');
  const [saving, setSaving] = useState(false);

  function selectNote(note?: Note) {
    setEditing(note);
    setText(note?.text ?? '');
    if (note) {
      setTopic(note.topic);
      setKind(note.kind);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!text.trim() || saving) return;
    setSaving(true);
    if (await onSave({ topic, kind, text: text.trim() }, editing?.id)) selectNote();
    setSaving(false);
  }

  return (
    <div className="study-panel space-y-4">
      <h2 className="study-heading">Anotações e dúvidas</h2>
      <form onSubmit={submit}>
        <fieldset disabled={saving} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <label className="study-label">
              Tema
              <select className="study-input" value={topic} onChange={(event) => setTopic(event.target.value as StudyTopic)}>
                {topics.map((value) => <option key={value}>{value}</option>)}
              </select>
            </label>
            <label className="study-label">
              Tipo
              <select className="study-input" value={kind} onChange={(event) => setKind(event.target.value as Note['kind'])}>
                <option>Anotação</option>
                <option>Dúvida</option>
              </select>
            </label>
          </div>
          <label className="study-label">
            {editing ? 'Editar registro' : 'Novo registro'}
            <textarea id="study-note-text" className="study-input min-h-24 resize-y" value={text} onChange={(event) => setText(event.target.value)} maxLength={4000} required />
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="submit" className="study-action" disabled={!text.trim()}>{editing ? 'Salvar alterações' : 'Salvar registro'}</button>
            {editing && <button type="button" className="study-action" onClick={() => selectNote()}>Cancelar edição</button>}
          </div>
        </fieldset>
      </form>
      {notes.length > 0 && (
        <ul className="divide-y divide-[#2C3247] border-t border-[#2C3247]">
          {notes.map((note) => (
            <li key={note.id} className="py-3">
              <div className="flex flex-wrap items-baseline justify-between gap-1 text-xs text-[#B0B6CB]">
                <span>{note.kind} · {note.topic} · {formatStudyDate(note.createdAt)}</span>
                <button
                  type="button"
                  disabled={saving}
                  className="min-h-8 cursor-pointer px-2 font-semibold text-[#C8F03D] hover:underline disabled:opacity-50"
                  onClick={() => {
                    selectNote(note);
                    document.getElementById('study-note-text')?.focus();
                  }}
                >
                  Editar
                </button>
              </div>
              <p className="mt-1 whitespace-pre-wrap break-words text-sm">{note.text}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function studyHistory(tracker: StudyTracker) {
  const history: { id: string; date: string; text: string }[] = [];
  for (const [id, progress] of Object.entries(tracker.progress.items)) {
    const item = itemsById.get(id);
    if (!item) continue;
    if (progress.firstCompletedAt) history.push({ id, date: progress.firstCompletedAt, text: item.title });
    for (const review of progress.reviews ?? []) {
      if (review.completedAt) history.push({ id: id + '-' + review.interval, date: review.completedAt, text: `Revisão · ${item.title}` });
    }
  }
  for (const note of tracker.progress.notes) {
    history.push({ id: note.id, date: note.createdAt, text: `${note.kind} · ${note.topic}` });
    for (const review of note.reviews) {
      if (review.completedAt) history.push({ id: note.id + '-' + review.interval, date: review.completedAt, text: `Revisão · ${note.kind} de ${note.topic}` });
    }
  }
  return history.sort((a, b) => b.date.localeCompare(a.date));
}

function HistoryList({ entries }: { entries: ReturnType<typeof studyHistory> }) {
  return (
    <ul className="mt-2 space-y-2 text-sm">
      {entries.map(({ id, date, text }) => (
        <li key={id} className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
          <time dateTime={date.slice(0, 10)} className="shrink-0 text-xs leading-5 text-[#B0B6CB]">{formatStudyDate(date)}</time>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

function StudyHistory({ tracker }: { tracker: StudyTracker }) {
  const history = studyHistory(tracker);
  return (
    <div className="study-panel space-y-4">
      <div>
        <h2 className="study-heading">Histórico</h2>
        {history.length ? <HistoryList entries={history.slice(0, 6)} /> : <p className="text-sm text-[#B0B6CB]">Seus estudos e revisões aparecem aqui.</p>}
        {history.length > 6 && (
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer font-semibold">Ver registros anteriores</summary>
            <HistoryList entries={history.slice(6)} />
          </details>
        )}
        {tracker.legacyLessons.length > 0 && (
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer font-semibold">Estudos anteriores ao curso de Python</summary>
            <ul className="mt-2 space-y-1 text-[#B0B6CB]">
              {tracker.legacyLessons.map((title, index) => <li key={index}>{title}</li>)}
            </ul>
          </details>
        )}
      </div>
      <div className="border-t border-[#2C3247] pt-4">
        <h2 className="study-heading">Conquistas</h2>
        {tracker.overview.achievements.length ? (
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {tracker.overview.achievements.map((achievement) => (
              <li key={achievement.id} className="flex gap-2 rounded-xl bg-[#232840] p-3">
                <Award size={18} className="shrink-0 text-[#C8F03D]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold">{achievement.title}</p>
                  <p className="text-xs text-[#B0B6CB]">{achievement.description}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-[#B0B6CB]">Suas conquistas aparecem conforme você estuda.</p>}
      </div>
    </div>
  );
}

function ShareProgress({ tracker }: { tracker: StudyTracker }) {
  const [copied, setCopied] = useState(false);
  const [manualCopy, setManualCopy] = useState('');
  const { overview, progress, today } = tracker;

  async function copySummary() {
    const dueCount = overview.reviews.filter((review) => review.due <= today).length;
    const focus = studyItems.filter((item) => {
      const assessment = progress.items[item.id]?.assessment;
      return assessment === 'practice' || assessment === 'review';
    });
    const summary = [
      'Meu progresso no App-dev — Python, automação e IA',
      `Nível ${overview.level.level} · ${progress.xp} XP · ${overview.completed}/${studyItems.length} atividades concluídas`,
      ...studyWorlds.map((world) => {
        const items = world.groups.flatMap((group) => group.items);
        return `Mundo ${world.number} — ${world.title}: ${items.filter((item) => progress.items[item.id]?.status === 'done').length}/${items.length}`;
      }),
      overview.next ? `Próxima atividade: ${overview.next.title}` : 'Grade de Python concluída.',
      `Revisões pendentes: ${dueCount} · Futuras: ${overview.reviews.length - dueCount}`,
      `Registros por tema: ${topics.map((topic) => `${topic} (${progress.notes.filter((note) => note.topic === topic).length})`).join(', ')}`,
      ...(focus.length ? ['Tópicos para praticar ou revisar:', ...focus.map((item) => `- ${item.title} · ${assessmentLabels[progress.items[item.id].assessment!]}`)] : []),
      ...(overview.achievements.length ? [`Conquistas: ${overview.achievements.map((achievement) => achievement.title).join(', ')}`] : []),
      'Com base no meu progresso, sugira uma próxima atividade e perguntas curtas de revisão.',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setManualCopy('');
    } catch {
      setCopied(false);
      setManualCopy(summary);
    }
  }

  return (
    <div className="study-panel space-y-3">
      <h2 className="study-heading">Compartilhar progresso</h2>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="study-action" onClick={copySummary}>
          <Copy size={16} aria-hidden="true" /> Copiar resumo
        </button>
        <a className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#C8F03D] hover:underline" href="https://chatgpt.com/" target="_blank" rel="noreferrer">
          Abrir ChatGPT <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
      <p role="status" className="text-sm text-[#B0B6CB]">
        {copied ? 'Resumo copiado. Cole no ChatGPT para compartilhar.' : manualCopy ? 'Selecione e copie o resumo abaixo.' : ''}
      </p>
      {manualCopy && <textarea className="study-input min-h-36" aria-label="Resumo do progresso" readOnly value={manualCopy} onFocus={(event) => event.target.select()} />}
    </div>
  );
}
