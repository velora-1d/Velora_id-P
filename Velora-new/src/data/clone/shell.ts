export type Lang = 'id' | 'en';

export interface ServiceNavItem {
  id: string;
  href: string;
  title: string;
  subtitle: string;
}

export interface ShellCopy {
  navAriaLabel: string;
  homeLabel: string;
  homeHref: string;
  servicesLabel: string;
  navLinks: Array<{ label: string; href: string }>;
  services: ServiceNavItem[];
  langSwitch: {
    label: string;
    href: string;
    hrefLang: Lang;
    ariaLabel: string;
  };
  whatsapp: {
    label: string;
    href: string;
    ariaLabel: string;
  };
  login: {
    label: string;
    href: string;
  };
  mobileMenu: {
    openLabel: string;
    closeLabel: string;
  };
  footer: {
    brandDescription: string;
    servicesHeading: string;
    servicesLinks: Array<{ label: string; href: string }>;
    companyHeading: string;
    companyLinks: Array<{ label: string; href: string }>;
    contactHeading: string;
    address: string;
    addressHref: string;
    phone: string;
    phoneHref: string;
    email: string;
    emailHref: string;
    ecosystemPrompt: string;
    ecosystemCta: string;
    ecosystemHref: string;
    copyright: string;
  };
}

export const SHELL_DATA: Record<Lang, ShellCopy> = {
  id: {
    navAriaLabel: 'Navigasi utama',
    homeLabel: 'Home',
    homeHref: '/',
    servicesLabel: 'Services',
    navLinks: [
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'KOL Join', href: '/kol-join' },
      { label: 'AI Builder', href: '/ai-campaign-builder' },
      { label: 'Blog', href: '/blog' },
    ],
    services: [
      {
        id: 'social-media',
        href: '/jasa-kelola-sosial-media',
        title: 'Jasa Kelola Sosial Media',
        subtitle: 'Instagram, TikTok, LinkedIn',
      },
      {
        id: 'instagram',
        href: '/jasa-kelola-instagram',
        title: 'Jasa Kelola Instagram',
        subtitle: 'Feed, Reels, Story',
      },
      {
        id: 'digital-campaign',
        href: '/digital-campaign-agency',
        title: 'Digital Campaign',
        subtitle: 'Meta Ads & Google Ads',
      },
      {
        id: 'tiktok-shop',
        href: '/jasa-tiktok-shop',
        title: 'TikTok Shop & Live Shopping',
        subtitle: 'Toko, affiliate, live',
      },
      {
        id: 'kol',
        href: '/agency-konten-kreator',
        title: 'Agency Konten Kreator & KOL',
        subtitle: 'Influencer dan UGC',
      },
      {
        id: 'creative-agency',
        href: '/creative-agency-jakarta',
        title: 'Creative Agency Jakarta',
        subtitle: 'Brand, konten, video, desain',
      },
      {
        id: 'corporate-training',
        href: '/corporate-training-digital-marketing',
        title: 'Corporate Training Digital Marketing',
        subtitle: 'Workshop untuk tim internal',
      },
    ],
    langSwitch: {
      label: 'ID',
      href: '/en',
      hrefLang: 'en',
      ariaLabel: 'Switch to English',
    },
    whatsapp: {
      label: 'WhatsApp',
      href: 'https://wa.me/6285117776596?text=Halo%20Velora%20ID%2C%20saya%20mau%20konsultasi',
      ariaLabel: 'WhatsApp Velora ID',
    },
    login: {
      label: 'Masuk',
      href: '/admin/login',
    },
    mobileMenu: {
      openLabel: 'Buka menu',
      closeLabel: 'Tutup menu',
    },
    footer: {
      brandDescription:
        'Bespoke Software Engineering & Digital Studio di Bandung untuk Web App, Mobile Flutter, Sistem Pesantren, & Billing ISP. Sejak 2023.',
      servicesHeading: 'Layanan',
      servicesLinks: [
        { label: 'Jasa Kelola Sosial Media', href: '/jasa-kelola-sosial-media' },
        { label: 'Jasa Kelola Instagram', href: '/jasa-kelola-instagram' },
        { label: 'Digital Campaign: Meta & Google Ads', href: '/digital-campaign-agency' },
        { label: 'TikTok Shop & Live Shopping', href: '/jasa-tiktok-shop' },
        { label: 'Agency Konten Kreator & KOL', href: '/agency-konten-kreator' },
        { label: 'Corporate Training Digital Marketing', href: '/corporate-training-digital-marketing' },
      ],
      companyHeading: 'Perusahaan',
      companyLinks: [
        { label: 'Tentang Kami', href: '/tentang-kami' },
        { label: 'Portfolio', href: '/portfolio' },
        { label: 'Blog', href: '/blog' },
        { label: 'Creative Agency Jakarta', href: '/creative-agency-jakarta' },
        { label: 'AI Campaign Builder', href: '/ai-campaign-builder' },
        { label: 'KOL Join', href: '/kol-join' },
        { label: 'Kontak', href: '/kontak' },
      ],
      contactHeading: 'Kontak',
      address: 'Pasirjambu, Kabupaten Bandung, Jawa Barat',
      addressHref:
        'https://www.google.com/maps/search/?api=1&query=Pasirjambu%2C%20Kabupaten%20Bandung%2C%20Jawa%20Barat',
      phone: '+62 851-1777-6596',
      phoneHref: 'tel:+6285117776596',
      email: 'halo@velora.id',
      emailHref: 'mailto:halo@velora.id',
      ecosystemPrompt: 'Butuh solusi sistem informasi & rekayasa web presisi untuk lembaga atau bisnis Anda?',
      ecosystemCta: 'Konsultasi via WhatsApp →',
      ecosystemHref: 'https://wa.me/6285117776596',
      copyright: '© 2026 Velora ID (PT Velora Teknologi Digital). All rights reserved.',
    },
  },
  en: {
    navAriaLabel: 'Main navigation',
    homeLabel: 'Home',
    homeHref: '/en',
    servicesLabel: 'Services',
    navLinks: [
      { label: 'Portfolio', href: '/en/portfolio' },
      { label: 'KOL Join', href: '/en/kol-join' },
      { label: 'AI Builder', href: '/en/ai-campaign-builder' },
      { label: 'Blog', href: '/en/blog' },
    ],
    services: [
      {
        id: 'social-media',
        href: '/en/social-media-management',
        title: 'Social Media Management',
        subtitle: 'Instagram, TikTok, LinkedIn',
      },
      {
        id: 'instagram',
        href: '/en/instagram-management',
        title: 'Instagram Management',
        subtitle: 'Feed, Reels, Story',
      },
      {
        id: 'digital-campaign',
        href: '/en/digital-campaign-agency',
        title: 'Digital Campaigns',
        subtitle: 'Meta Ads & Google Ads',
      },
      {
        id: 'tiktok-shop',
        href: '/en/tiktok-shop-agency',
        title: 'TikTok Shop & Live Shopping',
        subtitle: 'Shop, affiliates, live',
      },
      {
        id: 'kol',
        href: '/en/content-creator-agency',
        title: 'Content Creator & KOL Agency',
        subtitle: 'Influencers and UGC',
      },
      {
        id: 'creative-agency',
        href: '/en/creative-agency-jakarta',
        title: 'Creative Agency Jakarta',
        subtitle: 'Brand, content, video, design',
      },
      {
        id: 'corporate-training',
        href: '/en/corporate-digital-marketing-training',
        title: 'Corporate Digital Marketing Training',
        subtitle: 'Workshops for in-house teams',
      },
    ],
    langSwitch: {
      label: 'EN',
      href: '/',
      hrefLang: 'id',
      ariaLabel: 'Ganti ke Bahasa Indonesia',
    },
    whatsapp: {
      label: 'WhatsApp',
      href: 'https://wa.me/6285117776596?text=Hello%20Velora%20ID%2C%20I%20would%20like%20to%20consult',
      ariaLabel: 'WhatsApp Velora ID',
    },
    login: {
      label: 'Login',
      href: '/admin/login',
    },
    mobileMenu: {
      openLabel: 'Open menu',
      closeLabel: 'Close menu',
    },
    footer: {
      brandDescription:
        'Bespoke Software Engineering & Digital Studio in Bandung for Web Apps, Flutter Mobile, School/Pesantren ERP, and ISP Billing. Since 2023.',
      servicesHeading: 'Services',
      servicesLinks: [
        { label: 'Social Media Management', href: '/en/social-media-management' },
        { label: 'Instagram Management', href: '/en/instagram-management' },
        { label: 'Digital Campaigns: Meta & Google Ads', href: '/en/digital-campaign-agency' },
        { label: 'TikTok Shop & Live Shopping', href: '/en/tiktok-shop-agency' },
        { label: 'Content Creator & KOL Agency', href: '/en/content-creator-agency' },
        { label: 'Corporate Digital Marketing Training', href: '/en/corporate-digital-marketing-training' },
      ],
      companyHeading: 'Company',
      companyLinks: [
        { label: 'About Us', href: '/en/about-us' },
        { label: 'Portfolio', href: '/en/portfolio' },
        { label: 'Blog', href: '/en/blog' },
        { label: 'Creative Agency Jakarta', href: '/en/creative-agency-jakarta' },
        { label: 'AI Campaign Builder', href: '/en/ai-campaign-builder' },
        { label: 'KOL Join', href: '/en/kol-join' },
        { label: 'Contact', href: '/en/contact' },
      ],
      contactHeading: 'Contact',
      address: 'Pasirjambu, Bandung Regency, West Java, Indonesia',
      addressHref:
        'https://www.google.com/maps/search/?api=1&query=Pasirjambu%2C%20Kabupaten%20Bandung%2C%20Jawa%20Barat',
      phone: '+62 851-1777-6596',
      phoneHref: 'tel:+6285117776596',
      email: 'halo@velora.id',
      emailHref: 'mailto:halo@velora.id',
      ecosystemPrompt: 'Need precision software engineering for your enterprise or institution?',
      ecosystemCta: 'Chat via WhatsApp →',
      ecosystemHref: 'https://wa.me/6285117776596',
      copyright: '© 2026 Velora ID (PT Velora Teknologi Digital). All rights reserved.',
    },
  },
};
