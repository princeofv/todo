# 🤝 Contributing Guide

Thank you for considering contributing to the Local Todo App! This guide will help you get started.

## 📋 Table of Contents

- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Project Structure](#project-structure)
- [Coding Standards](#coding-standards)
- [Making Changes](#making-changes)
- [Testing](#testing)
- [Submitting Changes](#submitting-changes)
- [Feature Requests](#feature-requests)

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- npm, yarn, or pnpm
- Git
- Code editor (VS Code recommended)

### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork locally:
```bash
git clone https://github.com/YOUR_USERNAME/local-todo-app.git
cd local-todo-app
```

3. Add upstream remote:
```bash
git remote add upstream https://github.com/ORIGINAL_OWNER/local-todo-app.git
```

## 💻 Development Setup

1. **Install dependencies**
```bash
npm install
```

2. **Start development server**
```bash
npm run dev
```

3. **Open browser**
```
http://localhost:3000
```

4. **Make changes and see them live!**

## 📁 Project Structure

```
todo/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   ├── layout/            # Layout components
│   ├── providers/         # Context providers
│   ├── todo/              # Todo-specific components
│   └── ui/                # Reusable UI components
├── lib/                   # Utility functions
│   ├── constants.ts       # App constants
│   ├── storage.ts         # LocalStorage helpers
│   ├── utils.ts           # General utilities
│   └── validations.ts     # Zod schemas
├── store/                 # Zustand store
│   └── useTodoStore.ts
└── public/                # Static assets
```

## 🎨 Coding Standards

### TypeScript

- **Use TypeScript** for all files
- **Define types** explicitly when not obvious
- **Avoid `any`** - use proper types
- **Use interfaces** for object shapes
- **Export types** that might be reused

Example:
```typescript
// ✅ Good
interface TodoItemProps {
  todo: Todo;
  isDragging?: boolean;
}

// ❌ Bad
function TodoItem(props: any) {
  // ...
}
```

### React Components

- **Use functional components**
- **Use hooks** for state and effects
- **Extract complex logic** into custom hooks
- **Keep components small** and focused
- **Use descriptive names**

Example:
```typescript
// ✅ Good
export function TodoItem({ todo, isDragging }: TodoItemProps) {
  const { toggleTodo, deleteTodo } = useTodoStore();
  // ...
}

// ❌ Bad
export default function Item(props) {
  // 500 lines of code
}
```

### Styling

- **Use Tailwind CSS** utility classes
- **Use the `cn()` utility** for conditional classes
- **Follow mobile-first** approach
- **Use design tokens** from tailwind.config.ts
- **Keep dark mode** in mind

Example:
```typescript
// ✅ Good
<div className={cn(
  "rounded-lg p-4",
  isDragging && "shadow-lg",
  todo.completed && "opacity-60"
)} />

// ❌ Bad
<div style={{ padding: '16px' }} />
```

### State Management

- **Use Zustand** for global state
- **Use local state** for component-specific state
- **Update store** through actions only
- **Don't mutate state** directly

Example:
```typescript
// ✅ Good
const { addTodo } = useTodoStore();
addTodo(newTodo);

// ❌ Bad
store.todos.push(newTodo);
```

## 🔧 Making Changes

### 1. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

### 2. Make Your Changes

- Write clean, readable code
- Follow existing patterns
- Add comments for complex logic
- Update documentation if needed

### 3. Test Your Changes

- Test in Chrome, Firefox, Safari
- Test on mobile (responsive)
- Test dark mode
- Test localStorage persistence
- Test all affected features

### 4. Commit Your Changes

Use clear, descriptive commit messages:

```bash
# ✅ Good
git commit -m "Add recurring tasks feature"
git commit -m "Fix drag and drop on mobile"
git commit -m "Update README with new features"

# ❌ Bad
git commit -m "update stuff"
git commit -m "fix"
```

## 🧪 Testing

While we don't have automated tests yet, manually test:

### Core Functionality
- [ ] Create a task
- [ ] Edit a task
- [ ] Delete a task
- [ ] Toggle completion
- [ ] Reorder tasks (drag & drop)

### Filters & Search
- [ ] Search works
- [ ] Status filter works
- [ ] Priority filter works
- [ ] Date filter works
- [ ] Tag filter works
- [ ] Sort works

### Data Management
- [ ] Export tasks
- [ ] Import tasks
- [ ] Delete completed tasks
- [ ] Data persists after refresh

### UI/UX
- [ ] Dark mode toggle works
- [ ] Responsive on mobile
- [ ] Keyboard shortcuts work
- [ ] Toast notifications appear
- [ ] Loading states show

## 📤 Submitting Changes

### 1. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 2. Create Pull Request

- Go to GitHub
- Click "New Pull Request"
- Select your branch
- Fill in the PR template:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tested on desktop
- [ ] Tested on mobile
- [ ] Tested dark mode
- [ ] Tested edge cases

## Screenshots
If applicable, add screenshots
```

### 3. Wait for Review

- Respond to feedback
- Make requested changes
- Keep discussion respectful

## 💡 Feature Requests

Have an idea? We'd love to hear it!

### Before Submitting

1. Check if it's already requested
2. Make sure it fits the project scope
3. Consider privacy implications

### How to Submit

Create an issue with:
- **Clear title**: "Feature: Add recurring tasks"
- **Use case**: Why is this needed?
- **Proposed solution**: How should it work?
- **Alternatives**: Other approaches considered

## 🎯 Good First Issues

New to the project? Look for:
- Documentation improvements
- UI/UX enhancements
- Bug fixes
- Component refactoring
- Accessibility improvements

## 📝 Code Review Process

### What We Look For

- **Functionality**: Does it work?
- **Code Quality**: Is it clean and readable?
- **Performance**: Is it efficient?
- **Accessibility**: Is it usable by everyone?
- **Mobile**: Does it work on mobile?
- **Dark Mode**: Does it look good in dark mode?
- **Documentation**: Is it documented?

### Review Timeline

- Small PRs: 1-2 days
- Medium PRs: 3-5 days
- Large PRs: 1 week

## 🐛 Bug Reports

Found a bug? Please report it!

### How to Report

Create an issue with:
- **Title**: Clear, concise description
- **Description**: What happened?
- **Expected**: What should happen?
- **Steps**: How to reproduce?
- **Environment**: Browser, OS, device
- **Screenshots**: If applicable

Example:
```markdown
**Bug**: Dark mode toggle doesn't persist

**Expected**: Theme choice should be saved

**Steps**:
1. Enable dark mode
2. Refresh page
3. Theme reverts to light

**Environment**: Chrome 120, Windows 11
```

## 🎨 Design Guidelines

### Color Palette
- Use existing Tailwind colors
- Maintain consistency
- Consider color blindness
- Test contrast ratios

### Typography
- Use Inter font (already configured)
- Follow existing size scale
- Maintain hierarchy
- Keep line heights readable

### Spacing
- Use Tailwind spacing scale
- Maintain consistent gaps
- Use responsive spacing
- Don't use arbitrary values unless necessary

## 🔒 Security & Privacy

Remember, this is a **local-only app**:

- ✅ No backend code
- ✅ No API calls to external services
- ✅ No tracking or analytics
- ✅ No user accounts
- ✅ No cloud sync (unless explicitly opted-in)

If adding features:
- Keep data local by default
- Respect user privacy
- No telemetry without consent
- No external dependencies for core features

## 📚 Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Zustand Docs](https://github.com/pmndrs/zustand)

### Tools
- [React DevTools](https://react.dev/learn/react-developer-tools)
- [TypeScript Playground](https://www.typescriptlang.org/play)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)

## 🤝 Community Guidelines

### Be Respectful
- Treat everyone with respect
- Be patient with newcomers
- Provide constructive feedback
- Celebrate contributions

### Be Professional
- Stay on topic
- Use clear communication
- Respond in a timely manner
- Follow code of conduct

## 💬 Getting Help

Need help? Here's how:

1. **Documentation**: Check README and guides
2. **Issues**: Search existing issues
3. **Discussions**: Start a discussion on GitHub
4. **Code**: Read the source code

## 🙏 Thank You!

Every contribution matters:
- 🐛 Bug reports
- 💡 Feature ideas
- 📝 Documentation
- 🎨 Design improvements
- 💻 Code contributions

Together we make this better! 🚀

---

**Happy Contributing! 🎉**
