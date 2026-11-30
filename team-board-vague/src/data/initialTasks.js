export const COLUMNS = [
  { id: 'backlog', title: 'Backlog', color: '#64748b' },
  { id: 'todo', title: 'To Do', color: '#3b82f6' },
  { id: 'in-progress', title: 'In Progress', color: '#f59e0b' },
  { id: 'done', title: 'Done', color: '#10b981' },
];

export const INITIAL_TASKS = [
  {
    id: 't-1',
    title: 'Design landing page wireframe',
    description: 'Draft initial Figma layout for the marketing page.',
    assignee: 'Alice',
    priority: 'High',
    tag: 'Design',
    status: 'todo',
    createdAt: '2026-11-25',
  },
  {
    id: 't-2',
    title: 'Set up CI/CD pipeline',
    description: 'Configure GitHub Actions for build and lint checks.',
    assignee: 'Bob',
    priority: 'Medium',
    tag: 'DevOps',
    status: 'in-progress',
    createdAt: '2026-11-26',
  },
  {
    id: 't-3',
    title: 'Write API authentication spec',
    description: 'Document JWT flow and refresh token rotation.',
    assignee: 'Charlie',
    priority: 'Low',
    tag: 'Backend',
    status: 'backlog',
    createdAt: '2026-11-27',
  },
  {
    id: 't-4',
    title: 'Initialize repository and README',
    description: 'Add project overview and local dev instructions.',
    assignee: 'Alice',
    priority: 'Low',
    tag: 'Docs',
    status: 'done',
    createdAt: '2026-11-24',
  },
];
