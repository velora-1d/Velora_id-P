export function initInteractivePages(): void {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';

  wireTablists();
  wireVideoMuteButtons();

  if (path === '/kol-join' || path === '/en/kol-join') {
    wireKolJoinForm(path.startsWith('/en') ? 'en' : 'id');
  }

  if (path === '/ai-campaign-builder' || path === '/en/ai-campaign-builder') {
    wireAiPresetButtons();
    wireAiBuilderForm(path.startsWith('/en') ? 'en' : 'id');
  }

  if (path === '/portfolio' || path === '/en/portfolio') {
    wirePortfolioPage(path.startsWith('/en') ? 'en' : 'id');
  }

  if (path === '/blog' || path === '/en/blog') {
    wireBlogPage();
  }
}

function wireTablists(): void {
  const tablists = Array.from(document.querySelectorAll<HTMLElement>('main [role="tablist"]'));
  for (const tablist of tablists) {
    if (tablist.dataset.bound === 'true') continue;
    tablist.dataset.bound = 'true';

    const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    if (tabs.length === 0) continue;

    const initialActive = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
    const initialInactive = tabs.find((t) => t !== initialActive);
    const activeClass = initialActive.className;
    const inactiveClass = initialInactive?.className || activeClass;

    const activate = (target: HTMLButtonElement) => {
      const targetPanelId = target.getAttribute('aria-controls');
      tabs.forEach((tab) => {
        const isActive = tab === target;
        tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
        tab.className = isActive ? activeClass : inactiveClass;
        const panelId = tab.getAttribute('aria-controls');
        if (panelId) {
          const panel = document.getElementById(panelId);
          if (panel) panel.hidden = panelId !== targetPanelId;
        }
      });
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          const next = tabs[(idx + 1) % tabs.length];
          next.focus();
          activate(next);
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          prev.focus();
          activate(prev);
        }
      });
    });
  }
}

function wireVideoMuteButtons(): void {
  const buttons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('main button[aria-label*="suara" i], main button[aria-label*="sound" i], main button[aria-label*="mute" i]'),
  );
  for (const btn of buttons) {
    if (btn.dataset.bound === 'true') continue;
    const video = btn.closest('div, figure, article, section')?.querySelector<HTMLVideoElement>('video');
    if (!video) continue;
    btn.dataset.bound = 'true';
    btn.setAttribute('aria-pressed', video.muted ? 'false' : 'true');
    btn.addEventListener('click', () => {
      video.muted = !video.muted;
      if (!video.muted && video.paused) {
        void video.play().catch(() => undefined);
      }
      btn.setAttribute('aria-pressed', video.muted ? 'false' : 'true');
    });
  }
}

function wireAiPresetButtons(): void {
  const form = document.querySelector<HTMLFormElement>('main form');
  const needs = form?.querySelector<HTMLTextAreaElement>('textarea[name="needs"]');
  if (!form || !needs) return;
  const pills = Array.from(form.querySelectorAll<HTMLButtonElement>('button[type="button"]'));
  for (const pill of pills) {
    if (pill.dataset.bound === 'true') continue;
    pill.dataset.bound = 'true';
    pill.addEventListener('click', () => {
      const text = (pill.textContent || '').trim();
      if (!text) return;
      needs.value = needs.value.trim() ? `${needs.value.trim()}, ${text}` : text;
      needs.focus();
    });
  }
}

function showFormAlert(form: HTMLFormElement, message: string, isError: boolean): void {
  let box = form.querySelector<HTMLElement>('[data-form-status]');
  if (!box) {
    box = document.createElement('div');
    box.dataset.formStatus = 'true';
    box.setAttribute('role', 'alert');
    box.className = 'mt-4 rounded-2xl border px-4 py-3 text-sm font-medium';
    form.appendChild(box);
  }
  box.textContent = message;
  box.style.borderColor = isError ? 'rgba(220, 38, 38, 0.35)' : 'rgba(16, 185, 129, 0.35)';
  box.style.backgroundColor = isError ? 'rgba(254, 242, 242, 0.95)' : 'rgba(236, 253, 245, 0.95)';
  box.style.color = isError ? '#991b1b' : '#065f46';
}

function wireKolJoinForm(lang: 'id' | 'en'): void {
  const form = document.querySelector<HTMLFormElement>('main form');
  if (!form || form.dataset.bound === 'true') return;
  form.dataset.bound = 'true';

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const originalText = submitBtn?.textContent || '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = lang === 'en' ? 'Submitting...' : 'Mengirim...';
    }

    try {
      const fd = new FormData(form);
      const igUser = String(fd.get('instagram_username') || '').trim();
      const ttUser = String(fd.get('tiktok_username') || '').trim();
      const igFollowers = parseInt(String(fd.get('instagram_followers') || '0').replace(/[^\d]/g, ''), 10) || 0;
      const ttFollowers = parseInt(String(fd.get('tiktok_followers') || '0').replace(/[^\d]/g, ''), 10) || 0;
      const platform = ttUser && !igUser ? 'tiktok' : 'instagram';
      const handle = (platform === 'tiktok' ? ttUser : igUser) || ttUser || '@creator';
      const followers_count = platform === 'tiktok' ? ttFollowers : igFollowers;

      const payload = {
        full_name: String(fd.get('full_name') || '').trim(),
        email: String(fd.get('email') || '').trim(),
        whatsapp: String(fd.get('whatsapp') || '').trim(),
        platform,
        handle,
        followers_count,
        niche: String(fd.get('primary_niche') || 'lifestyle').trim(),
      };

      const res = await fetch('/api/kol-join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || (lang === 'en' ? 'Submission failed.' : 'Pengiriman gagal.'));
      }

      window.location.assign(data.redirect || `/kol-join/success?id=${data.id}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : lang === 'en' ? 'Submission failed.' : 'Pengiriman gagal.';
      showFormAlert(form, msg, true);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  });
}

function wireAiBuilderForm(lang: 'id' | 'en'): void {
  const form = document.querySelector<HTMLFormElement>('main form');
  if (!form || form.dataset.bound === 'true') return;
  form.dataset.bound = 'true';

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const fd = new FormData(form);
    if (String(fd.get('hp') || '').trim()) return;

    const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const originalText = submitBtn?.textContent || '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = lang === 'en' ? 'Analyzing...' : 'Menganalisis...';
    }

    try {
      const payload = {
        business_name: String(fd.get('brand_name') || fd.get('contact_name') || '').trim(),
        industry: String(fd.get('industry') || 'General').trim(),
        budget_range: String(fd.get('budget_range') || 'Standard').trim(),
        goal: String(fd.get('needs') || '').trim(),
        social_url: String(fd.get('website') || fd.get('instagram') || fd.get('tiktok') || '').trim(),
      };

      const res = await fetch('/api/ai-builder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok || !data?.recommendation) {
        throw new Error(data?.error || (lang === 'en' ? 'Analysis failed.' : 'Analisis gagal.'));
      }

      let resultBox = document.querySelector<HTMLElement>('[data-ai-result]');
      if (!resultBox) {
        resultBox = document.createElement('section');
        resultBox.dataset.aiResult = 'true';
        resultBox.className = 'mt-8 rounded-3xl border border-blue-200 bg-white/95 p-6 shadow-sm';
        form.insertAdjacentElement('afterend', resultBox);
      }

      const rec = data.recommendation;
      const title = lang === 'en' ? 'AI Campaign Recommendation' : 'Rekomendasi Kampanye AI';
      const serviceLabel = lang === 'en' ? 'Recommended Service' : 'Layanan Direkomendasikan';
      const timelineLabel = lang === 'en' ? 'Estimated Timeline' : 'Estimasi Timeline';
      const splitLabel = lang === 'en' ? 'Recommended Budget Split' : 'Alokasi Budget Disarankan';

      resultBox.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
          <h3 class="text-lg font-bold text-slate-900">${escapeHtml(title)}</h3>
          <span class="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">#${escapeHtml(String(data.id))}</span>
        </div>
        <dl class="mt-4 grid gap-4 sm:grid-cols-2">
          <div class="rounded-2xl bg-slate-50 p-4">
            <dt class="text-xs font-semibold uppercase tracking-wide text-slate-500">${escapeHtml(serviceLabel)}</dt>
            <dd class="mt-1 text-base font-bold text-slate-900">${escapeHtml(String(rec.recommendedService || ''))}</dd>
          </div>
          <div class="rounded-2xl bg-slate-50 p-4">
            <dt class="text-xs font-semibold uppercase tracking-wide text-slate-500">${escapeHtml(timelineLabel)}</dt>
            <dd class="mt-1 text-base font-bold text-slate-900">${escapeHtml(String(rec.timeline || ''))}</dd>
          </div>
        </dl>
        <div class="mt-4 rounded-2xl bg-slate-50 p-4">
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">${escapeHtml(splitLabel)}</p>
          <ul class="mt-2 grid gap-2 text-sm text-slate-700 sm:grid-cols-3">
            <li>Content Production: <strong>${escapeHtml(String(rec.budgetSplit?.contentProduction || ''))}</strong></li>
            <li>Paid Ads: <strong>${escapeHtml(String(rec.budgetSplit?.paidAds || ''))}</strong></li>
            <li>KOL &amp; Reporting: <strong>${escapeHtml(String(rec.budgetSplit?.kolAndReporting || ''))}</strong></li>
          </ul>
        </div>
      `;
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } catch (err) {
      const msg = err instanceof Error ? err.message : lang === 'en' ? 'Analysis failed.' : 'Analisis gagal.';
      showFormAlert(form, msg, true);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  });
}

function wirePortfolioPage(lang: 'id' | 'en'): void {
  const filterGroup = document.querySelector<HTMLElement>('main div[role="group"]');
  const figures = Array.from(document.querySelectorAll<HTMLElement>('main figure'));

  if (filterGroup && filterGroup.dataset.bound !== 'true') {
    filterGroup.dataset.bound = 'true';
    const buttons = Array.from(filterGroup.querySelectorAll<HTMLButtonElement>('button'));

    const matchFigure = (fig: HTMLElement, label: string): boolean => {
      const norm = label.trim().toLowerCase();
      if (norm === 'semua' || norm === 'all') return true;
      const alt = (fig.querySelector('img')?.getAttribute('alt') || '').toLowerCase();
      if (norm.includes('social')) return alt.includes('sosial') || alt.includes('social');
      if (norm.includes('reel') || norm.includes('tiktok')) return alt.includes('reel') || alt.includes('tiktok');
      if (norm.includes('company')) return alt.includes('company') || alt.includes('profil');
      if (norm.includes('website') || norm.includes('ui')) return alt.includes('website') || alt.includes('ui');
      if (norm.includes('logo')) return alt.includes('logo');
      return alt.includes(norm);
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const label = btn.textContent || '';
        buttons.forEach((b) => {
          const active = b === btn;
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
          b.classList.toggle('bg-[color:var(--ink)]', active);
          b.classList.toggle('text-white', active);
          b.classList.toggle('text-[color:var(--muted)]', !active);
          b.classList.toggle('hover:bg-white', !active);
        });

        let visibleCount = 0;
        figures.forEach((fig) => {
          const show = matchFigure(fig, label);
          fig.style.display = show ? '' : 'none';
          if (show) visibleCount += 1;
        });

        let emptyState = document.querySelector<HTMLElement>('[data-portfolio-empty]');
        if (visibleCount === 0) {
          if (!emptyState) {
            emptyState = document.createElement('p');
            emptyState.dataset.portfolioEmpty = 'true';
            emptyState.className = 'py-10 text-center text-sm text-slate-600';
            figures[0]?.parentElement?.insertAdjacentElement('afterend', emptyState);
          }
          emptyState.textContent =
            lang === 'en'
              ? 'No items in this category yet. Select "All" to view all portfolio items.'
              : 'Belum ada item di kategori ini. Pilih "Semua" untuk melihat seluruh portofolio.';
          emptyState.style.display = '';
        } else if (emptyState) {
          emptyState.style.display = 'none';
        }
      });
    });
  }

  if (figures.length > 0 && document.body.dataset.portfolioLightboxBound !== 'true') {
    document.body.dataset.portfolioLightboxBound = 'true';
    const items = figures
      .map((fig) => {
        const trigger = fig.querySelector<HTMLButtonElement>('button');
        const img = fig.querySelector<HTMLImageElement>('img');
        if (!trigger || !img) return null;
        return { trigger, src: img.src, alt: img.alt || '' };
      })
      .filter((v): v is { trigger: HTMLButtonElement; src: string; alt: string } => v !== null);

    let currentIdx = 0;
    const modal = document.createElement('div');
    modal.dataset.portfolioLightbox = 'true';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', lang === 'en' ? 'Portfolio image preview' : 'Pratinjau gambar portofolio');
    modal.style.cssText =
      'position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;background:rgba(15,23,42,0.88);padding:1.25rem;backdrop-filter:blur(6px);';
    modal.innerHTML = `
      <div style="position:relative;max-width:960px;width:100%;display:flex;flex-direction:column;align-items:center;gap:0.75rem;">
        <button type="button" data-lb-close aria-label="${lang === 'en' ? 'Close preview' : 'Tutup pratinjau'}" style="align-self:flex-end;width:40px;height:40px;border-radius:9999px;border:1px solid rgba(255,255,255,0.28);background:rgba(15,23,42,0.85);color:#fff;font-size:20px;cursor:pointer;">&times;</button>
        <img data-lb-img src="" alt="" style="max-height:78vh;width:auto;max-width:100%;border-radius:16px;object-fit:contain;background:#fff;" />
        <p data-lb-caption style="margin:0;color:#e2e8f0;font-size:0.875rem;text-align:center;"></p>
      </div>
    `;
    document.body.appendChild(modal);

    const lbImg = modal.querySelector<HTMLImageElement>('[data-lb-img]');
    const lbCaption = modal.querySelector<HTMLElement>('[data-lb-caption]');
    const closeBtn = modal.querySelector<HTMLButtonElement>('[data-lb-close]');

    const render = (idx: number) => {
      currentIdx = (idx + items.length) % items.length;
      const item = items[currentIdx];
      if (lbImg) {
        lbImg.src = item.src;
        lbImg.alt = item.alt;
      }
      if (lbCaption) lbCaption.textContent = item.alt;
    };

    const closeModal = () => {
      modal.style.display = 'none';
      items[currentIdx]?.trigger.focus();
    };

    items.forEach((item, idx) => {
      item.trigger.addEventListener('click', () => {
        render(idx);
        modal.style.display = 'flex';
        closeBtn?.focus();
      });
    });

    closeBtn?.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
    document.addEventListener('keydown', (event) => {
      if (modal.style.display !== 'flex') return;
      if (event.key === 'Escape') closeModal();
      if (event.key === 'ArrowRight') render(currentIdx + 1);
      if (event.key === 'ArrowLeft') render(currentIdx - 1);
    });
  }
}

function wireBlogPage(): void {
  const filterGroup = document.querySelector<HTMLElement>('main div[role="group"]');
  if (!filterGroup || filterGroup.dataset.bound === 'true') return;
  filterGroup.dataset.bound = 'true';

  const buttons = Array.from(filterGroup.querySelectorAll<HTMLButtonElement>('button'));
  const articles = Array.from(document.querySelectorAll<HTMLElement>('main article'));

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const topic = (btn.textContent || '').trim().toLowerCase();
      const showAll = topic === 'semua topik' || topic === 'all topics' || topic === 'all';

      buttons.forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
        b.classList.toggle('btn-primary', active);
        b.classList.toggle('btn-glass', !active);
      });

      articles.forEach((article) => {
        if (showAll) {
          article.style.display = '';
          return;
        }
        const text = (article.textContent || '').toLowerCase();
        article.style.display = text.includes(topic) ? '' : 'none';
      });
    });
  });
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
