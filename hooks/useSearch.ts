'use client';

import { useCallback, useEffect } from 'react';
import { useRoadmapStore } from './useRoadmapStore';
import { fuzzySearch } from '@/lib/utils';
import { getAllTopics } from '@/lib/roadmapParser';

export function useSearch() {
  const { searchQuery, roadmapData, setSearchResults } = useRoadmapStore();

  const performSearch = useCallback(() => {
    if (!roadmapData || searchQuery.length < 2) {
      setSearchResults([]);
      return;
    }

    const allTopics = getAllTopics(roadmapData);
    const results = allTopics
      .filter((topic) => {
        return (
          fuzzySearch(searchQuery, topic.title) ||
          fuzzySearch(searchQuery, topic.description) ||
          topic.skills.some((s) => fuzzySearch(searchQuery, s))
        );
      })
      .map((t) => t.id);

    setSearchResults(results);
  }, [searchQuery, roadmapData, setSearchResults]);

  useEffect(() => {
    const timer = setTimeout(performSearch, 200);
    return () => clearTimeout(timer);
  }, [performSearch]);

  return {
    resultCount: useRoadmapStore.getState().searchResults.length,
  };
}
