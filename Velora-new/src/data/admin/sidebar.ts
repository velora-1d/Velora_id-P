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
    children: [
      {
        key: 'service-social-media',
        label: 'Jasa Kelola Sosial Media',
        landingPath: '/jasa-kelola-sosial-media',
      },
      {
        key: 'service-instagram',
        label: 'Jasa Kelola Instagram',
        landingPath: '/jasa-kelola-instagram',
      },
      {
        key: 'service-digital-campaign',
        label: 'Digital Campaign',
        landingPath: '/digital-campaign-agency',
      },
      {
        key: 'service-tiktok-shop',
        label: 'TikTok Shop & Live Shopping',
        landingPath: '/jasa-tiktok-shop',
      },
      {
        key: 'service-kol',
        label: 'Agency Konten Kreator & KOL',
        landingPath: '/agency-konten-kreator',
      },
      {
        key: 'service-creative-agency',
        label: 'Creative Agency Jakarta',
        landingPath: '/creative-agency-jakarta',
      },
      {
        key: 'service-corporate-training',
        label: 'Corporate Training',
        landingPath: '/corporate-training-digital-marketing',
      },
    ],
  },
  { key: 'portfolio', label: 'Portfolio', landingPath: '/portfolio' },
  { key: 'kol-join', label: 'KOL Join', landingPath: '/kol-join' },
  { key: 'ai-builder', label: 'AI Builder', landingPath: '/ai-campaign-builder' },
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
