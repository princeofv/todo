# 🎯 Local-Only Todo Application

A fast, privacy-first, offline-capable todo application built with Next.js 15+, TypeScript, and Tailwind CSS. All your data stays on your device—no backend, no authentication, no servers.

![Next.js](https://img.shields.io/badge/Next.js-15.1-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 📝 Todo Management
- ✅ Create, edit, and delete tasks
- ✅ Mark tasks as completed/pending
- ✅ Set priority levels (Low, Medium, High)
- ✅ Add due dates
- ✅ Tag/categorize tasks
- ✅ Drag & drop to reorder

### 🔍 Search & Filter
- ✅ Real-time search (debounced)
- ✅ Filter by status (All, Active, Completed)
- ✅ Filter by priority
- ✅ Filter by date (Today, This Week, Overdue)
- ✅ Filter by tags
- ✅ Sort by date, priority, or title

### 🎨 UI/UX
- ✅ Fully responsive design (mobile-first)
- ✅ Dark/light mode with system preference
- ✅ Toast notifications
- ✅ Loading skeletons
- ✅ Empty states
- ✅ Smooth animations
- ✅ Keyboard shortcuts (search with Ctrl/Cmd + K)

### 💾 Data Management
- ✅ LocalStorage persistence
- ✅ Export tasks as JSON
- ✅ Import tasks from JSON
- ✅ Bulk actions (mark all complete, delete completed)
- ✅ Versioned storage for future migrations

### ⚡ Performance
- ✅ 100% client-side rendering
- ✅ Optimistic UI updates
- ✅ Debounced search
- ✅ No hydration issues
- ✅ Fast page loads

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 15+ (App Router) |
| **Language** | TypeScript 5.7+ |
| **Styling** | Tailwind CSS 3.4+ |
| **State Management** | Zustand 5.0+ |
| **Forms** | React Hook Form 7+ |
| **Validation** | Zod 3+ |
| **Drag & Drop** | @hello-pangea/dnd |
| **Icons** | Lucide React |
| **Notifications** | Sonner |
| **Theme** | next-themes |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone or download this repository**

```bash
cd todo
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

### Export as Static Site

The app is configured for static export by default:

```bash
npm run build
```

The static files will be in the `out/` directory.

## 📁 Project Structure

```
todo/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles & Tailwind
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   ├── layout/            # Layout components
│   │   ├── Header.tsx     # Top header with search
│   │   └── Sidebar.tsx    # Left sidebar navigation
│   ├── providers/         # Context providers
│   │   └── ThemeProvider.tsx
│   ├── todo/              # Todo-specific components
│   │   ├── TodoContainer.tsx
│   │   ├── TodoForm.tsx
│   │   ├── TodoItem.tsx
│   │   ├── TodoList.tsx
│   │   └── TodoFilters.tsx
│   └── ui/                # Reusable UI components
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Textarea.tsx
│       ├── Select.tsx
│       ├── ThemeToggle.tsx
│       ├── EmptyState.tsx
│       └── LoadingSkeleton.tsx
├── lib/                   # Utilities
│   ├── constants.ts       # App constants
│   ├── storage.ts         # LocalStorage helpers
│   ├── utils.ts           # General utilities
│   └── validations.ts     # Zod schemas
├── store/
│   └── useTodoStore.ts    # Zustand store
├── public/                # Static assets
├── .env.example           # Environment variables example
├── next.config.ts         # Next.js configuration
├── tailwind.config.ts     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies
```

## 🎮 Usage Guide

### Creating a Task

1. Click the "Add Task" button
2. Fill in the form:
   - **Title** (required): Task name
   - **Description** (optional): Additional details
   - **Priority** (required): Low, Medium, or High
   - **Due Date** (optional): When the task is due
   - **Tags** (optional): Add tags for categorization
3. Click "Create Task"

### Editing a Task

- Click the pencil icon on any task
- Update the fields
- Click "Update Task"

### Completing a Task

- Click the circle checkbox next to the task
- Click again to mark as incomplete

### Searching Tasks

- Use the search bar at the top
- Or press `Ctrl+K` (Windows/Linux) or `Cmd+K` (Mac)
- Search works across title, description, and tags

### Filtering Tasks

Use the sidebar to filter by:
- **Status**: All, Active, Completed
- **Date**: Today, This Week, Overdue
- **Tags**: Click any tag to filter

Use the filter bar to:
- **Priority**: All, Low, Medium, High
- **Sort**: Created Date, Due Date, Priority, Title
- **Direction**: Ascending or Descending

### Reordering Tasks

- Click and drag the grip icon (⋮⋮) on any task
- Drop it in the desired position

### Bulk Actions

In the sidebar:
- **Export Tasks**: Download all tasks as JSON
- **Import Tasks**: Upload a JSON file to restore tasks
- **Delete Completed**: Remove all completed tasks

## 🔒 Privacy & Data

- **100% Local**: All data is stored in your browser's LocalStorage
- **No Tracking**: No analytics, no cookies, no tracking
- **No Backend**: No servers, no database, no API calls
- **Offline First**: Works completely offline
- **Export Anytime**: Download your data as JSON

### Data Storage

Tasks are stored in `localStorage` under the key `local-todo-app`. The storage format includes:

```json
{
  "version": 1,
  "data": [
    {
      "id": "uuid",
      "title": "Task title",
      "description": "Optional description",
      "completed": false,
      "priority": "medium",
      "dueDate": "2026-01-15",
      "tags": ["work", "urgent"],
      "createdAt": "2026-01-11T10:00:00.000Z",
      "order": 0
    }
  ]
}
```

## 🎨 Customization

### Theme Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
colors: {
  primary: {
    // Your custom colors
  }
}
```

### Adding New Features

The codebase is modular and easy to extend:

1. **Add new filters**: Update `useTodoStore.ts`
2. **Add new UI components**: Create in `components/ui/`
3. **Modify storage**: Update `lib/storage.ts`
4. **Change validation**: Edit `lib/validations.ts`

## 🐛 Troubleshooting

### Tasks not persisting?

- Check if localStorage is enabled in your browser
- Check browser storage quota (usually 5-10MB)
- Try clearing browser cache

### Dark mode not working?

- Check system preferences
- Try manually toggling the theme
- Clear localStorage and refresh

### Build errors?

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules
npm install

# Rebuild
npm run build
```

## 📈 Future Enhancements

Potential features for future versions:

- [ ] PWA support (offline installable app)
- [ ] Recurring tasks
- [ ] Subtasks/checklist items
- [ ] Task templates
- [ ] Multiple lists/projects
- [ ] Keyboard shortcuts panel
- [ ] Undo/redo functionality
- [ ] Task attachments (files/links)
- [ ] Calendar view
- [ ] Statistics dashboard
- [ ] Cloud sync (optional)

## 🤝 Contributing

This is an open-source project! Contributions are welcome.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see below:

```
MIT License

Copyright (c) 2026

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Zustand](https://github.com/pmndrs/zustand) - State Management
- [Lucide](https://lucide.dev/) - Beautiful Icons
- [Sonner](https://sonner.emilkowal.ski/) - Toast Notifications

## 📞 Support

Having issues? Here are some resources:

- 📖 [Next.js Documentation](https://nextjs.org/docs)
- 💬 [GitHub Issues](https://github.com/yourusername/local-todo-app/issues)
- 🌐 [Stack Overflow](https://stackoverflow.com/questions/tagged/nextjs)

---

**Made with ❤️ using Next.js 15**

⭐ If you find this helpful, please star the repository!
