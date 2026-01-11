'use client';

import { CheckSquare } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-4 rounded-full bg-gray-100 p-6 dark:bg-gray-800">
        <CheckSquare className="h-12 w-12 text-gray-400" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-gray-100">
        No tasks found
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        Get started by creating your first task
      </p>
    </div>
  );
}
