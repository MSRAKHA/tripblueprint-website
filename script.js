const grid = document.getElementById('product-grid');
const products = window.TRIPBLUEPRINT_PRODUCTS || [];
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('library-count').textContent = `${String(products.length).padStart(2, '0')} ${products.length === 1 ? 'GUIDE' : 'GUIDES'} IN THE COLLECTION`;

function productCard(product) {
  const card = document.createElement('article');
  card.className = `product-card${product.featured ? ' featured-card' : ''}`;
  const cover = document.createElement('div'); cover.className = 'product-cover';
  const image = document.createElement('img'); image.src = product.cover; image.alt = `${product.title} cover`; image.loading = 'lazy'; cover.appendChild(image);
  if (product.featured) { const tag = document.createElement('span'); tag.className = 'featured-tag'; tag.textContent = 'FEATURED GUIDE'; cover.appendChild(tag); }
  const body = document.createElement('div'); body.className = 'product-body';
  const category = document.createElement('div'); category.className = 'product-category'; category.textContent = product.category || 'DIGITAL GUIDE';
  const title = document.createElement('h3'); title.textContent = product.title;
  const subtitle = document.createElement('p'); subtitle.className = 'product-subtitle'; subtitle.textContent = product.subtitle || '';
  const description = document.createElement('p'); description.className = 'product-description'; description.textContent = product.description || '';
  const meta = document.createElement('div'); meta.className = 'product-meta'; meta.innerHTML = `<span></span>`; meta.firstChild.textContent = product.format || 'DIGITAL EBOOK';
  const bottom = document.createElement('div'); bottom.className = 'product-bottom';
  const price = document.createElement('span'); price.className = 'product-price'; price.textContent = product.price || 'View details';
  const link = document.createElement('a'); link.className = 'button button-dark'; link.textContent = 'Get the ebook ↗';
  if (product.purchaseUrl && !product.purchaseUrl.startsWith('ADD_')) { link.href = product.purchaseUrl; link.target = '_blank'; link.rel = 'noopener noreferrer'; }
  else { link.href = 'mailto:hello@tripblueprint.com?subject=' + encodeURIComponent('TripBlueprint ebook purchase link'); link.title = 'Add your Whop URL in products.js to activate checkout'; link.textContent = 'Purchase link coming soon'; link.classList.add('button-disabled'); }
  bottom.append(price, link); body.append(category, title, subtitle, description, meta, bottom); card.append(cover, body); return card;
}
products.forEach(product => grid.appendChild(productCard(product)));

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
toggle.addEventListener('click', () => { const open = nav.classList.toggle('nav-open'); toggle.setAttribute('aria-expanded', String(open)); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('nav-open'); toggle.setAttribute('aria-expanded', 'false'); }));
