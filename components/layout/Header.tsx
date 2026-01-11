'use client';

import { Search } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useTodoStore } from '@/store/useTodoStore';
import { debounce } from '@/lib/utils';
import { useMemo } from 'react';

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { setSearch, filters } = useTodoStore();

  const debouncedSearch = useMemo(
    () => debounce((value: string) => setSearch(value), 300),
    [setSearch]
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(e.target.value);
  };

  return (
    <header className="border-b border-gray-200 bg-white px-4 py-4 md:px-6 dark:border-gray-700 dark:bg-gray-800">
      <div className="flex items-center justify-between">
        {/* Mobile menu button */}
        <div className="flex items-center md:hidden">
          <button
            className="mr-3 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white focus:outline-none"
            onClick={onMenuClick}
            aria-label="Open sidebar"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
          </button>
        </div>
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks... (Ctrl/Cmd + K)"
              defaultValue={filters.search}
              onChange={handleSearchChange}
              className="w-full rounded-lg border border-gray-300 bg-gray-50 py-2 pl-10 pr-4 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
            />
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
