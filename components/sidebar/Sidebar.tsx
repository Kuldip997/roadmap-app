'use client';

import { useRoadmapStore } from '@/hooks/useRoadmapStore';
import { useSearch } from '@/hooks/useSearch';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { STAGE_COLORS, NODE_COLORS } from '@/lib/constants';
import {
  Search,
  X,
  ChevronRight,
  ChevronDown,
  Layers,
  Clock,
  CheckCircle2,
  Circle,
  History,
} from 'lucide-react';

export function Sidebar() {
  const {
    sidebarOpen,
    searchQuery,
    setSearch,
    searchResults,
    roadmapData,
    expandedStages,
    toggleStage,
    expandAll,
    collapseAll,
    selectNode,
    selectedNode,
    recentNodes,
    progress,
    getProgressPercentage,
    getStageProgress,
    getTopicStatus,
  } = useRoadmapStore();

  useSearch();

  const overallProgress = getProgressPercentage();

  if (!sidebarOpen) return null;

  return (
    <aside className="w-[var(--sidebar-width)] h-full border-r border-[var(--border)] bg-[var(--background-secondary)] flex flex-col shrink-0 overflow-hidden">
      {/* Search */}
      <div className="p-3 border-b border-[var(--border)]">
        <div className="relative">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--foreground-subtle)]"
          />
          <input
            id="roadmap-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search topics... ( / )"
            className="w-full h-8 pl-9 pr-8 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-subtle)] focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--foreground-subtle)] hover:text-[var(--foreground)] cursor-pointer"
            >
              <X size={14} />
            </button>
          )}
        </div>
        {searchQuery.length >= 2 && (
          <p className="mt-1.5 text-xs text-[var(--foreground-subtle)]">
            {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
          </p>
        )}
      </div>

      {/* Overall Progress */}
      <div className="p-3 border-b border-[var(--border)]">
        <div className="flex items-center gap-3">
          <ProgressRing
            percentage={overallProgress}
            size={48}
            strokeWidth={3}
            color="#6366f1"
          />
          <div>
            <p className="text-sm font-semibold text-[var(--foreground)]">
              Overall Progress
            </p>
            <p className="text-xs text-[var(--foreground-muted)]">
              {roadmapData
                ? `${
                    roadmapData.stages
                      .flatMap((s) => s.topics)
                      .filter((t) => progress[t.id] === 'completed').length
                  } / ${roadmapData.stages.flatMap((s) => s.topics).length} topics`
                : 'Loading...'}
            </p>
          </div>
        </div>
      </div>

      {/* Stage List */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-2">
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground-subtle)]">
              Stages
            </span>
            <div className="flex gap-1">
              <button
                onClick={expandAll}
                className="text-[10px] text-[var(--foreground-subtle)] hover:text-[var(--foreground)] px-1.5 py-0.5 rounded hover:bg-[var(--surface-hover)] cursor-pointer transition-all"
              >
                Expand
              </button>
              <button
                onClick={collapseAll}
                className="text-[10px] text-[var(--foreground-subtle)] hover:text-[var(--foreground)] px-1.5 py-0.5 rounded hover:bg-[var(--surface-hover)] cursor-pointer transition-all"
              >
                Collapse
              </button>
            </div>
          </div>

          {roadmapData?.stages.map((stage, index) => {
            const isExpanded = expandedStages.includes(stage.id);
            const stageProgress = getStageProgress(stage.id);
            const color = STAGE_COLORS[index % STAGE_COLORS.length];

            return (
              <div key={stage.id} className="mb-1">
                {/* Stage header */}
                <button
                  onClick={() => toggleStage(stage.id)}
                  className={`
                    w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-left
                    hover:bg-[var(--surface-hover)] transition-all duration-200 cursor-pointer
                  `}
                >
                  <span style={{ color: color.accent }}>
                    {isExpanded ? (
                      <ChevronDown size={14} />
                    ) : (
                      <ChevronRight size={14} />
                    )}
                  </span>
                  <Layers size={14} style={{ color: color.accent }} />
                  <span className="flex-1 text-xs font-medium text-[var(--foreground)] truncate">
                    {stage.title}
                  </span>
                  <span
                    className="text-[10px] font-mono"
                    style={{ color: color.accent }}
                  >
                    {stageProgress}%
                  </span>
                </button>

                {/* Topics within stage */}
                {isExpanded && (
                  <div className="ml-6 mt-0.5 space-y-0.5">
                    {stage.topics.map((topic) => {
                      const topicStatus = getTopicStatus(topic.id);
                      const isSelected = selectedNode === topic.id;
                      const isSearchResult = searchResults.includes(topic.id);
                      const topicColor = NODE_COLORS[topic.type];

                      return (
                        <button
                          key={topic.id}
                          onClick={() => selectNode(topic.id)}
                          className={`
                            w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-left
                            transition-all duration-200 cursor-pointer
                            ${
                              isSelected
                                ? 'bg-indigo-600/15 border border-indigo-500/30'
                                : 'hover:bg-[var(--surface-hover)] border border-transparent'
                            }
                            ${isSearchResult ? 'ring-1 ring-indigo-500/40' : ''}
                          `}
                        >
                          {topicStatus === 'completed' ? (
                            <CheckCircle2
                              size={12}
                              className="text-green-400 shrink-0"
                            />
                          ) : topicStatus === 'in-progress' ? (
                            <Clock
                              size={12}
                              className="text-blue-400 shrink-0"
                            />
                          ) : (
                            <Circle
                              size={12}
                              className="text-[var(--foreground-subtle)] opacity-40 shrink-0"
                            />
                          )}
                          <span
                            className="text-[11px] truncate flex-1"
                            style={{
                              color: isSelected
                                ? topicColor.text
                                : 'var(--foreground-muted)',
                            }}
                          >
                            {topic.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Nodes */}
      {recentNodes.length > 0 && roadmapData && (
        <div className="border-t border-[var(--border)] p-3">
          <div className="flex items-center gap-1.5 mb-2">
            <History size={12} className="text-[var(--foreground-subtle)]" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--foreground-subtle)]">
              Recent
            </span>
          </div>
          <div className="space-y-0.5">
            {recentNodes.slice(0, 5).map((nodeId) => {
              const topic = roadmapData.stages
                .flatMap((s) => s.topics)
                .find((t) => t.id === nodeId);
              if (!topic) return null;

              return (
                <button
                  key={nodeId}
                  onClick={() => selectNode(nodeId)}
                  className="w-full flex items-center gap-2 px-2 py-1 rounded-md text-left hover:bg-[var(--surface-hover)] transition-all cursor-pointer"
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: NODE_COLORS[topic.type].border }}
                  />
                  <span className="text-[11px] text-[var(--foreground-muted)] truncate">
                    {topic.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </aside>
  );
}
