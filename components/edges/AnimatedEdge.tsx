'use client';

import { memo } from 'react';
import type { EdgeProps } from '@xyflow/react';
import { getBezierPath } from '@xyflow/react';

function AnimatedEdgeBase({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  style,
}: EdgeProps) {
  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
  });

  const edgeType = (data?.edgeType as string) || 'prerequisite';

  // Different styles based on edge type
  const edgeStyles: Record<string, { stroke: string; strokeWidth: number; dashArray?: string; opacity: number }> = {
    prerequisite: { stroke: '#6366f1', strokeWidth: 2, opacity: 0.6 },
    child: { stroke: '#06b6d4', strokeWidth: 1.5, opacity: 0.5 },
    stage: { stroke: '#3b82f6', strokeWidth: 2.5, opacity: 0.4 },
    'stage-to-topic': { stroke: '#4b5563', strokeWidth: 1.5, opacity: 0.3 },
    related: { stroke: '#a855f7', strokeWidth: 1.5, dashArray: '8 4', opacity: 0.4 },
  };

  const edgeStyle = edgeStyles[edgeType] || edgeStyles.prerequisite;

  return (
    <>
      {/* Glow layer */}
      <path
        d={edgePath}
        fill="none"
        stroke={edgeStyle.stroke}
        strokeWidth={edgeStyle.strokeWidth + 4}
        strokeOpacity={edgeStyle.opacity * 0.3}
        style={{ filter: 'blur(4px)' }}
      />
      {/* Main path */}
      <path
        id={id}
        d={edgePath}
        fill="none"
        stroke={(style?.stroke as string) || edgeStyle.stroke}
        strokeWidth={(style?.strokeWidth as number) || edgeStyle.strokeWidth}
        strokeOpacity={(style?.opacity as number) || edgeStyle.opacity}
        strokeDasharray={edgeStyle.dashArray || (style?.strokeDasharray as string) || undefined}
        className={edgeType !== 'related' ? 'animated-edge-path' : ''}
        strokeLinecap="round"
      />
    </>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const AnimatedEdge = memo(AnimatedEdgeBase) as any;
