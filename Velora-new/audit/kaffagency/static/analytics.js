/*
 * Google Analytics 4 untuk kaffagency.com (properti "kaffagency.com", akun GA "Kaff", bisnis.kaff@gmail.com).
 * Berjalan berdampingan dengan Google Tag Manager (GTM-THCH5JGW, tag Google Ads) di index.html.
 *
 * Event leads yang dikirim (ditandai sebagai key event di GA4):
 *   whatsapp_click  klik link wa.me / api.whatsapp.com
 *   booking_click   klik link cal.com / calendly.com
 *   email_click     klik link mailto:
 * Page view (termasuk perpindahan halaman SPA) dicatat otomatis oleh enhanced measurement GA4.
 */
(function () {
  var GA_ID = 'G-Q3XQ3KE373';
  if (window.__kaffGa) return;
  window.__kaffGa = true;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  gtag('js', new Date());
  gtag('config', GA_ID);

  function leadType(href) {
    if (/^(https?:\/\/)?(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\b|^whatsapp:/i.test(href)) return 'whatsapp_click';
    if (/^https?:\/\/([a-z0-9-]+\.)?(cal\.com|calendly\.com)\b/i.test(href)) return 'booking_click';
    if (/^mailto:/i.test(href)) return 'email_click';
    return null;
  }

  document.addEventListener(
    'click',
    function (e) {
      var el = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!el) return;
      var href = el.getAttribute('href') || '';
      var type = leadType(href);
      if (!type) return;
      window.gtag('event', type, {
        link_url: href.split('?')[0],
        page_path: location.pathname,
        link_text: (el.textContent || '').trim().slice(0, 80),
      });
    },
    true
  );
})();
