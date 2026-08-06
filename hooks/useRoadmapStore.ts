'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { RoadmapData, TopicStatus, ProgressRecord } from '@/types/roadmap';
import { getAllTopics } from '@/lib/roadmapParser';

interface RoadmapState {
  // Current state
  activeRoadmap: string;
  selectedNode: string | null;
  expandedStages: string[];
  searchQuery: string;
  searchResults: string[];
  recentNodes: string[];
  sidebarOpen: boolean;
  detailsOpen: boolean;

  // Progress (persisted)
  progress: ProgressRecord;

  // Roadmap data (not persisted)
  roadmapData: RoadmapData | null;
}

interface RoadmapActions {
  setActiveRoadmap: (id: string) => void;
  setRoadmapData: (data: RoadmapData) => void;
  selectNode: (id: string | null) => void;
  toggleStage: (stageId: string) => void;
  expandAll: () => void;
  collapseAll: () => void;
  setSearch: (query: string) => void;
  setSearchResults: (results: string[]) => void;
  updateProgress: (topicId: string, status: TopicStatus) => void;
  toggleSidebar: () => void;
  toggleDetails: () => void;
  closeSidebar: () => void;
  closeDetails: () => void;
  getProgressPercentage: () => number;
  getStageProgress: (stageId: string) => number;
  getTopicStatus: (topicId: string) => TopicStatus;
}

export const useRoadmapStore = create<RoadmapState & RoadmapActions>()(
  persist(
    (set, get) => ({
      // Initial state
      activeRoadmap: 'devops',
      selectedNode: null,
      expandedStages: [],
      searchQuery: '',
      searchResults: [],
      recentNodes: [],
      sidebarOpen: true,
      detailsOpen: false,
      progress: {},
      roadmapData: null,

      // Actions
      setActiveRoadmap: (id) => set({ activeRoadmap: id, selectedNode: null, searchQuery: '', searchResults: [] }),

      setRoadmapData: (data) => {
        set({ roadmapData: data, expandedStages: [] });
      },

      selectNode: (id) => {
        if (id) {
          const { recentNodes } = get();
          const updated = [id, ...recentNodes.filter((n) => n !== id)].slice(0, 10);
          set({ selectedNode: id, detailsOpen: true, recentNodes: updated });
        } else {
          set({ selectedNode: null, detailsOpen: false });
        }
      },

      toggleStage: (stageId) => {
        const { expandedStages } = get();
        if (expandedStages.includes(stageId)) {
          set({ expandedStages: expandedStages.filter((s) => s !== stageId) });
        } else {
          set({ expandedStages: [...expandedStages, stageId] });
        }
      },

      expandAll: () => {
        const { roadmapData } = get();
        if (roadmapData) {
          set({ expandedStages: roadmapData.stages.map((s) => s.id) });
        }
      },

      collapseAll: () => set({ expandedStages: [] }),

      setSearch: (query) => set({ searchQuery: query }),

      setSearchResults: (results) => set({ searchResults: results }),

      updateProgress: (topicId, status) => {
        const { progress } = get();
        set({ progress: { ...progress, [topicId]: status } });
      },

      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      toggleDetails: () => set((state) => ({ detailsOpen: !state.detailsOpen })),
      closeSidebar: () => set({ sidebarOpen: false }),
      closeDetails: () => set({ detailsOpen: false, selectedNode: null }),

      // Computed
      getProgressPercentage: () => {
        const { roadmapData, progress } = get();
        if (!roadmapData) return 0;
        const allTopics = getAllTopics(roadmapData);
        const completed = allTopics.filter((t) => progress[t.id] === 'completed').length;
        return allTopics.length > 0 ? Math.round((completed / allTopics.length) * 100) : 0;
      },

      getStageProgress: (stageId) => {
        const { roadmapData, progress } = get();
        if (!roadmapData) return 0;
        const stage = roadmapData.stages.find((s) => s.id === stageId);
        if (!stage) return 0;
        const completed = stage.topics.filter((t) => progress[t.id] === 'completed').length;
        return stage.topics.length > 0 ? Math.round((completed / stage.topics.length) * 100) : 0;
      },

      getTopicStatus: (topicId) => {
        const { progress } = get();
        return progress[topicId] || 'not-started';
      },
    }),
    {
      name: 'roadmap-progress',
      partialize: (state) => ({
        progress: state.progress,
        recentNodes: state.recentNodes,
      }),
    }
  )
);
