'use client';

import { cn } from '@/lib/utils';
import { DIFFICULTY_CONFIG, STATUS_CONFIG } from '@/lib/constants';
import type { Difficulty, TopicStatus } from '@/types/roadmap';

interface BadgeProps {
  variant: 'difficulty' | 'status' | 'custom';
  value?: Difficulty | TopicStatus;
  label?: string;
  color?: string;
  bg?: string;
  border?: string;
  className?: string;
}

export function Badge({ variant, value, label, color, bg, border, className }: BadgeProps) {
  let config: { label: string; color: string; bg: string; border: string; icon?: string };

  if (variant === 'difficulty' && value) {
    config = DIFFICULTY_CONFIG[value as Difficulty];
  } else if (variant === 'status' && value) {
    config = STATUS_CONFIG[value as TopicStatus];
  } else {
    config = {
      label: label || '',
      color: color || 'text-slate-400',
      bg: bg || 'bg-slate-400/10',
      border: border || 'border-slate-400/30',
    };
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border transition-all',
        config.color,
        config.bg,
        config.border,
        className
      )}
    >
      {'icon' in config && config.icon && <span className="text-[10px]">{config.icon}</span>}
      {config.label}
    </span>
  );
}
