// ─── Color Palette ──────────────────────────────────────────────────────────

export const NODE_COLORS = {
  core: {
    bg: '#1a1708',
    border: '#d4a017',
    glow: 'rgba(212, 160, 23, 0.3)',
    text: '#fbbf24',
    label: 'Core Topic',
  },
  learning: {
    bg: '#0c1829',
    border: '#3b82f6',
    glow: 'rgba(59, 130, 246, 0.3)',
    text: '#60a5fa',
    label: 'Learning Topic',
  },
  tool: {
    bg: '#0c1f1f',
    border: '#06b6d4',
    glow: 'rgba(6, 182, 212, 0.3)',
    text: '#22d3ee',
    label: 'Tool',
  },
  project: {
    bg: '#0a1f0c',
    border: '#22c55e',
    glow: 'rgba(34, 197, 94, 0.3)',
    text: '#4ade80',
    label: 'Project',
  },
  certification: {
    bg: '#1f1408',
    border: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.3)',
    text: '#fbbf24',
    label: 'Certification',
  },
  note: {
    bg: '#1a0c29',
    border: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.3)',
    text: '#c084fc',
    label: 'Important Note',
  },
  optional: {
    bg: '#1a1a1a',
    border: '#6b7280',
    glow: 'rgba(107, 114, 128, 0.2)',
    text: '#9ca3af',
    label: 'Optional',
  },
} as const;

export const STAGE_COLORS = [
  { bg: 'from-amber-500/10 to-amber-600/5', border: 'border-amber-500/30', text: 'text-amber-400', accent: '#f59e0b' },
  { bg: 'from-blue-500/10 to-blue-600/5', border: 'border-blue-500/30', text: 'text-blue-400', accent: '#3b82f6' },
  { bg: 'from-cyan-500/10 to-cyan-600/5', border: 'border-cyan-500/30', text: 'text-cyan-400', accent: '#06b6d4' },
  { bg: 'from-green-500/10 to-green-600/5', border: 'border-green-500/30', text: 'text-green-400', accent: '#22c55e' },
  { bg: 'from-purple-500/10 to-purple-600/5', border: 'border-purple-500/30', text: 'text-purple-400', accent: '#a855f7' },
  { bg: 'from-rose-500/10 to-rose-600/5', border: 'border-rose-500/30', text: 'text-rose-400', accent: '#f43f5e' },
  { bg: 'from-indigo-500/10 to-indigo-600/5', border: 'border-indigo-500/30', text: 'text-indigo-400', accent: '#6366f1' },
  { bg: 'from-orange-500/10 to-orange-600/5', border: 'border-orange-500/30', text: 'text-orange-400', accent: '#f97316' },
];

// ─── Layout Constants ───────────────────────────────────────────────────────

export const LAYOUT = {
  nodeWidth: 260,
  nodeHeight: 80,
  stageNodeWidth: 280,
  stageNodeHeight: 50,
  horizontalSpacing: 100,
  verticalSpacing: 60,
  stageGap: 120,
} as const;

// ─── Difficulty Config ──────────────────────────────────────────────────────

export const DIFFICULTY_CONFIG = {
  beginner: {
    label: 'Beginner',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    border: 'border-green-400/30',
    icon: '🟢',
  },
  intermediate: {
    label: 'Intermediate',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
    border: 'border-yellow-400/30',
    icon: '🟡',
  },
  advanced: {
    label: 'Advanced',
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    border: 'border-red-400/30',
    icon: '🔴',
  },
} as const;

// ─── Status Config ──────────────────────────────────────────────────────────

export const STATUS_CONFIG = {
  'not-started': {
    label: 'Not Started',
    color: 'text-slate-400',
    bg: 'bg-slate-400/10',
    border: 'border-slate-400/30',
  },
  'in-progress': {
    label: 'In Progress',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/30',
  },
  completed: {
    label: 'Completed',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    border: 'border-green-400/30',
  },
} as const;

// ─── Keyboard Shortcuts ─────────────────────────────────────────────────────

export const KEYBOARD_SHORTCUTS = {
  search: '/',
  escape: 'Escape',
  expandAll: 'e',
  collapseAll: 'c',
  fitView: 'f',
  toggleSidebar: 'b',
  toggleDetails: 'd',
} as const;
