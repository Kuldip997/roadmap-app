'use client';

import { useRoadmapStore } from '@/hooks/useRoadmapStore';
import { findTopicById } from '@/lib/roadmapParser';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { NODE_COLORS, DIFFICULTY_CONFIG, STATUS_CONFIG } from '@/lib/constants';
import { formatHours } from '@/lib/utils';
import type { TopicStatus } from '@/types/roadmap';
import {
  X,
  ExternalLink,
  BookOpen,
  Target,
  Wrench,
  Rocket,
  Link2,
  Clock,
  CheckCircle2,
  Circle,
  ArrowRight,
  GraduationCap,
  Video,
  FileText,
  Globe,
} from 'lucide-react';

const resourceIcons = {
  documentation: <Globe size={12} />,
  tutorial: <GraduationCap size={12} />,
  video: <Video size={12} />,
  course: <BookOpen size={12} />,
};

export function DetailsPanel() {
  const {
    selectedNode,
    detailsOpen,
    closeDetails,
    roadmapData,
    updateProgress,
    getTopicStatus,
    selectNode,
  } = useRoadmapStore();

  if (!detailsOpen || !selectedNode || !roadmapData) return null;

  const result = findTopicById(roadmapData, selectedNode);
  if (!result) return null;

  const { topic, stage } = result;
  const colors = NODE_COLORS[topic.type];
  const status = getTopicStatus(topic.id);
  const difficultyConfig = DIFFICULTY_CONFIG[topic.difficulty];
  const statusConfig = STATUS_CONFIG[status];

  const cycleStatus = () => {
    const next: TopicStatus =
      status === 'not-started'
        ? 'in-progress'
        : status === 'in-progress'
        ? 'completed'
        : 'not-started';
    updateProgress(topic.id, next);
  };

  // Find prerequisite topic names
  const prereqTopics = topic.prerequisites
    .map((pid) => findTopicById(roadmapData, pid))
    .filter(Boolean);

  const relatedTopicData = topic.relatedTopics
    .map((rid) => findTopicById(roadmapData, rid))
    .filter(Boolean);

  return (
    <aside className="w-[var(--details-width)] h-full border-l border-[var(--border)] bg-[var(--background-secondary)] flex flex-col shrink-0 overflow-hidden">
      {/* Header */}
      <div
        className="p-4 border-b border-[var(--border)]"
        style={{ borderBottomColor: `${colors.border}40` }}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-[10px] uppercase tracking-wider mb-1" style={{ color: colors.text }}>
              {colors.label} · Stage {stage.order}
            </p>
            <h2 className="text-base font-bold text-[var(--foreground)] leading-tight">
              {topic.title}
            </h2>
          </div>
          <Button variant="ghost" size="sm" onClick={closeDetails} icon={<X size={16} />} />
        </div>

        {/* Badges row */}
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <Badge variant="difficulty" value={topic.difficulty} />
          <button
            onClick={cycleStatus}
            className={`
              inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border
              transition-all cursor-pointer hover:scale-105
              ${statusConfig.color} ${statusConfig.bg} ${statusConfig.border}
            `}
          >
            {status === 'completed' ? (
              <CheckCircle2 size={10} />
            ) : status === 'in-progress' ? (
              <Clock size={10} />
            ) : (
              <Circle size={10} />
            )}
            {statusConfig.label}
          </button>
          {topic.estimatedHours > 0 && (
            <span className="text-[11px] text-[var(--foreground-subtle)] font-mono flex items-center gap-1">
              <Clock size={10} />
              {formatHours(topic.estimatedHours)}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Description */}
        <section className="p-4 border-b border-[var(--border)]">
          <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">
            {topic.description}
          </p>
        </section>

        {/* Learning Objectives */}
        {topic.learningObjectives.length > 0 && (
          <section className="p-4 border-b border-[var(--border)]">
            <div className="flex items-center gap-2 mb-3">
              <Target size={14} className="text-indigo-400" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground-subtle)]">
                Learning Objectives
              </h3>
            </div>
            <ul className="space-y-2">
              {topic.learningObjectives.map((objective, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-[var(--foreground-muted)]"
                >
                  <ArrowRight
                    size={12}
                    className="mt-1 text-indigo-400 shrink-0"
                  />
                  {objective}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Skills */}
        {topic.skills.length > 0 && (
          <section className="p-4 border-b border-[var(--border)]">
            <div className="flex items-center gap-2 mb-3">
              <Wrench size={14} className="text-cyan-400" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground-subtle)]">
                Skills
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {topic.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-1 rounded-md text-[11px] font-mono bg-[var(--surface)] text-[var(--foreground-muted)] border border-[var(--border)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {topic.projects.length > 0 && (
          <section className="p-4 border-b border-[var(--border)]">
            <div className="flex items-center gap-2 mb-3">
              <Rocket size={14} className="text-green-400" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground-subtle)]">
                Hands-on Projects
              </h3>
            </div>
            <div className="space-y-2">
              {topic.projects.map((project, i) => (
                <div
                  key={i}
                  className="p-3 rounded-lg bg-[var(--surface)] border border-[var(--border)]"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-medium text-[var(--foreground)]">
                      {project.title}
                    </h4>
                    <Badge variant="difficulty" value={project.difficulty} />
                  </div>
                  <p className="text-xs text-[var(--foreground-muted)]">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Prerequisites */}
        {prereqTopics.length > 0 && (
          <section className="p-4 border-b border-[var(--border)]">
            <div className="flex items-center gap-2 mb-3">
              <Link2 size={14} className="text-amber-400" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground-subtle)]">
                Prerequisites
              </h3>
            </div>
            <div className="space-y-1">
              {prereqTopics.map((result) => {
                if (!result) return null;
                const prereqStatus = getTopicStatus(result.topic.id);
                return (
                  <button
                    key={result.topic.id}
                    onClick={() => selectNode(result.topic.id)}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-[var(--surface-hover)] transition-all cursor-pointer text-left"
                  >
                    {prereqStatus === 'completed' ? (
                      <CheckCircle2 size={12} className="text-green-400 shrink-0" />
                    ) : (
                      <Circle size={12} className="text-[var(--foreground-subtle)] opacity-40 shrink-0" />
                    )}
                    <span className="text-sm text-[var(--foreground-muted)] truncate">
                      {result.topic.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Resources */}
        {topic.resources.length > 0 && (
          <section className="p-4 border-b border-[var(--border)]">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen size={14} className="text-purple-400" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground-subtle)]">
                Resources
              </h3>
            </div>
            <div className="space-y-1.5">
              {topic.resources.map((resource, i) => (
                <a
                  key={i}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-[var(--surface-hover)] transition-all group"
                >
                  <span className="text-[var(--foreground-subtle)] group-hover:text-indigo-400 transition-colors">
                    {resourceIcons[resource.type]}
                  </span>
                  <span className="text-sm text-[var(--foreground-muted)] group-hover:text-[var(--foreground)] flex-1 truncate transition-colors">
                    {resource.title}
                  </span>
                  <ExternalLink
                    size={10}
                    className="text-[var(--foreground-subtle)] opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Related Topics */}
        {relatedTopicData.length > 0 && (
          <section className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Link2 size={14} className="text-purple-400" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground-subtle)]">
                Related Topics
              </h3>
            </div>
            <div className="space-y-1">
              {relatedTopicData.map((result) => {
                if (!result) return null;
                const relColor = NODE_COLORS[result.topic.type];
                return (
                  <button
                    key={result.topic.id}
                    onClick={() => selectNode(result.topic.id)}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-[var(--surface-hover)] transition-all cursor-pointer text-left"
                  >
                    <div
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: relColor.border }}
                    />
                    <span className="text-sm text-[var(--foreground-muted)] truncate">
                      {result.topic.title}
                    </span>
                    <span className="text-[10px] text-[var(--foreground-subtle)] ml-auto">
                      {result.stage.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </aside>
  );
}
