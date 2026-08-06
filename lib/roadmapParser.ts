import dagre from 'dagre';
import type { Node, Edge } from '@xyflow/react';
import type { RoadmapData, Topic, Stage, TopicStatus, RoadmapNodeData, StageNodeData } from '@/types/roadmap';
import { LAYOUT, NODE_COLORS, STAGE_COLORS } from './constants';
import { generateEdgeId } from './utils';

// ─── Build React Flow Nodes & Edges from Roadmap JSON ────────────────────────

interface ParseOptions {
  expandedStages: string[];
  progress: Record<string, TopicStatus>;
  searchResults: string[];
  searchQuery: string;
}

interface ParsedRoadmap {
  nodes: Node[];
  edges: Edge[];
}

export function parseRoadmapData(
  roadmap: RoadmapData,
  options: ParseOptions
): ParsedRoadmap {
  const { expandedStages, progress, searchResults, searchQuery } = options;
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  const topicNodeIds = new Set<string>();

  // Create a dagre graph for layout
  const g = new dagre.graphlib.Graph();
  g.setGraph({
    rankdir: 'TB',
    nodesep: LAYOUT.horizontalSpacing,
    ranksep: LAYOUT.verticalSpacing,
    marginx: 40,
    marginy: 40,
  });
  g.setDefaultEdgeLabel(() => ({}));

  // First pass: Add stage header nodes and topic nodes
  roadmap.stages.forEach((stage, stageIndex) => {
    const stageNodeId = `stage-${stage.id}`;
    const isExpanded = expandedStages.includes(stage.id);
    const stageColor = STAGE_COLORS[stageIndex % STAGE_COLORS.length];

    // Calculate stage progress
    const totalTopics = stage.topics.length;
    const completedTopics = stage.topics.filter(
      (t) => progress[t.id] === 'completed'
    ).length;
    const stageProgress = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

    // Add stage node
    const stageNodeData: StageNodeData = {
      stage,
      roadmapId: roadmap.id,
      isCollapsed: !isExpanded,
      progress: stageProgress,
    };

    g.setNode(stageNodeId, {
      width: LAYOUT.stageNodeWidth,
      height: LAYOUT.stageNodeHeight,
    });

    nodes.push({
      id: stageNodeId,
      type: 'stageNode',
      position: { x: 0, y: 0 }, // Will be set by dagre
      data: stageNodeData,
      style: {
        zIndex: 10,
      },
    });

    // Connect stages sequentially
    if (stageIndex > 0) {
      const prevStageId = `stage-${roadmap.stages[stageIndex - 1].id}`;
      const edgeId = generateEdgeId(prevStageId, stageNodeId);
      g.setEdge(prevStageId, stageNodeId);
      edges.push({
        id: edgeId,
        source: prevStageId,
        target: stageNodeId,
        type: 'animatedEdge',
        data: { edgeType: 'stage' },
        style: { stroke: stageColor.accent, strokeWidth: 2 },
      });
    }

    if (isExpanded) {
      // Add topic nodes
      stage.topics.forEach((topic) => {
        topicNodeIds.add(topic.id);
        const isHighlighted =
          searchQuery.length > 0 && searchResults.includes(topic.id);

        const nodeData: RoadmapNodeData = {
          topic,
          stage,
          roadmapId: roadmap.id,
          status: progress[topic.id] || 'not-started',
          isHighlighted,
          isCollapsed: false,
        };

        const nodeType = getNodeType(topic.type);

        g.setNode(topic.id, {
          width: LAYOUT.nodeWidth,
          height: LAYOUT.nodeHeight,
        });

        nodes.push({
          id: topic.id,
          type: nodeType,
          position: { x: 0, y: 0 },
          data: nodeData,
        });

        // Edge from stage to first topic (the ones with no prerequisites within this stage)
        const hasPrereqInStage = topic.prerequisites.some((p) =>
          stage.topics.some((t) => t.id === p)
        );
        if (!hasPrereqInStage) {
          const edgeId = generateEdgeId(stageNodeId, topic.id);
          g.setEdge(stageNodeId, topic.id);
          edges.push({
            id: edgeId,
            source: stageNodeId,
            target: topic.id,
            type: 'animatedEdge',
            data: { edgeType: 'stage-to-topic' },
            animated: true,
          });
        }
      });
    }
  });

  // Second pass: Create edges from prerequisites, children, and nextTopics
  roadmap.stages.forEach((stage) => {
    if (!expandedStages.includes(stage.id)) return;

    stage.topics.forEach((topic) => {
      // Prerequisites → Topic edges
      topic.prerequisites.forEach((prereqId) => {
        if (topicNodeIds.has(prereqId)) {
          const edgeId = generateEdgeId(prereqId, topic.id);
          if (!edges.find((e) => e.id === edgeId)) {
            g.setEdge(prereqId, topic.id);
            edges.push({
              id: edgeId,
              source: prereqId,
              target: topic.id,
              type: 'animatedEdge',
              data: { edgeType: 'prerequisite' },
              animated: true,
            });
          }
        }
      });

      // Topic → Children edges
      topic.children.forEach((childId) => {
        if (topicNodeIds.has(childId)) {
          const edgeId = generateEdgeId(topic.id, childId);
          if (!edges.find((e) => e.id === edgeId)) {
            g.setEdge(topic.id, childId);
            edges.push({
              id: edgeId,
              source: topic.id,
              target: childId,
              type: 'animatedEdge',
              data: { edgeType: 'child' },
              animated: true,
            });
          }
        }
      });

      // Cross-roadmap related topics (dashed edges)
      topic.relatedTopics.forEach((relatedId) => {
        if (topicNodeIds.has(relatedId)) {
          const edgeId = generateEdgeId(topic.id, relatedId);
          if (!edges.find((e) => e.id === edgeId)) {
            edges.push({
              id: edgeId,
              source: topic.id,
              target: relatedId,
              type: 'animatedEdge',
              data: { edgeType: 'related' },
              style: {
                strokeDasharray: '8 4',
                stroke: '#a855f7',
                opacity: 0.5,
              },
            });
          }
        }
      });
    });
  });

  // Run dagre layout
  dagre.layout(g);

  // Apply positions from dagre
  nodes.forEach((node) => {
    const dagreNode = g.node(node.id);
    if (dagreNode) {
      node.position = {
        x: dagreNode.x - (dagreNode.width || 0) / 2,
        y: dagreNode.y - (dagreNode.height || 0) / 2,
      };
    }
  });

  return { nodes, edges };
}

// ─── Map topic type to React Flow node type ──────────────────────────────────

function getNodeType(type: string): string {
  switch (type) {
    case 'core':
      return 'coreNode';
    case 'learning':
      return 'learningNode';
    case 'tool':
      return 'toolNode';
    case 'project':
      return 'projectNode';
    case 'certification':
      return 'certificationNode';
    case 'note':
      return 'noteNode';
    case 'optional':
      return 'optionalNode';
    default:
      return 'learningNode';
  }
}

// ─── Get all topics from a roadmap (flat list) ──────────────────────────────

export function getAllTopics(roadmap: RoadmapData): Topic[] {
  return roadmap.stages.flatMap((stage) => stage.topics);
}

// ─── Find a topic by ID ─────────────────────────────────────────────────────

export function findTopicById(
  roadmap: RoadmapData,
  topicId: string
): { topic: Topic; stage: Stage } | null {
  for (const stage of roadmap.stages) {
    const topic = stage.topics.find((t) => t.id === topicId);
    if (topic) return { topic, stage };
  }
  return null;
}
