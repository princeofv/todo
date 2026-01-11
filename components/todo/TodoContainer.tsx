'use client';

import { useState } from 'react';
import { TodoForm } from './TodoForm';
import { TodoList } from './TodoList';
import { TodoFilters } from './TodoFilters';
import { Stats } from './Stats';
import { KeyboardShortcuts } from '@/components/layout/KeyboardShortcuts';
import { useTodoStore } from '@/store/useTodoStore';

export function TodoContainer() {
  const [showForm, setShowForm] = useState(false);
  const { getFilteredTodos } = useTodoStore();
  const filteredTodos = getFilteredTodos();

  return (
    <div className="mx-auto max-w-5xl p-6">
      <KeyboardShortcuts onAddTask={() => setShowForm(true)} />
      
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">My Tasks</h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            {filteredTodos.length} {filteredTodos.length === 1 ? 'task' : 'tasks'}
          </p>
        </div>
      </div>

      <Stats />

      <TodoFilters onAddClick={() => setShowForm(true)} />

      {showForm && (
        <div className="mb-6">
          <TodoForm onClose={() => setShowForm(false)} />
        </div>
      )}

      <TodoList />
    </div>
  );
}
