import type { Lang, ServiceNavItem } from '../clone/shell';

export const SERVICE_GROUPS = [
  { key: 'deploy-domain-server', legacyKey: 'social-media', title: 'Deploy, Domain & Server', enTitle: 'Deployment, Domains & Servers', subtitle: 'VPS, demo, SSL, maintenance', enSubtitle: 'VPS, demos, SSL, maintenance', enSlug: 'deploy-domain-server', template: 'jasa-kelola-sosial-media', enTemplate: 'social-media-management', members: ['Deploy & Setup VPS', 'Website Demo & Presentasi', 'Domain Custom & SSL', 'Maintenance & Troubleshooting'] },
  { key: 'website-company-profile', legacyKey: 'instagram', title: 'Website Company Profile', enTitle: 'Company Profile Websites', subtitle: 'Company profile & landing page', enSubtitle: 'Company profiles & landing pages', enSlug: 'company-profile-websites', template: 'jasa-kelola-instagram', enTemplate: 'instagram-management', members: ['Company Profile Premium', 'High-Converting Landing Page'] },
  { key: 'dashboard-cms-integrasi', legacyKey: 'digital-campaign', title: 'Dashboard CMS & Integrasi', enTitle: 'Dashboards, CMS & Integration', subtitle: 'Admin, formulir & data', enSubtitle: 'Administration, forms & data', enSlug: 'dashboard-cms-integration', template: 'digital-campaign-agency', enTemplate: 'digital-campaign-agency', members: ['Dashboard Admin & CMS', 'Integrasi Formulir & Data'] },
  { key: 'bendahara-payment', legacyKey: 'tiktok-shop', title: 'Bendahara SPP & Payment', enTitle: 'School Fees & Payments', subtitle: 'Tagihan & payment gateway', enSubtitle: 'Billing & payment gateways', enSlug: 'school-fees-payments', template: 'jasa-tiktok-shop', enTemplate: 'tiktok-shop-agency', members: ['Sistem Bendahara & SPP', 'Integrasi Payment Gateway'] },
  { key: 'sekretariat-santri', legacyKey: 'kol', title: 'Sekretariat & Santri', enTitle: 'Student Administration', subtitle: 'Data, kartu & berkas digital', enSubtitle: 'Student records, cards & documents', enSlug: 'student-administration', template: 'agency-konten-kreator', enTemplate: 'content-creator-agency', members: ['Sistem Sekretariat & Santri'] },
  { key: 'akademik-terpadu', legacyKey: 'creative-agency', title: 'Akademik & Sistem Terpadu', enTitle: 'Academic Management', subtitle: 'E-Rapor & sistem all-in-one', enSubtitle: 'Report cards & integrated systems', enSlug: 'academic-management', template: 'creative-agency-jakarta', enTemplate: 'creative-agency-jakarta', members: ['Sistem Pendidikan & E-Rapor', 'Sistem Terpadu (All-in-One)'] },
  { key: 'otomasi-seo-audit', legacyKey: 'corporate-training', title: 'Otomasi, SEO & Audit', enTitle: 'Automation, SEO & Audits', subtitle: 'WhatsApp, SEO & performa', enSubtitle: 'WhatsApp, SEO & performance', enSlug: 'automation-seo-audit', template: 'corporate-training-digital-marketing', enTemplate: 'corporate-digital-marketing-training', members: ['WhatsApp Bot & Notifikasi', 'Teknis SEO & Schema.org', 'Audit Performa & Keamanan'] },
];

export function serviceHref(group: typeof SERVICE_GROUPS[number], lang: Lang): string {
  return lang === 'en' ? `/en/services/${group.enSlug}` : `/layanan/${group.key}`;
}
export function getServiceNavigation(lang: Lang): ServiceNavItem[] {
  return SERVICE_GROUPS.map(group => ({ id: group.key, href: serviceHref(group, lang), title: lang === 'en' ? group.enTitle : group.title, subtitle: lang === 'en' ? group.enSubtitle : group.subtitle }));
}
