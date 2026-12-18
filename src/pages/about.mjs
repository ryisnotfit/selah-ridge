const pic = (n, alt, sizes='50vw', lazy=true) => `<img src="/img/${n}-1600.jpg" srcset="/img/${n}-800.jpg 800w, /img/${n}-1600.jpg 1600w" sizes="${sizes}" alt="${alt}"${lazy?' loading="lazy"':' fetchpriority="high"'}>`;
export default ({cta}) => ({
  path:'/about',
  title:'About Us | Heart and Soul — Selah Ridge',
  desc:"Selah Ridge is care that starts from the soul. Rooted in decades of hands-on caregiving experience, we've become Denton's trusted name in residential care — voted Best Residential Care Home three years in a row. More than a place, it's home.",
  img:'resident-living-room',
  body:`
<section class="hero page-hero">
  <div class="hero-media">${pic('livingarea','Living area','100vw',false)}</div>
  <div class="wrap">
    <h1 class="rv">About <em>Selah Ridge</em></h1>
  </div>
</section>

<section class="pad on-light">
  <div class="wrap">
    <div class="story">
      <aside><span class="num rv" aria-hidden="true">1:3</span><h2 class="rv">Selah Ridge isn't a facility, it's a <em>home.</em></h2></aside>
      <div class="txt">
        <p class="rv">We care for just three residents at a time, which means every person here gets the kind of attention, patience, and companionship you'd expect from family. With a 1:3 caregiver-to-resident ratio, our caregivers know each resident's routines, preferences, and needs by heart.</p>
        <p class="rv">We believe growing older shouldn't mean giving up the comforts of home. That's why Selah Ridge is exactly that: a residential home, where its residents share meals, conversation, and daily life in a warm, familiar setting instead of an institutional one.</p>
        <p class="rv">Our caregivers serve with heart, patience, and genuine care because to us, this isn't just a job. It's a family.</p>
      </div>
    </div>
    <div class="duo">
      <figure class="rv">${pic('resident-living-room','Resident relaxing in the living room at Selah Ridge assisted living home')}</figure>
      <figure class="rv d1">${pic('resident-birthday','Resident enjoying a relaxed moment in her room at Selah Ridge care home')}</figure>
    </div>
  </div>
</section>

<section class="pad sand">
  <div class="wrap">
    <div class="story">
      <aside><h2 class="rv">Why choose <em>Selah Ridge?</em></h2></aside>
      <div class="txt">
        <p class="rv">Choosing a place for your loved one is never easy, and at Selah Ridge, we don't take that trust lightly. Rhonda's decades of hands-on medical and caregiving experience mean residents are cared for by someone who has truly seen it all — and knows how to handle it with steady, capable hands. That experience, paired with genuine heart, has earned Selah Ridge recognition as Best of Denton three years in a row, a reflection of the confidence this community has placed in us.</p>
        <p class="rv">But what truly sets Selah Ridge apart is the day-to-day experience. Residents enjoy home-cooked meals, engaging activities, and comforts like a media room and salt-water pool — all within a safe, secure environment supported by round-the-clock monitoring and emergency preparedness. It's the kind of care and comfort families hope for, and the kind of home residents deserve.</p>
        <figure class="rv" style="margin:48px 0 0;border-radius:20px;overflow:hidden;aspect-ratio:3/2">${pic('dinner','Caregiver assisting resident at Selah Ridge residential care home').replace('<img','<img style="width:100%;height:100%;object-fit:cover"')}</figure>
      </div>
    </div>
  </div>
</section>

<section class="dark pad" aria-labelledby="owner-h">
  <div class="wrap owner">
    <figure class="rv"><div class="ph">${pic('family','Family visiting a loved one at Selah Ridge residential care home in Denton, TX')}</div></figure>
    <div class="txt">
      <span class="eyebrow rv">About the Owner</span>
      <h2 id="owner-h" class="rv">Rhonda <em>Domon</em></h2>
      <p class="rv">Selah Ridge was conceived in the heart and soul of Rhonda Domon, who has been providing care for others since 2002. What started as a passion for helping people has grown into a home where residents are treated like an extension of herself.</p>
      <p class="rv">Rhonda's path to Selah Ridge came through decades of hands-on experience. She began her career studying nursing, later becoming a Certified Nursing Assistant and Certified Medical Assistant. She has worked the surgical floor at hospitals, cared for residents at the Denton State School, and provided at-home health care giving her the depth of experience that spans nearly every setting senior and medical care can offer. Eventually, she made the decision to go private, opening the doors to what would become Selah Ridge LLC.</p>
      <p class="rv">Today, Selah Ridge is a small residential home limited to just three residents at a time. What separates Rhonda from others in the field is that she isn’t building a facility with the purpose of maximizing occupancy, she built Selah Ridge inside of her home, and she treats every resident as an extension of her family.</p>
      <p class="rv">Rhonda is a proud wife and mother of two daughters. Her care for family extends naturally into the way she runs Selah Ridge. She takes pride in being the “finish line” for her residents, a place where they are cared for above and beyond industry standards. Her dedication has been recognized as Best of Denton in 2024, 2025, and 2026; but for Rhonda, the real reward is in the relationships she builds with every resident who calls Selah Ridge home.</p>
      <div class="years rv"><span>Best of Denton 2024</span><span>2025</span><span>2026</span></div>
    </div>
  </div>
</section>
${cta('rhon')}
`});
