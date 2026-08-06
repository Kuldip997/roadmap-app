// ─── Roadmap Data Types ─────────────────────────────────────────────────────

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type TopicType =
  | 'core'
  | 'learning'
  | 'tool'
  | 'project'
  | 'certification'
  | 'note'
  | 'optional';

export type TopicStatus = 'not-started' | 'in-progress' | 'completed';

export interface Project {
  title: string;
  description: string;
  difficulty: Difficulty;
}

export interface Resource {
  title: string;
  url: string;
  type: 'documentation' | 'tutorial' | 'video' | 'course';
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  type: TopicType;
  difficulty: Difficulty;
  estimatedHours: number;
  prerequisites: string[];
  children: string[];
  nextTopics: string[];
  relatedTopics: string[];
  learningObjectives: string[];
  skills: string[];
  projects: Project[];
  resources: Resource[];
}

export interface Stage {
  id: string;
  title: string;
  order: number;
  difficulty: Difficulty;
  description: string;
  topics: Topic[];
}

export interface RoadmapData {
  id: string;
  title: string;
  description: string;
  version: string;
  stages: Stage[];
}

// ─── React Flow Node/Edge Types ─────────────────────────────────────────────

export interface RoadmapNodeData {
  [key: string]: unknown;
  topic: Topic;
  stage: Stage;
  roadmapId: string;
  status: TopicStatus;
  isHighlighted: boolean;
  isCollapsed: boolean;
}

export interface StageNodeData {
  [key: string]: unknown;
  stage: Stage;
  roadmapId: string;
  isCollapsed: boolean;
  progress: number;
}

// ─── Store Types ────────────────────────────────────────────────────────────

export interface ProgressRecord {
  [topicId: string]: TopicStatus;
}

export interface RoadmapStore {
  // Current state
  activeRoadmap: string;
  selectedNode: string | null;
  expandedStages: string[];
  searchQuery: string;
  searchResults: string[];
  recentNodes: string[];
  sidebarOpen: boolean;
  detailsOpen: boolean;

  // Progress
  progress: ProgressRecord;

  // Roadmap data
  roadmapData: RoadmapData | null;

  // Actions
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

  // Computed helpers
  getProgressPercentage: () => number;
  getStageProgress: (stageId: string) => number;
  getTopicStatus: (topicId: string) => TopicStatus;
}
