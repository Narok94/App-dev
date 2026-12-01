import { motion } from 'motion/react';
import { AppDevIcon } from '@/components/ui/AppDevIcon';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { XpFloatingBadge, type XpDeltaItem } from '@/components/ui/XpFloatingBadge';
import type { PlayerLevel } from '@/features/learning/progression';

interface HeaderProps {
  xp: number;
  level: PlayerLevel;
  xpDelta: XpDeltaItem | null;
}

export function Header({ xp, level, xpDelta }: HeaderProps) {
  return (
    <header className="topbar flex-wrap gap-3">
      <div className="brand">
        <div className="mascot" aria-hidden="true"><AppDevIcon size={28} /></div>
        <span className="brand-name">App-dev</span>
      </div>
      <div className="pill-row">
        <span className="pill level border border-[#8B7CF6]/35 bg-[#8B7CF6]/15 text-[#B2A7FF]" title={level.title}>
          <span aria-hidden="true">{level.badge}</span> Nível {level.level}
        </span>
        <div className="relative">
          <motion.div whileHover={{ scale: 1.04 }} className="pill xp border border-[#C8F03D]/35">
            <span aria-hidden="true">⚡</span>
            <AnimatedCounter value={xp} suffix=" XP" />
          </motion.div>
          <XpFloatingBadge delta={xpDelta} />
        </div>
      </div>
    </header>
  );
}
