import { SERVICE_GROUPS, serviceHref } from '../velora/services';

export interface AdminSidebarItem {
  key: string;
  label: string;
  landingPath?: string;
  children?: AdminSidebarItem[];
}

export const ADMIN_SIDEBAR_MENU: AdminSidebarItem[] = [
  { key: 'home', label: 'Home', landingPath: '/' },
  {
    key: 'services-group',
    label: 'Services',
    children: SERVICE_GROUPS.map(group => ({
      key: `service-${group.legacyKey}`,
      label: group.title,
      landingPath: serviceHref(group, 'id'),
    })),
  },
  { key: 'portfolio', label: 'Portfolio', landingPath: '/portfolio' },
  { key: 'ai-builder', label: 'Brief Proyek', landingPath: '/ai-campaign-builder' },
  { key: 'blog', label: 'Blog', landingPath: '/blog' },
  { key: 'about', label: 'Tentang Kami', landingPath: '/tentang-kami' },
  { key: 'contact', label: 'Kontak', landingPath: '/kontak' },
  { key: 'media', label: 'Media Upload (Gambar & Video)' },
];

export function findSidebarItem(key: string): AdminSidebarItem | undefined {
  for (const item of ADMIN_SIDEBAR_MENU) {
    if (item.key === key) return item;
    if (item.children) {
      const found = item.children.find((c) => c.key === key);
      if (found) return found;
    }
  }
  return undefined;
}
