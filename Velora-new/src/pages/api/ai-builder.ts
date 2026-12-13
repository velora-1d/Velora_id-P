import type { APIRoute } from 'astro';
import { dbQuery } from '../../lib/db/pool';

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const businessName = typeof body.business_name === 'string' ? body.business_name.trim() : '';
    const industry = typeof body.industry === 'string' ? body.industry.trim() : '';
    const budgetRange = typeof body.budget_range === 'string' ? body.budget_range.trim() : '';
    const goal = typeof body.goal === 'string' ? body.goal.trim() : '';
    const socialUrl = typeof body.social_url === 'string' ? body.social_url.trim() : '';

    if (!businessName) {
      return new Response(JSON.stringify({ error: 'Nama bisnis wajib diisi.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const recommendation = {
      recommendedService:
        goal.toLowerCase().includes('ads') || goal.toLowerCase().includes('iklan')
          ? 'Digital Campaign: Meta & Google Ads'
          : 'Jasa Kelola Sosial Media',
      timeline: '3 bulan fase awal (audit, kalender konten, produksi & optimasi)',
      budgetSplit: {
        contentProduction: '45%',
        paidAds: '40%',
        kolAndReporting: '15%',
      },
    };

    const res = await dbQuery<{ id: number }>(
      `INSERT INTO ai_campaign_leads (business_name, industry, budget_range, goal, social_url, recommendation_json)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb)
       RETURNING id`,
      [businessName, industry, budgetRange, goal, socialUrl, JSON.stringify(recommendation)],
    );

    return new Response(
      JSON.stringify({ ok: true, id: res.rows[0].id, recommendation }),
      { status: 201, headers: { 'Content-Type': 'application/json' } },
    );
  } catch (err) {
    console.error('[api/ai-builder]', err);
    return new Response(JSON.stringify({ error: 'Gagal memproses draft strategi.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
