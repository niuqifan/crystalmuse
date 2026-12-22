// Count contact intent only. Never include message text or query strings in these events.
document.addEventListener('click', function (event) {
  const link = event.target.closest('a');
  if (!link || typeof window.gtag !== 'function') return;
  const page = location.pathname.split('/').filter(Boolean).pop().replaceAll('-', '_');
  if (link.hasAttribute('data-quick-quote')) {
    window.gtag('event', 'contact_whatsapp_open', {
      page_type: page, link_placement: 'quick_quote', transport_type: 'beacon'
    });
  } else if (link.hasAttribute('data-buyer-link')) {
    window.gtag('event', 'blog_product_click', {
      article_slug: page, link_destination: link.pathname, transport_type: 'beacon'
    });
  }
});
