export const STORAGE_KEY = 'local-todo-app';
export const STORAGE_VERSION = 1;

export const PRIORITIES = ['low', 'medium', 'high'] as const;
export type Priority = (typeof PRIORITIES)[number];

export const PRIORITY_COLORS = {
  low: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
  high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
} as const;

export const PRIORITY_LABELS = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
} as const;

export const FILTER_OPTIONS = {
  all: 'All Tasks',
  active: 'Active',
  completed: 'Completed',
} as const;

export const DATE_FILTER_OPTIONS = {
  all: 'All Dates',
  today: 'Today',
  week: 'This Week',
  overdue: 'Overdue',
} as const;

export const SORT_OPTIONS = {
  createdAt: 'Date Created',
  dueDate: 'Due Date',
  priority: 'Priority',
  title: 'Title',
} as const;
