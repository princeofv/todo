'use client';

import { useEffect } from 'react';
import { useTodoStore } from '@/store/useTodoStore';

interface KeyboardShortcutsProps {
  onAddTask: () => void;
}

export function KeyboardShortcuts({ onAddTask }: KeyboardShortcutsProps) {
  const { setSearch } = useTodoStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K: Focus search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
        searchInput?.focus();
      }

      // Cmd/Ctrl + N: New task
      if ((e.metaKey || e.ctrlKey) && e.key === 'n') {
        e.preventDefault();
        onAddTask();
      }

      // Esc: Clear search
      if (e.key === 'Escape') {
        setSearch('');
        const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
        if (searchInput) {
          searchInput.value = '';
          searchInput.blur();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onAddTask, setSearch]);

  return null;
}
