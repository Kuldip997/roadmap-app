'use client';

import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { useRoadmapStore } from '@/hooks/useRoadmapStore';
import { STAGE_COLORS } from '@/lib/constants';
import type { StageNodeData, Stage } from '@/types/roadmap';
import { ChevronDown, ChevronRight, Layers } from 'lucide-react';
import { ProgressRing } from '@/components/ui/ProgressRing';

interface StageNodeProps {
  data: StageNodeData;
}

function StageNodeBase({ data }: StageNodeProps) {
  const { toggleStage } = useRoadmapStore();
  const stage = data.stage as Stage;
  const isCollapsed = data.isCollapsed as boolean;
  const progress = data.progress as number;
  const colorIndex = (stage.order - 1) % STAGE_COLORS.length;
  const color = STAGE_COLORS[colorIndex];

  return (
    <div
      onClick={() => toggleStage(stage.id)}
      className={`
        group relative flex items-center gap-3 px-5 py-3 rounded-2xl
        border cursor-pointer transition-all duration-300
        hover:scale-[1.02]
        min-w-[280px]
        ${color.border}
      `}
      style={{
        background: `linear-gradient(135deg, ${color.accent}10, ${color.accent}05)`,
        borderColor: `${color.accent}40`,
      }}
    >
      <Handle type="target" position={Position.Top} className="!w-3 !h-3 !border-2 !rounded-full !bg-[var(--background)] !border-[var(--border-hover)]" />

      {/* Collapse Icon */}
      <button className="flex-shrink-0 cursor-pointer" style={{ color: color.accent }}>
        {isCollapsed ? <ChevronRight size={18} /> : <ChevronDown size={18} />}
      </button>

      {/* Stage Icon */}
      <Layers size={18} style={{ color: color.accent }} className="flex-shrink-0" />

      {/* Stage Info */}
      <div className="flex-1 min-w-0">
        <h2
          className="text-sm font-bold tracking-wide"
          style={{ color: color.accent }}
        >
          Stage {stage.order}: {stage.title}
        </h2>
        <p className="text-[11px] text-[var(--foreground-subtle)] mt-0.5">
          {stage.topics.length} topics · {stage.difficulty}
        </p>
      </div>

      {/* Progress */}
      <ProgressRing
        percentage={progress}
        size={32}
        strokeWidth={2.5}
        color={color.accent}
        showLabel={false}
      />

      <Handle type="source" position={Position.Bottom} className="!w-3 !h-3 !border-2 !rounded-full !bg-[var(--background)] !border-[var(--border-hover)]" />
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const StageNode = memo(StageNodeBase) as any;
