// Builds site/*.html from src/pages using shared header and footer.
import fs from 'fs';
const ORIGIN = 'https://www.selahridgecarehome.com';
const I = {
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  fb:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V7c0-.8.5-1 1-1h2V2.5h-3c-3 0-4 2-4 4.3v1.7H7.5V12H10v9.5h4V12h2.7l.4-3.5z"/></svg>',
  ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.8 2.8 6 6.5.6-4.9 4.3 1.5 6.4L12 16.8l-5.9 3.3 1.5-6.4-4.9-4.3 6.5-.6z"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>',
};
const nav = [['/','Home'],['/services-sales-page-1','Services'],['/gallery-3-1','Gallery'],['/about','About'],['/contact','Contact']];
const header = cur => `<a class="skip" href="#main">Skip to Content</a>
<header class="hdr" id="hdr"><div class="wrap">
  <a class="brand" href="/" aria-label="Selah Ridge home"><img src="/img/logo.png" alt="Selah Ridge" width="600" height="222"></a>
  <button class="menu-btn" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="nav">${I.menu}</button>
  <nav class="nav" id="nav" aria-label="Main">
    <ul>${nav.map(([h,t])=>`<li><a class="l" href="${h}"${h===cur?' aria-current="page"':''}>${t}</a></li>`).join('')}</ul>
    <a class="tel" href="tel:+19404423626">${I.phone}<span>(940) 442-3626</span></a>
    <a class="btn btn-clay" href="/contact">Schedule a Tour</a>
  </nav>
</div></header>`;
const footer = `<footer class="ftr"><div class="wrap">
  <div class="ftr-top">
    <div>
      <a class="brand" href="/" aria-label="Selah Ridge home"><img src="/img/logo.png" alt="Selah Ridge" width="600" height="222" loading="lazy"></a>
      <p class="tag">Selah Ridge Residential Care Home</p>
      <div class="ftr-plaques">
        <a href="/about"><img src="/img/plaque-900.jpg" alt="Selah Ridge plaque" width="900" height="1126" loading="lazy"></a>
        <a href="/about"><img src="/img/plaque-2-900.jpg" alt="Selah Ridge plaque" width="900" height="1126" loading="lazy"></a>
      </div>
    </div>
    <div><h4>Navigation</h4><ul>${nav.map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
    <div><h4>Follow</h4><ul class="ci">
      <li>${I.fb}<a href="https://www.facebook.com/SelahridgeDentonTX">@SelahRidgeDentonTX</a></li>
      <li>${I.ig}<a href="https://www.instagram.com/selahridge_2021/">@selahridge_2021</a></li>
    </ul></div>
    <div><h4>Contact</h4><ul class="ci">
      <li>${I.pin}<a href="https://share.google/JCh3KeBweDMtaOXeb">1600 Cordero Ct, Denton, TX 76210</a></li>
      <li>${I.mail}<a href="mailto:selahridgellc@gmail.com">selahridgellc@gmail.com</a></li>
      <li>${I.phone}<a href="tel:+19404423626">(940) 442-3626</a></li>
    </ul></div>
  </div>
  <div class="ftr-bot"><span>© 2026 Selah Ridge, LLC. All rights reserved.</span><a href="https://claratechlv.com/">Designed by Claratech</a></div>
</div></footer>`;
const cta = (img='pool') => `<section class="cta sand" aria-labelledby="cta-h">
  <div class="cta-media"><img src="/img/${img}-1600.jpg" srcset="/img/${img}-800.jpg 800w, /img/${img}-1600.jpg 1600w" sizes="(max-width:860px) 100vw, 48vw" alt="" loading="lazy"></div>
  <div class="cta-body on-light">
    <span class="eyebrow rv">Schedule a Tour</span>
    <h2 id="cta-h" class="rv">Peace of Mind <em>Starts Here</em></h2>
    <div class="btns rv d1"><a class="btn btn-plum" href="/contact">Schedule a Tour ${I.arrow}</a><a class="btn btn-line" href="tel:+19404423626">${I.phone} (940) 442-3626</a></div>
  </div>
</section>`;
const schema = JSON.stringify({
  "@context":"https://schema.org","@type":"LocalBusiness","@id":ORIGIN+"/#business",
  name:"Selah Ridge Residential Care Home",legalName:"Selah Ridge, LLC",url:ORIGIN,
  image:ORIGIN+"/img/exterior-1600.jpg",logo:ORIGIN+"/img/logo.png",
  telephone:"+1-940-442-3626",email:"selahridgellc@gmail.com",
  address:{"@type":"PostalAddress",streetAddress:"1600 Cordero Ct",addressLocality:"Denton",addressRegion:"TX",postalCode:"76210",addressCountry:"US"},
  sameAs:["https://www.facebook.com/SelahridgeDentonTX","https://www.instagram.com/selahridge_2021/"]
});
const page = ({path,title,desc,body,img='exterior'}) => `<!DOCTYPE html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${ORIGIN}${path}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Selah Ridge">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<meta property="og:url" content="${ORIGIN}${path}"><meta property="og:image" content="${ORIGIN}/img/${img}-1600.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#26161b">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;1,6..72,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css?v=2">
<script>document.documentElement.classList.remove('no-js')</script>
<script type="application/ld+json">${schema}</script>
</head>
<body>
${header(path)}
<main id="main">
${body.replace(/\{\{(\w+)\}\}/g,(_,k)=>I[k]??'')}
</main>
${footer}
<script src="/main.js?v=1" defer></script>
</body>
</html>
`;
const src = 'src/pages';
for (const f of fs.readdirSync(src)) {
  const mod = (await import(`./${src}/${f}?t=${Date.now()}`)).default({I,cta});
  const out = mod.path === '/' ? 'site/index.html' : `site${mod.path}.html`;
  fs.writeFileSync(out, page(mod));
  console.log('built', out);
}
fs.writeFileSync('site/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${nav.map(([h])=>`<url><loc>${ORIGIN}${h==='/'?'/':h}</loc></url>`).join('\n')}
</urlset>
`);
