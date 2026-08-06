'use client';

import { Button } from '@/components/ui/Button';
import { useReactFlow } from '@xyflow/react';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Expand,
  Shrink,
} from 'lucide-react';
import { useRoadmapStore } from '@/hooks/useRoadmapStore';

export function RoadmapControls() {
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const { expandAll, collapseAll, expandedStages, roadmapData } = useRoadmapStore();

  const allExpanded =
    roadmapData &&
    expandedStages.length === roadmapData.stages.length;

  return (
    <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-1.5">
      <div className="glass rounded-xl p-1.5 flex flex-col gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => zoomIn({ duration: 300 })}
          icon={<ZoomIn size={16} />}
          aria-label="Zoom in"
          title="Zoom in"
        />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => zoomOut({ duration: 300 })}
          icon={<ZoomOut size={16} />}
          aria-label="Zoom out"
          title="Zoom out"
        />
        <div className="h-px bg-[var(--border)] mx-1" />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => fitView({ padding: 0.15, duration: 500 })}
          icon={<Maximize2 size={16} />}
          aria-label="Fit view"
          title="Fit view (F)"
        />
        <div className="h-px bg-[var(--border)] mx-1" />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => (allExpanded ? collapseAll() : expandAll())}
          icon={
            allExpanded ? <Shrink size={16} /> : <Expand size={16} />
          }
          aria-label={allExpanded ? 'Collapse all' : 'Expand all'}
          title={allExpanded ? 'Collapse all (C)' : 'Expand all (E)'}
        />
      </div>
    </div>
  );
}
