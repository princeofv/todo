'use client';

import { useState } from 'react';
import {
  Check,
  Circle,
  Pencil,
  Trash2,
  Calendar,
  Tag,
  GripVertical,
  AlertCircle,
} from 'lucide-react';
import { useTodoStore, type Todo } from '@/store/useTodoStore';
import { TodoForm } from './TodoForm';
import { cn, formatDate, isOverdue } from '@/lib/utils';
import { PRIORITY_COLORS, PRIORITY_LABELS } from '@/lib/constants';
import { toast } from 'sonner';

interface TodoItemProps {
  todo: Todo;
  isDragging?: boolean;
}

export function TodoItem({ todo, isDragging }: TodoItemProps) {
  const { toggleTodo, deleteTodo } = useTodoStore();
  const [isEditing, setIsEditing] = useState(false);

  const handleToggle = () => {
    toggleTodo(todo.id);
    toast.success(todo.completed ? 'Task marked as active' : 'Task completed!');
  };

  const handleDelete = () => {
    deleteTodo(todo.id);
    toast.success('Task deleted');
  };

  if (isEditing) {
    return <TodoForm todo={todo} onClose={() => setIsEditing(false)} />;
  }

  const isTaskOverdue = todo.dueDate && !todo.completed && isOverdue(todo.dueDate);

  return (
    <div
      className={cn(
        'group rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-all dark:border-gray-700 dark:bg-gray-800',
        isDragging && 'rotate-2 scale-105 shadow-lg',
        todo.completed && 'opacity-60'
      )}
    >
      <div className="flex items-start gap-3">
        {/* Drag Handle */}
        <button className="cursor-grab pt-1 text-gray-400 opacity-0 transition-opacity group-hover:opacity-100">
          <GripVertical className="h-5 w-5" />
        </button>

        {/* Checkbox */}
        <button
          onClick={handleToggle}
          className="mt-1 flex-shrink-0 rounded-md transition-colors hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          {todo.completed ? (
            <div className="flex h-5 w-5 items-center justify-center rounded-md bg-primary-600">
              <Check className="h-4 w-4 text-white" />
            </div>
          ) : (
            <Circle className="h-5 w-5 text-gray-400" />
          )}
        </button>

        {/* Content */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3
                className={cn(
                  'text-base font-medium text-gray-900 dark:text-gray-100',
                  todo.completed && 'line-through'
                )}
              >
                {todo.title}
              </h3>
              {todo.description && (
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  {todo.description}
                </p>
              )}

              {/* Metadata */}
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                {/* Priority */}
                <span
                  className={cn(
                    'rounded-full px-2 py-1 font-medium',
                    PRIORITY_COLORS[todo.priority]
                  )}
                >
                  {PRIORITY_LABELS[todo.priority]}
                </span>

                {/* Due Date */}
                {todo.dueDate && (
                  <span
                    className={cn(
                      'flex items-center gap-1',
                      isTaskOverdue && 'text-red-600 dark:text-red-400'
                    )}
                  >
                    {isTaskOverdue ? (
                      <AlertCircle className="h-3.5 w-3.5" />
                    ) : (
                      <Calendar className="h-3.5 w-3.5" />
                    )}
                    {formatDate(todo.dueDate)}
                    {isTaskOverdue && ' (Overdue)'}
                  </span>
                )}

                {/* Tags */}
                {todo.tags.length > 0 && (
                  <div className="flex items-center gap-1">
                    <Tag className="h-3.5 w-3.5" />
                    {todo.tags.join(', ')}
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                onClick={() => setIsEditing(true)}
                className="rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700 dark:hover:text-gray-300"
                title="Edit"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={handleDelete}
                className="rounded-md p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                title="Delete"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
