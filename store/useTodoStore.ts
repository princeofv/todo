import { create } from 'zustand';
import { saveToStorage, loadFromStorage } from '@/lib/storage';
import { STORAGE_KEY, type Priority } from '@/lib/constants';

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  dueDate?: string;
  tags: string[];
  createdAt: string;
  order: number;
}

export interface TodoFilters {
  search: string;
  status: 'all' | 'active' | 'completed';
  priority: Priority | 'all';
  dateFilter: 'all' | 'today' | 'week' | 'overdue';
  selectedTags: string[];
}

export interface TodoSort {
  by: 'createdAt' | 'dueDate' | 'priority' | 'title';
  direction: 'asc' | 'desc';
}

interface TodoState {
  todos: Todo[];
  filters: TodoFilters;
  sort: TodoSort;
  
  // Actions
  addTodo: (todo: Omit<Todo, 'id' | 'createdAt' | 'completed' | 'order'>) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  reorderTodos: (todos: Todo[]) => void;
  
  // Bulk actions
  markAllComplete: () => void;
  deleteCompleted: () => void;
  
  // Filters
  setSearch: (search: string) => void;
  setStatusFilter: (status: TodoFilters['status']) => void;
  setPriorityFilter: (priority: TodoFilters['priority']) => void;
  setDateFilter: (dateFilter: TodoFilters['dateFilter']) => void;
  toggleTag: (tag: string) => void;
  clearFilters: () => void;
  
  // Sort
  setSort: (sort: TodoSort) => void;
  
  // Data management
  exportTodos: () => void;
  importTodos: (todos: Todo[]) => void;
  clearAllTodos: () => void;
  
  // Computed
  getAllTags: () => string[];
  getFilteredTodos: () => Todo[];
}

const defaultFilters: TodoFilters = {
  search: '',
  status: 'all',
  priority: 'all',
  dateFilter: 'all',
  selectedTags: [],
};

const defaultSort: TodoSort = {
  by: 'createdAt',
  direction: 'desc',
};

export const useTodoStore = create<TodoState>((set, get) => ({
  todos: loadFromStorage<Todo[]>(STORAGE_KEY, []),
  filters: defaultFilters,
  sort: defaultSort,

  addTodo: (todo) => {
    const newTodo: Todo = {
      ...todo,
      id: crypto.randomUUID(),
      completed: false,
      createdAt: new Date().toISOString(),
      order: get().todos.length,
    };
    
    const newTodos = [...get().todos, newTodo];
    set({ todos: newTodos });
    saveToStorage(STORAGE_KEY, newTodos);
  },

  updateTodo: (id, updates) => {
    const newTodos = get().todos.map((todo) =>
      todo.id === id ? { ...todo, ...updates } : todo
    );
    set({ todos: newTodos });
    saveToStorage(STORAGE_KEY, newTodos);
  },

  deleteTodo: (id) => {
    const newTodos = get().todos.filter((todo) => todo.id !== id);
    set({ todos: newTodos });
    saveToStorage(STORAGE_KEY, newTodos);
  },

  toggleTodo: (id) => {
    const newTodos = get().todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    set({ todos: newTodos });
    saveToStorage(STORAGE_KEY, newTodos);
  },

  reorderTodos: (todos) => {
    const reorderedTodos = todos.map((todo, index) => ({
      ...todo,
      order: index,
    }));
    set({ todos: reorderedTodos });
    saveToStorage(STORAGE_KEY, reorderedTodos);
  },

  markAllComplete: () => {
    const newTodos = get().todos.map((todo) => ({
      ...todo,
      completed: true,
    }));
    set({ todos: newTodos });
    saveToStorage(STORAGE_KEY, newTodos);
  },

  deleteCompleted: () => {
    const newTodos = get().todos.filter((todo) => !todo.completed);
    set({ todos: newTodos });
    saveToStorage(STORAGE_KEY, newTodos);
  },

  setSearch: (search) => {
    set({ filters: { ...get().filters, search } });
  },

  setStatusFilter: (status) => {
    set({ filters: { ...get().filters, status } });
  },

  setPriorityFilter: (priority) => {
    set({ filters: { ...get().filters, priority } });
  },

  setDateFilter: (dateFilter) => {
    set({ filters: { ...get().filters, dateFilter } });
  },

  toggleTag: (tag) => {
    const { selectedTags } = get().filters;
    const newTags = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag];
    set({ filters: { ...get().filters, selectedTags: newTags } });
  },

  clearFilters: () => {
    set({ filters: defaultFilters });
  },

  setSort: (sort) => {
    set({ sort });
  },

  exportTodos: () => {
    const { exportData } = require('@/lib/storage');
    const timestamp = new Date().toISOString().split('T')[0];
    exportData(get().todos, `todos-${timestamp}.json`);
  },

  importTodos: (todos) => {
    set({ todos });
    saveToStorage(STORAGE_KEY, todos);
  },

  clearAllTodos: () => {
    set({ todos: [] });
    saveToStorage(STORAGE_KEY, []);
  },

  getAllTags: () => {
    const allTags = get().todos.flatMap((todo) => todo.tags);
    return [...new Set(allTags)].sort();
  },

  getFilteredTodos: () => {
    const { todos, filters, sort } = get();
    
    let filtered = [...todos];

    // Search filter
    if (filters.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(
        (todo) =>
          todo.title.toLowerCase().includes(search) ||
          todo.description?.toLowerCase().includes(search) ||
          todo.tags.some((tag) => tag.toLowerCase().includes(search))
      );
    }

    // Status filter
    if (filters.status !== 'all') {
      filtered = filtered.filter((todo) =>
        filters.status === 'completed' ? todo.completed : !todo.completed
      );
    }

    // Priority filter
    if (filters.priority !== 'all') {
      filtered = filtered.filter((todo) => todo.priority === filters.priority);
    }

    // Date filter
    if (filters.dateFilter !== 'all' && filters.dateFilter) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      filtered = filtered.filter((todo) => {
        if (!todo.dueDate) return false;
        const dueDate = new Date(todo.dueDate);

        switch (filters.dateFilter) {
          case 'today':
            return (
              dueDate.getDate() === today.getDate() &&
              dueDate.getMonth() === today.getMonth() &&
              dueDate.getFullYear() === today.getFullYear()
            );
          case 'week':
            const weekFromNow = new Date(today);
            weekFromNow.setDate(today.getDate() + 7);
            return dueDate >= today && dueDate <= weekFromNow;
          case 'overdue':
            return dueDate < today && !todo.completed;
          default:
            return true;
        }
      });
    }

    // Tag filter
    if (filters.selectedTags.length > 0) {
      filtered = filtered.filter((todo) =>
        filters.selectedTags.every((tag) => todo.tags.includes(tag))
      );
    }

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;

      switch (sort.by) {
        case 'createdAt':
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
        case 'dueDate':
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          comparison = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
          break;
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
          break;
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        default:
          comparison = a.order - b.order;
      }

      return sort.direction === 'asc' ? comparison : -comparison;
    });

    return filtered;
  },
}));
