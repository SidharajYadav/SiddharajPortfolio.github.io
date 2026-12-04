export interface NavItem {
  id: string;
  label: string;
}

/** Order matches the page: the work leads, who I am follows. */
export const NAV_ITEMS: NavItem[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'ai', label: 'AI Lab' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'github', label: 'GitHub' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];
