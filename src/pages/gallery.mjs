const imgs = [['bathroom','Bathroom'],['hallway','Hallway'],['bedroom','Bedroom'],['bedroom2','Bedroom'],['diningroom','Dining room'],['hallway2','Hallway'],['home-detail','Home'],['livingarea','Living area'],['livingarea2','Living area'],['livingarea4','Living area'],['livingarea5','Living area'],['rhon','Home'],['exterior','Home'],['pool','Home'],['patio-garden','Home'],['resident-living-room','About Selah Ridge'],['resident-birthday','Home'],['kathy','Kathy'],['dinner','Dinner'],['gardening','Gardening'],['family','Family'],['best-of-denton-2024','Selah Ridge']];
export default ({cta}) => ({
  path:'/gallery-3-1',
  title:'Gallery | Selah Ridge — Selah Ridge',
  desc:'Explore our gallery showcasing the welcoming environment and memorable moments at Selah Ridge Private Residential Care Home in Denton, TX.',
  img:'livingarea2',
  body:`
<section class="pad on-light contact-sec">
  <div class="wrap">
    <span class="eyebrow rv">Gallery</span>
    <h1 class="rv" style="font-size:clamp(44px,6vw,88px);max-width:16ch;margin-bottom:clamp(48px,6vw,80px)">Memorable Moments at the Selah Ridge Home in <em>Denton, TX</em></h1>
    <div class="masonry" id="gal">
      ${imgs.map(([n,a],i)=>`<button type="button" class="rv" data-full="/img/${n}-1600.jpg" aria-label="Open photo: ${a}"><img src="/img/${n}-800.jpg" alt="${a}" loading="${i<6?'eager':'lazy'}"></button>`).join('\n      ')}
      <button type="button" class="rv" data-full="/img/plaque-900.jpg" aria-label="Open photo: Selah Ridge plaque"><img src="/img/plaque-900.jpg" alt="Selah Ridge plaque" loading="lazy"></button>
    </div>
  </div>
</section>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photo viewer">
  <button class="x" type="button" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
  <button class="pv" type="button" aria-label="Previous photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m15 5-7 7 7 7"/></svg></button>
  <img alt="">
  <button class="nx" type="button" aria-label="Next photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m9 5 7 7-7 7"/></svg></button>
  <p class="cap"></p>
</div>
${cta('diningroom')}
`});
