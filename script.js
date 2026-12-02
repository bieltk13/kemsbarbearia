(() => {
  'use strict';
  const c = window.KEMS;
  const all = (s) => [...document.querySelectorAll(s)];
  const put = (s, value) => all(s).forEach(e => e.textContent = value);
  const wa = (text = '') => `https://wa.me/${c.whatsapp}${text ? '?text='+encodeURIComponent(text) : ''}`;
  const link = (selector, href) => all(selector).forEach(a => { a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; });
  link('[data-book]', c.bookingUrl || wa('Olá! Gostaria de agendar um horário na KEMS Barbearia.'));
  link('[data-services]', wa('Olá! Gostaria de conhecer os serviços e valores da KEMS Barbearia.'));
  link('[data-whatsapp]', wa()); link('[data-maps]', c.mapsUrl);
  put('[data-phone]', c.phone); put('[data-weekdays]', c.weekdays); put('[data-saturday]', c.saturday); put('[data-rating]', c.rating); put('[data-count]', c.reviewCount);
  all('[data-address]').forEach(el => {el.replaceChildren(); c.address.forEach((line,i) => { if(i) el.append(document.createElement('br')); el.append(document.createTextNode(line)); }); });
  if(c.addressConfirmed) all('.address-note').forEach(el => el.hidden = true);
  if(c.photosConfirmed) all('.photo-note, figure figcaption').forEach(el => el.hidden = true);
  document.getElementById('year').textContent = new Date().getFullYear();
  const preload = (src, cb) => { if (!src) return; const img = new Image(); img.onload = () => cb(src); img.src = src; };
  preload(c.heroPhoto, src => { document.querySelector('.hero-photo').style.backgroundImage = `url("${src}")`; });
  preload(c.aboutPhoto, src => { document.querySelector('#about-photo').src = src; });
  const toggle = document.querySelector('.menu-toggle'); const nav = document.querySelector('#navigation');
  function setMenu(open) { toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); toggle.querySelector('use').setAttribute('href',open ? '#close' : '#menu'); nav.classList.toggle('open',open); }
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if(e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') setMenu(false); });
  const sections = all('main section[id]'); const navLinks = all('nav a');
  function updateNav(){ let id = 'inicio'; for(const s of sections){ if(s.getBoundingClientRect().top <= 130) id=s.id; } if(window.innerHeight+window.scrollY >= document.documentElement.scrollHeight-10) id='contato'; navLinks.forEach(a=>{const active=a.hash==='#'+id; a.classList.toggle('active',active); if(active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');}); }
  window.addEventListener('scroll', updateNav,{passive:true}); updateNav();
  all('.accordion details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open) all('.accordion details').forEach(other=>{if(other!==d)other.open=false;});}));
  document.getElementById('load-map').addEventListener('click',()=>{const iframe=document.createElement('iframe'); iframe.src=c.mapEmbedUrl; iframe.title='Mapa da localização da KEMS Barbearia'; iframe.loading='lazy'; iframe.referrerPolicy='no-referrer-when-downgrade'; iframe.allowFullscreen=true; document.querySelector('.map-placeholder').replaceWith(iframe);});
})();
