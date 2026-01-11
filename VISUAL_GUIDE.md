# 🎨 Visual Guide

A complete visual guide to the Local Todo App interface.

## 📱 App Layout

```
┌─────────────────────────────────────────────────────────┐
│  [Logo] Local Todo                    [Search] [🌙]     │  <- Header
├──────────┬──────────────────────────────────────────────┤
│          │  My Tasks                                    │
│ Overview │  [Total] [Active] [Completed] [Overdue]     │  <- Stats
│ [📋] All │                                              │
│ [○] Act. │  [Priority ▾] [Sort ▾] [⬆] [Clear] [+ Add] │  <- Filters
│ [✓] Comp │                                              │
│          │  ┌────────────────────────────────────────┐ │
│ Due Date │  │ [⋮⋮] [○] Buy groceries         [✏][🗑] │ │
│ [📅] Tod │  │      High Priority • Today • #urgent   │ │  <- Task Item
│ [⏰] Week│  └────────────────────────────────────────┘ │
│ [!] Over │                                              │
│          │  ┌────────────────────────────────────────┐ │
│ Tags     │  │ [⋮⋮] [✓] Finish project        [✏][🗑] │ │
│ #urgent  │  │      Medium • Jan 15 • #work           │ │
│ #work    │  └────────────────────────────────────────┘ │
│          │                                              │
│ Actions  │                                              │
│ [↓] Exp. │                                              │
│ [↑] Imp. │                                              │
│ [🗑] Del │                                              │
└──────────┴──────────────────────────────────────────────┘
   Sidebar         Main Content Area
```

## 🎯 Component Breakdown

### 1. Header (Top Bar)

```
┌─────────────────────────────────────────────────┐
│ [Logo] Local Todo    [🔍 Search...]    [🌙]     │
└─────────────────────────────────────────────────┘
   Brand Logo          Search Bar       Theme Toggle
```

**Features:**
- Logo/brand on left
- Search bar in center (Ctrl/Cmd + K)
- Theme toggle on right (sun/moon icon)

### 2. Sidebar (Left Navigation)

```
┌────────────────┐
│ Overview       │
│ [📋] All (25)  │ <- All tasks
│ [○] Active(15) │ <- Incomplete
│ [✓] Done (10)  │ <- Complete
│                │
│ Due Date       │
│ [📅] Today     │
│ [⏰] This Week │
│ [!] Overdue    │
│                │
│ Tags           │
│ #urgent        │
│ #work          │
│ #personal      │
│                │
│ Actions        │
│ [↓] Export     │
│ [↑] Import     │
│ [🗑] Delete    │
└────────────────┘
```

**Sections:**
1. **Overview** - Quick status filters
2. **Due Date** - Time-based filters
3. **Tags** - Category filters
4. **Actions** - Data management

### 3. Statistics Cards

```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ Total Tasks  │   Active     │  Completed   │   Overdue    │
│     25       │     15       │      10      │      3       │
│    [📊]     │    [○]       │    [✓]       │    [!]       │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

**Metrics:**
- Total task count
- Active (incomplete) tasks
- Completed tasks
- Overdue tasks

### 4. Filter Controls

```
┌─────────────────────────────────────────────────────────┐
│ [All Priorities ▾] [Sort by Created ▾] [⬆] [Clear] [+ Add Task] │
└─────────────────────────────────────────────────────────┘
   Priority Filter   Sort Options      Dir.  Clear   New Task
```

**Controls:**
- Priority dropdown (All, Low, Medium, High)
- Sort dropdown (Created, Due Date, Priority, Title)
- Sort direction (Ascending/Descending)
- Clear filters button
- Add task button

### 5. Task Item

```
┌────────────────────────────────────────────────────────┐
│ [⋮⋮] [○] Buy groceries                      [✏] [🗑]   │
│          Description: Get milk, eggs, bread            │
│          [HIGH] [📅 Today] [#urgent] [#personal]       │
└────────────────────────────────────────────────────────┘
 Drag  Check    Title                          Edit Delete
       box                                     Actions
```

**Elements:**
- Drag handle (⋮⋮) - for reordering
- Checkbox (○/✓) - toggle completion
- Title - task name
- Description - additional details
- Priority badge - color-coded
- Due date - with icon
- Tags - clickable categories
- Action buttons - edit/delete (on hover)

### 6. Task Form (Create/Edit)

```
┌─────────────────────────────────────────────┐
│ Create New Task                      [×]    │ <- Header
├─────────────────────────────────────────────┤
│ Title *                                     │
│ [____________________________________]      │ <- Input
│                                             │
│ Description                                 │
│ [____________________________________]      │ <- Textarea
│ [____________________________________]      │
│                                             │
│ Priority *          Due Date                │
│ [Medium ▾]          [2026-01-15]            │ <- Select/Date
│                                             │
│ Tags                                        │
│ [______________] [+]                        │ <- Tag input
│ [urgent] [work] [personal]                  │ <- Tag chips
│                                             │
│              [Cancel] [Create Task]         │ <- Actions
└─────────────────────────────────────────────┘
```

**Fields:**
- Title (required, text input)
- Description (optional, textarea)
- Priority (required, dropdown)
- Due Date (optional, date picker)
- Tags (optional, multi-add)

### 7. Empty State

```
┌─────────────────────────────────────────────┐
│                                             │
│              [📋]                           │
│         No tasks found                      │
│  Get started by creating your first task    │
│                                             │
└─────────────────────────────────────────────┘
```

### 8. Loading State

```
┌─────────────────────────────────────────────┐
│ [▓▓▓▓░░░░░░] [▓▓▓▓▓▓░░░░░]                 │
│ [▓▓░░░░░░░░] [▓▓▓░░░░░░░░]                 │
├─────────────────────────────────────────────┤
│ [▓▓▓▓░░░░░░] [▓▓▓▓▓▓░░░░░]                 │
│ [▓▓░░░░░░░░] [▓▓▓░░░░░░░░]                 │
└─────────────────────────────────────────────┘
```

## 🎨 Color Scheme

### Light Mode

```
Background:  White (#FFFFFF)
Text:        Dark Gray (#1F2937)
Border:      Light Gray (#E5E7EB)
Primary:     Blue (#0EA5E9)
```

**Priority Colors:**
- 🔴 High: Red (#EF4444)
- 🟡 Medium: Yellow (#F59E0B)
- 🔵 Low: Blue (#3B82F6)

### Dark Mode

```
Background:  Dark Gray (#1F2937)
Text:        Light Gray (#F9FAFB)
Border:      Dark Border (#374151)
Primary:     Lighter Blue (#38BDF8)
```

**Priority Colors:**
- 🔴 High: Lighter Red
- 🟡 Medium: Lighter Yellow
- 🔵 Low: Lighter Blue

## 📱 Mobile Layout

```
┌──────────────────┐
│  [☰] [Search] [🌙]│  <- Header
├──────────────────┤
│ [Stats Grid]     │  <- 2x2 Grid
├──────────────────┤
│ [Filters]        │  <- Horizontal
├──────────────────┤
│ ┌──────────────┐ │
│ │ Task 1       │ │
│ └──────────────┘ │
│ ┌──────────────┐ │
│ │ Task 2       │ │
│ └──────────────┘ │
│ ┌──────────────┐ │
│ │ Task 3       │ │
│ └──────────────┘ │
└──────────────────┘
```

**Changes:**
- Hamburger menu (☰) for sidebar
- Stats in 2x2 grid
- Filters in horizontal scroll
- Full-width tasks
- Bottom navigation (optional)

## 🎯 Interactive States

### Button States

```
Default:   [Create Task]
Hover:     [Create Task] (darker)
Active:    [Create Task] (pressed)
Disabled:  [Create Task] (grayed)
```

### Task States

```
Normal:     Full opacity, no strikethrough
Completed:  60% opacity, strikethrough
Overdue:    Red date badge
Dragging:   Slight rotation, shadow
```

### Input States

```
Default:    Gray border
Focus:      Blue border + ring
Error:      Red border + message
Disabled:   Gray background
```

## 🎨 Typography

### Font Sizes

```
Heading 1:  32px (2xl) - Page titles
Heading 2:  24px (xl)  - Section titles
Heading 3:  20px (lg)  - Card titles
Body:       16px (base)- Main text
Small:      14px (sm)  - Meta info
Tiny:       12px (xs)  - Labels
```

### Font Weights

```
Bold:       700 - Headings
Semibold:   600 - Subheadings
Medium:     500 - Buttons
Regular:    400 - Body text
```

## 🎭 Animations

### Transitions

```
Fade In:    opacity 0 → 1 (200ms)
Slide In:   translateY(-10px) → 0 (200ms)
Scale:      scale(1) → 1.05 (150ms hover)
Rotate:     rotate(0) → 2deg (drag)
```

### Hover Effects

```
Buttons:    Background color darkens
Tasks:      Show action buttons
Sidebar:    Background highlight
Links:      Underline appears
```

## 🖼️ Visual Hierarchy

### Primary Elements (Most Important)
1. Task titles
2. Add Task button
3. Search bar
4. Statistics

### Secondary Elements
5. Task descriptions
6. Filter controls
7. Sidebar navigation

### Tertiary Elements
8. Meta info (dates, tags)
9. Action buttons (on hover)
10. Empty states

## 📐 Spacing & Rhythm

### Container Padding
```
Mobile:     16px (p-4)
Tablet:     24px (p-6)
Desktop:    32px (p-8)
```

### Component Spacing
```
Between cards:      12px (gap-3)
Between sections:   24px (gap-6)
Form fields:        16px (space-y-4)
```

### Border Radius
```
Buttons:    8px (rounded-lg)
Cards:      8px (rounded-lg)
Tags:       999px (rounded-full)
Inputs:     8px (rounded-lg)
```

## 🎨 Icons

### Lucide React Icons Used

```
CheckSquare    - Logo, tasks
Circle         - Unchecked task
CheckCircle2   - Completed task
Calendar       - Due dates
Clock          - This week
AlertCircle    - Overdue
Tag            - Tags
Search         - Search
Plus           - Add new
Pencil         - Edit
Trash2         - Delete
GripVertical   - Drag handle
Download       - Export
Upload         - Import
Sun            - Light mode
Moon           - Dark mode
SortAsc        - Sort ascending
SortDesc       - Sort descending
TrendingUp     - Statistics
X              - Close
```

## 🎯 Accessibility Features

### Visual
- High contrast ratios
- Color-blind friendly
- Focus indicators
- Large touch targets

### Keyboard
- Tab navigation
- Arrow key support
- Enter to submit
- Escape to close

### Screen Readers
- ARIA labels
- Semantic HTML
- Alt text for icons
- Status announcements

---

**This visual guide helps understand the interface design! 🎨**

For implementation details, see the component files in `components/` directory.
