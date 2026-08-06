'use client';

import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { useRoadmapStore } from '@/hooks/useRoadmapStore';
import { NODE_COLORS } from '@/lib/constants';
import type { RoadmapNodeData, TopicType, TopicStatus } from '@/types/roadmap';
import {
  Star,
  BookOpen,
  Wrench,
  Rocket,
  Award,
  FileText,
  HelpCircle,
  CheckCircle2,
  Clock,
  Circle,
} from 'lucide-react';

const iconMap: Record<TopicType, React.ReactNode> = {
  core: <Star size={14} />,
  learning: <BookOpen size={14} />,
  tool: <Wrench size={14} />,
  project: <Rocket size={14} />,
  certification: <Award size={14} />,
  note: <FileText size={14} />,
  optional: <HelpCircle size={14} />,
};

const statusIcons: Record<TopicStatus, React.ReactNode> = {
  'not-started': <Circle size={14} className="opacity-40" />,
  'in-progress': <Clock size={14} className="text-blue-400" />,
  completed: <CheckCircle2 size={14} className="text-green-400" />,
};

interface TopicNodeProps {
  id: string;
  data: RoadmapNodeData;
}

function BaseTopicNode({ data, id }: TopicNodeProps) {
  const { selectNode, updateProgress } = useRoadmapStore();
  const topic = data.topic;
  const status = data.status as TopicStatus;
  const isHighlighted = data.isHighlighted as boolean;
  const colors = NODE_COLORS[topic.type as TopicType];

  const handleClick = () => {
    selectNode(id);
  };

  const handleStatusClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next: TopicStatus =
      status === 'not-started'
        ? 'in-progress'
        : status === 'in-progress'
        ? 'completed'
        : 'not-started';
    updateProgress(topic.id, next);
  };

  return (
    <div
      onClick={handleClick}
      className={`
        group relative px-4 py-3 rounded-xl border cursor-pointer
        transition-all duration-300 ease-out
        hover:scale-105 hover:z-10
        min-w-[220px] max-w-[260px]
        ${isHighlighted ? 'node-highlighted' : ''}
        ${status === 'completed' ? 'opacity-70' : ''}
      `}
      style={{
        background: colors.bg,
        borderColor: colors.border,
        boxShadow: `0 0 12px ${colors.glow}`,
      }}
    >
      <Handle type="target" position={Position.Top} className="!w-2 !h-2 !border-2 !bg-[var(--background)] !border-[var(--border-hover)]" />

      <div className="flex items-start gap-2.5">
        {/* Status toggle */}
        <button
          onClick={handleStatusClick}
          className="mt-0.5 flex-shrink-0 transition-transform hover:scale-125 cursor-pointer"
          title="Toggle status"
        >
          {statusIcons[status]}
        </button>

        <div className="flex-1 min-w-0">
          {/* Title row */}
          <div className="flex items-center gap-1.5">
            <span style={{ color: colors.text }}>{iconMap[topic.type as TopicType]}</span>
            <h3
              className="text-sm font-semibold truncate"
              style={{ color: colors.text }}
            >
              {topic.title}
            </h3>
          </div>

          {/* Subtitle */}
          <p className="text-[11px] text-[var(--foreground-subtle)] mt-0.5 truncate">
            {topic.description.slice(0, 60)}
            {topic.description.length > 60 ? '…' : ''}
          </p>
        </div>
      </div>

      {/* Difficulty badge */}
      <div className="mt-2 flex items-center gap-2">
        <span
          className="text-[10px] font-mono px-1.5 py-0.5 rounded-md border"
          style={{
            color: colors.text,
            borderColor: `${colors.border}66`,
            background: `${colors.bg}`,
          }}
        >
          {topic.difficulty}
        </span>
        {topic.estimatedHours > 0 && (
          <span className="text-[10px] text-[var(--foreground-subtle)] font-mono">
            ~{topic.estimatedHours}h
          </span>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} className="!w-2 !h-2 !border-2 !bg-[var(--background)] !border-[var(--border-hover)]" />
    </div>
  );
}

// Memoized node exports for each topic type — React Flow requires unique types
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CoreTopicNode = memo(BaseTopicNode) as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const LearningTopicNode = memo(BaseTopicNode) as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const ToolNode = memo(BaseTopicNode) as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const ProjectNode = memo(BaseTopicNode) as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CertificationNode = memo(BaseTopicNode) as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const NoteNode = memo(BaseTopicNode) as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const OptionalNode = memo(BaseTopicNode) as any;
