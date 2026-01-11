'use client';

import { Plus, SortAsc, SortDesc } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { useTodoStore } from '@/store/useTodoStore';

interface TodoFiltersProps {
  onAddClick: () => void;
}

export function TodoFilters({ onAddClick }: TodoFiltersProps) {
  const { sort, setSort, setPriorityFilter, filters, clearFilters } = useTodoStore();

  const hasActiveFilters =
    filters.status !== 'all' ||
    filters.priority !== 'all' ||
    filters.dateFilter !== 'all' ||
    filters.selectedTags.length > 0 ||
    filters.search !== '';

  return (
    <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <Select
            value={filters.priority}
            onChange={(e) => setPriorityFilter(e.target.value as any)}
            className="min-w-[150px]"
          >
            <option value="all">All Priorities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </Select>

          <Select
            value={sort.by}
            onChange={(e) =>
              setSort({
                by: e.target.value as any,
                direction: sort.direction,
              })
            }
            className="min-w-[150px]"
          >
            <option value="createdAt">Sort by Created</option>
            <option value="dueDate">Sort by Due Date</option>
            <option value="priority">Sort by Priority</option>
            <option value="title">Sort by Title</option>
          </Select>

          <button
            onClick={() =>
              setSort({
                by: sort.by,
                direction: sort.direction === 'asc' ? 'desc' : 'asc',
              })
            }
            className="rounded-lg border border-gray-300 p-2 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700"
            title={sort.direction === 'asc' ? 'Ascending' : 'Descending'}
          >
            {sort.direction === 'asc' ? (
              <SortAsc className="h-5 w-5" />
            ) : (
              <SortDesc className="h-5 w-5" />
            )}
          </button>

          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear Filters
            </Button>
          )}
        </div>
        <Button onClick={onAddClick} className="w-full sm:w-auto sm:ml-4">
          <Plus className="mr-2 h-5 w-5" />
          Add Task
        </Button>
      </div>
    </div>
  );
}
