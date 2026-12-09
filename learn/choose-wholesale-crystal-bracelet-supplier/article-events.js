// Track intent only: opening WhatsApp does not confirm an inquiry was sent.
document.addEventListener('click', function (event) {
  const link = event.target.closest('a');
  if (!link || typeof window.gtag !== 'function') return;
  const url = new URL(link.href, window.location.href);
  const isWhatsApp = link.hasAttribute('data-blog-whatsapp');
  const isProduct = url.origin === window.location.origin &&
    ['/wholesale-crystal-bracelets/', '/custom-crystal-bracelets/'].includes(url.pathname);
  if (!isWhatsApp && !isProduct) return;
  window.gtag('event', isWhatsApp ? 'whatsapp_click' : 'blog_product_click', {
    article_slug: 'choose-wholesale-crystal-bracelet-supplier',
    link_destination: isWhatsApp ? 'whatsapp' : url.pathname,
    link_placement: link.closest('.cta') ? 'article_footer' : link.closest('header') ? 'header' : 'article_body',
    transport_type: 'beacon'
  });
});
