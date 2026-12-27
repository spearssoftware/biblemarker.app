export interface DocsNavItem {
  label: string;
  slug: string;
}

export interface DocsNavGroup {
  label: string;
  items: DocsNavItem[];
}

export const docsNav: DocsNavGroup[] = [
  {
    label: 'Start Here',
    items: [{ label: 'Getting Started', slug: 'getting-started' }],
  },
  {
    label: 'How-To Guides',
    items: [
      { label: 'Discover', slug: 'discover' },
      { label: 'Reading Plans', slug: 'reading-plans' },
      { label: 'Marking Key Words', slug: 'marking-keywords' },
      { label: 'Create a Study', slug: 'create-a-study' },
      { label: 'People, Places & Time', slug: 'people-places-time' },
      { label: 'Lists & Flow', slug: 'lists-and-flow' },
      { label: 'The Analyze Tab', slug: 'analyze' },
      { label: 'Study Tools', slug: 'study-tools' },
      { label: 'Export & Share (PDF)', slug: 'export-and-share' },
      { label: 'Accounts & Sync', slug: 'accounts-sync' },
      { label: 'Settings & Backups', slug: 'settings-and-backups' },
    ],
  },
  {
    label: 'Reference',
    items: [{ label: 'Keyboard Shortcuts', slug: 'keyboard-shortcuts' }],
  },
];
