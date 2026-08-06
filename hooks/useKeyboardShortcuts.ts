'use client';

import { useEffect, useCallback } from 'react';
import { useReactFlow } from '@xyflow/react';
import { useRoadmapStore } from './useRoadmapStore';
import { KEYBOARD_SHORTCUTS } from '@/lib/constants';

export function useKeyboardShortcuts() {
  const { fitView } = useReactFlow();
  const {
    expandAll,
    collapseAll,
    toggleSidebar,
    toggleDetails,
    closeDetails,
    setSearch,
    selectNode,
  } = useRoadmapStore();

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in input fields
      const target = event.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        if (event.key === KEYBOARD_SHORTCUTS.escape) {
          (target as HTMLInputElement).blur();
          setSearch('');
        }
        return;
      }

      switch (event.key) {
        case KEYBOARD_SHORTCUTS.search:
          event.preventDefault();
          const searchInput = document.getElementById('roadmap-search');
          searchInput?.focus();
          break;

        case KEYBOARD_SHORTCUTS.escape:
          closeDetails();
          selectNode(null);
          setSearch('');
          break;

        case KEYBOARD_SHORTCUTS.expandAll:
          if (!event.ctrlKey && !event.metaKey) {
            expandAll();
          }
          break;

        case KEYBOARD_SHORTCUTS.collapseAll:
          if (!event.ctrlKey && !event.metaKey) {
            collapseAll();
          }
          break;

        case KEYBOARD_SHORTCUTS.fitView:
          if (!event.ctrlKey && !event.metaKey) {
            fitView({ padding: 0.2, duration: 500 });
          }
          break;

        case KEYBOARD_SHORTCUTS.toggleSidebar:
          if (!event.ctrlKey && !event.metaKey) {
            toggleSidebar();
          }
          break;

        case KEYBOARD_SHORTCUTS.toggleDetails:
          if (!event.ctrlKey && !event.metaKey) {
            toggleDetails();
          }
          break;
      }
    },
    [expandAll, collapseAll, fitView, toggleSidebar, toggleDetails, closeDetails, selectNode, setSearch]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
