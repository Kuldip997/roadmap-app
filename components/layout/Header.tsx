'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRoadmapStore } from '@/hooks/useRoadmapStore';
import {
  Sun,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Map,
  GitBranch,
  Cpu,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ProgressRing } from '@/components/ui/ProgressRing';

export function Header() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const {
    activeRoadmap,
    setActiveRoadmap,
    sidebarOpen,
    toggleSidebar,
    getProgressPercentage,
  } = useRoadmapStore();

  const progress = getProgressPercentage();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <header className="h-14 flex items-center justify-between px-4 border-b border-[var(--border)] bg-[var(--background-secondary)] z-50 shrink-0">
      {/* Left: Sidebar toggle + Logo */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleSidebar}
          icon={
            sidebarOpen ? (
              <PanelLeftClose size={18} />
            ) : (
              <PanelLeftOpen size={18} />
            )
          }
          aria-label="Toggle sidebar"
        />
        <div className="flex items-center gap-2">
          <Map size={20} className="text-indigo-400" />
          <h1 className="text-sm font-semibold tracking-tight text-[var(--foreground)]">
            Roadmap<span className="text-indigo-400">.dev</span>
          </h1>
        </div>
      </div>

      {/* Center: Roadmap Tabs */}
      <nav className="flex items-center gap-1 bg-[var(--surface)] rounded-lg p-1 border border-[var(--border)]">
        <button
          onClick={() => setActiveRoadmap('devops')}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${
            activeRoadmap === 'devops'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30'
              : 'text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-hover)]'
          }`}
        >
          <GitBranch size={14} />
          DevOps
        </button>
        <button
          onClick={() => setActiveRoadmap('mlops')}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${
            activeRoadmap === 'mlops'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30'
              : 'text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-hover)]'
          }`}
        >
          <Cpu size={14} />
          MLOps
        </button>
      </nav>

      {/* Right: Progress + Theme toggle */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <ProgressRing percentage={progress} size={32} strokeWidth={2.5} showLabel={false} />
          <span className="text-xs font-mono text-[var(--foreground-muted)]">
            {progress}%
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleTheme}
          icon={
            theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />
          }
          aria-label="Toggle theme"
        />
      </div>
    </header>
  );
}
