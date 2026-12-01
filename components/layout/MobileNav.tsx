import { BookOpen, Compass, Home } from 'lucide-react';

const tabs = [
  { id: 'home', label: 'Início', Icon: Home },
  { id: 'journey', label: 'Jornada', Icon: Compass },
  { id: 'learning', label: 'Meu aprendizado', Icon: BookOpen },
] as const;

export type StudyTab = (typeof tabs)[number]['id'];

interface MobileNavProps {
  currentTab: StudyTab;
  onTabChange: (tab: StudyTab) => void;
}

export function MobileNav({ currentTab, onTabChange }: MobileNavProps) {
  return (
    <nav aria-label="Navegação principal" className="grid grid-cols-3 gap-1 rounded-2xl border border-[#2C3247] bg-[#1B1F2E] p-1">
      {tabs.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          aria-current={currentTab === id ? 'page' : undefined}
          onClick={() => onTabChange(id)}
          className="flex min-h-12 min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-center text-xs font-semibold text-[#B0B6CB] transition-colors hover:bg-[#232840] aria-[current=page]:bg-[#C8F03D]/10 aria-[current=page]:text-[#C8F03D] sm:flex-row sm:gap-2 sm:text-sm"
        >
          <Icon className="size-4 shrink-0" aria-hidden="true" />
          {label}
        </button>
      ))}
    </nav>
  );
}
