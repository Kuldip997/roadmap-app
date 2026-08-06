'use client';

import { useEffect } from 'react';
import { useRoadmapStore } from '@/hooks/useRoadmapStore';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/sidebar/Sidebar';
import { RoadmapCanvas } from '@/components/roadmap/RoadmapCanvas';
import { DetailsPanel } from '@/components/details/DetailsPanel';
import devopsData from '@/roadmaps/devops.json';
import mlopsData from '@/roadmaps/mlops.json';
import type { RoadmapData } from '@/types/roadmap';

const roadmaps: Record<string, RoadmapData> = {
  devops: devopsData as RoadmapData,
  mlops: mlopsData as RoadmapData,
};

export default function Home() {
  const { activeRoadmap, setRoadmapData } = useRoadmapStore();

  // Load roadmap data when active roadmap changes
  useEffect(() => {
    const data = roadmaps[activeRoadmap];
    if (data) {
      setRoadmapData(data);
    }
  }, [activeRoadmap, setRoadmapData]);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <RoadmapCanvas />
        <DetailsPanel />
      </div>
    </div>
  );
}
