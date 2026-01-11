'use client';

import {
  CheckSquare,
  Circle,
  CheckCircle2,
  Calendar,
  Tag,
  Clock,
  AlertCircle,
  Download,
  Upload,
  Trash2,
} from 'lucide-react';
import { useTodoStore, Todo } from '@/store/useTodoStore';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { importData } from '@/lib/storage';

export function Sidebar() {
  const {
    todos,
    filters,
    setStatusFilter,
    setDateFilter,
    setPriorityFilter,
    toggleTag,
    getAllTags,
    clearFilters,
    deleteCompleted,
    exportTodos,
    importTodos,
  } = useTodoStore();

  const activeTodos = todos.filter((t) => !t.completed).length;
  const completedTodos = todos.filter((t) => t.completed).length;
  const allTags = getAllTags();

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const data = await importData<Todo[]>(file);
      importTodos(data);
      toast.success('Tasks imported successfully');
    } catch (error) {
      toast.error('Failed to import tasks');
    }
    e.target.value = '';
  };

  const handleDeleteCompleted = () => {
    if (completedTodos === 0) {
      toast.info('No completed tasks to delete');
      return;
    }
    deleteCompleted();
    toast.success(`Deleted ${completedTodos} completed tasks`);
  };

    // Remove the "hidden md:flex" so Sidebar can be used in both desktop and mobile drawer
    return (
      <aside className="w-64 flex-col border-r border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800 h-full flex">
      <div className="flex h-16 items-center border-b border-gray-200 px-6 dark:border-gray-700">
        <CheckSquare className="mr-2 h-6 w-6 text-primary-600" />
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Local Todo</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {/* Overview */}
        <div className="mb-6">
          <h2 className="mb-3 px-2 text-xs font-semibold uppercase text-gray-500 dark:text-gray-400">
            Overview
          </h2>
          <div className="space-y-1">
            <button
              onClick={() => {
                clearFilters();
                setStatusFilter('all');
              }}
              className={cn(
                'flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                filters.status === 'all'
                  ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
              )}
            >
              <CheckSquare className="mr-3 h-5 w-5" />
              All Tasks
              <span className="ml-auto text-xs">{todos.length}</span>
            </button>
            <button
              onClick={() => setStatusFilter('active')}
              className={cn(
                'flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                filters.status === 'active'
                  ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
              )}
            >
              <Circle className="mr-3 h-5 w-5" />
              Active
              <span className="ml-auto text-xs">{activeTodos}</span>
            </button>
            <button
              onClick={() => setStatusFilter('completed')}
              className={cn(
                'flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                filters.status === 'completed'
                  ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
              )}
            >
              <CheckCircle2 className="mr-3 h-5 w-5" />
              Completed
              <span className="ml-auto text-xs">{completedTodos}</span>
            </button>
          </div>
        </div>

        {/* Date Filters */}
        <div className="mb-6">
          <h2 className="mb-3 px-2 text-xs font-semibold uppercase text-gray-500 dark:text-gray-400">
            Due Date
          </h2>
          <div className="space-y-1">
            <button
              onClick={() => setDateFilter('today')}
              className={cn(
                'flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                filters.dateFilter === 'today'
                  ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
              )}
            >
              <Calendar className="mr-3 h-5 w-5" />
              Today
            </button>
            <button
              onClick={() => setDateFilter('week')}
              className={cn(
                'flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                filters.dateFilter === 'week'
                  ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
              )}
            >
              <Clock className="mr-3 h-5 w-5" />
              This Week
            </button>
            <button
              onClick={() => setDateFilter('overdue')}
              className={cn(
                'flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                filters.dateFilter === 'overdue'
                  ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
              )}
            >
              <AlertCircle className="mr-3 h-5 w-5" />
              Overdue
            </button>
          </div>
        </div>

        {/* Tags */}
        {allTags.length > 0 && (
          <div className="mb-6">
            <h2 className="mb-3 px-2 text-xs font-semibold uppercase text-gray-500 dark:text-gray-400">
              Tags
            </h2>
            <div className="space-y-1">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={cn(
                    'flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    filters.selectedTags.includes(tag)
                      ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                      : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                  )}
                >
                  <Tag className="mr-3 h-4 w-4" />
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="border-t border-gray-200 p-4 dark:border-gray-700">
        <div className="space-y-2">
          <button
            onClick={exportTodos}
            className="flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
          >
            <Download className="mr-3 h-4 w-4" />
            Export Tasks
          </button>
          <label className="flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700">
            <Upload className="mr-3 h-4 w-4" />
            Import Tasks
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
          </label>
          <button
            onClick={handleDeleteCompleted}
            disabled={completedTodos === 0}
            className="flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:text-red-400 dark:hover:bg-red-900/20"
          >
            <Trash2 className="mr-3 h-4 w-4" />
            Delete Completed
          </button>
        </div>
      </div>
    </aside>
  );
}
