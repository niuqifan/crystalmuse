(function(){
  document.querySelectorAll('.avb-faq-item').forEach(function(item, index){
    const heading = item.querySelector('h3');
    const answer = item.querySelector('p');
    if(!heading || !answer) return;

    const button = document.createElement('button');
    const answerId = 'avb-faq-answer-' + (index + 1);
    button.className = 'avb-faq-toggle';
    button.type = 'button';
    button.textContent = heading.textContent;
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', answerId);
    answer.id = answerId;
    answer.hidden = true;
    heading.replaceWith(button);

    button.addEventListener('click', function(){
      const isOpen = item.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(isOpen));
      answer.hidden = !isOpen;
    });
  });

  const form = document.querySelector('[data-avb-bracelet-form]');
  if(!form) return;
  const emailButton = form.querySelector('[data-avb-email-inquiry]');
  const pageType = form.dataset?.pageType || 'custom_crystal_bracelets';
  const subject = {
    custom_crystal_bracelets: 'Custom crystal bracelet inquiry',
    wholesale_crystal_bracelets: 'Wholesale crystal bracelet quote',
    wholesale_crystal_jewelry: 'Wholesale crystal jewelry catalog and pricing'
  }[pageType];

  document.querySelectorAll('[data-quote-stone]').forEach(function(link){
    link.addEventListener('click', function(){
      form.elements.stone.value = link.dataset.quoteStone;
    });
  });

  // Accept only catalog values, leaving any restored buyer input untouched.
  if (form.elements && window.location.search) {
    const params = new URLSearchParams(window.location.search);
    if (pageType === 'wholesale_crystal_bracelets' && params.get('stone') === 'citrine' && !form.elements.stone.value) {
      form.elements.stone.value = 'Citrine';
    }
    if (pageType === 'custom_crystal_bracelets' && !form.elements.message.value) {
      const signs = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
      const sign = params.get('zodiac');
      if (signs.includes(sign)) form.elements.message.value = sign + ' zodiac bracelet collection. Please quote bracelet and printed card separately.';
    }
  }

  function trackContactIntent(method){
    if(typeof window.gtag === 'function'){
      window.gtag('event', 'contact_' + method + '_open', {
        page_type: pageType
      });
    }
  }

  function inquiryMessage(){
    const data = new FormData(form);
    const lines = [
      subject,
      '----------------------------------------------------',
      'Name / Company: ' + (data.get('name') || ''),
      'Email: ' + (data.get('email') || ''),
      data.get('range') && 'Collection: ' + data.get('range'),
      data.get('stone') && 'Gemstone: ' + data.get('stone'),
      data.get('diameter') && 'Bead diameter: ' + data.get('diameter'),
      'Estimated Quantity: ' + (data.get('quantity') || ''),
      data.get('branding') && 'Branding: ' + data.get('branding'),
      'Packaging Style: ' + (data.get('packaging') || ''),
      data.get('fulfillment') && 'Fulfillment: ' + data.get('fulfillment'),
      data.get('destination') && 'Ship to: ' + data.get('destination'),
      data.get('reference') && 'Design reference: ' + data.get('reference'),
      '',
      'Order details:',
      data.get('message') || ''
    ];
    return lines.filter(line => line != null).join('\n');
  }

  form.addEventListener('submit', function(event){
    event.preventDefault();
    trackContactIntent('whatsapp');
    window.location.href = 'https://wa.me/8617629173592?text=' + encodeURIComponent(inquiryMessage());
  });

  if(emailButton){
    emailButton.addEventListener('click', function(){
      if(!form.reportValidity()) return;
      trackContactIntent('email');
      window.location.href = 'mailto:niuqifan764@gmail.com?subject=' +
        encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(inquiryMessage());
    });
  }
})();
