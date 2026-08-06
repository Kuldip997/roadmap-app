'use client';

import { useCallback, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  MiniMap,
  useNodesState,
  useEdgesState,
  ReactFlowProvider,
  type Node,
  type Edge,
} from '@xyflow/react';
import { useRoadmapStore } from '@/hooks/useRoadmapStore';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { parseRoadmapData } from '@/lib/roadmapParser';
import {
  CoreTopicNode,
  LearningTopicNode,
  ToolNode,
  ProjectNode,
  CertificationNode,
  NoteNode,
  OptionalNode,
} from '@/components/nodes/TopicNodes';
import { StageNode } from '@/components/nodes/StageNode';
import { AnimatedEdge } from '@/components/edges/AnimatedEdge';
import { RoadmapControls } from './RoadmapControls';

const nodeTypes = {
  coreNode: CoreTopicNode,
  learningNode: LearningTopicNode,
  toolNode: ToolNode,
  projectNode: ProjectNode,
  certificationNode: CertificationNode,
  noteNode: NoteNode,
  optionalNode: OptionalNode,
  stageNode: StageNode,
};

const edgeTypes = {
  animatedEdge: AnimatedEdge,
};

function RoadmapCanvasInner() {
  const {
    roadmapData,
    expandedStages,
    progress,
    searchResults,
    searchQuery,
    selectNode,
  } = useRoadmapStore();

  useKeyboardShortcuts();

  const [nodes, setNodes, onNodesChange] = useNodesState([] as Node[]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([] as Edge[]);

  // Reparse whenever data or options change
  useEffect(() => {
    if (!roadmapData) return;

    const { nodes: newNodes, edges: newEdges } = parseRoadmapData(roadmapData, {
      expandedStages,
      progress,
      searchResults,
      searchQuery,
    });

    setNodes(newNodes);
    setEdges(newEdges);
  }, [roadmapData, expandedStages, progress, searchResults, searchQuery, setNodes, setEdges]);

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: { id: string; type?: string }) => {
      if (node.type !== 'stageNode') {
        selectNode(node.id);
      }
    },
    [selectNode]
  );

  const onPaneClick = useCallback(() => {
    selectNode(null);
  }, [selectNode]);

  return (
    <div className="flex-1 relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.1}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
        defaultEdgeOptions={{
          type: 'animatedEdge',
        }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1}
          color="rgba(255,255,255,0.05)"
        />
        <MiniMap
          nodeStrokeWidth={2}
          nodeColor={(node) => {
            if (node.type === 'stageNode') return '#6366f1';
            if (node.type === 'coreNode') return '#d4a017';
            if (node.type === 'toolNode') return '#06b6d4';
            if (node.type === 'projectNode') return '#22c55e';
            if (node.type === 'certificationNode') return '#f59e0b';
            if (node.type === 'noteNode') return '#a855f7';
            if (node.type === 'optionalNode') return '#6b7280';
            return '#3b82f6';
          }}
          style={{
            backgroundColor: 'var(--background-secondary)',
          }}
          maskColor="rgba(99, 102, 241, 0.08)"
          pannable
          zoomable
        />
        <RoadmapControls />
      </ReactFlow>

      {/* Empty state */}
      {!roadmapData && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-indigo-600/20 flex items-center justify-center mx-auto mb-4">
              <div className="w-6 h-6 rounded-full bg-indigo-600/40 animate-pulse" />
            </div>
            <p className="text-[var(--foreground-muted)]">Loading roadmap...</p>
          </div>
        </div>
      )}
    </div>
  );
}

export function RoadmapCanvas() {
  return (
    <ReactFlowProvider>
      <RoadmapCanvasInner />
    </ReactFlowProvider>
  );
}
