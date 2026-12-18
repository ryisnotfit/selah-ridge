const pic = (n, alt, sizes='50vw', lazy=true) => `<img src="/img/${n}-1600.jpg" srcset="/img/${n}-800.jpg 800w, /img/${n}-1600.jpg 1600w" sizes="${sizes}" alt="${alt}"${lazy?' loading="lazy"':' fetchpriority="high"'}>`;
export default ({I,cta}) => ({
  path:'/',
  title:'Selah Ridge Residential Care Home | Best in Denton, TX',
  desc:"Selah Ridge is Denton's most trusted private residential care home, voted Best Residential Care Home 2024-26. Where residents are cared for like family.",
  body:`
<section class="hero">
  <div class="hero-media">${pic('exterior','Selah Ridge private residential care home exterior in Denton, TX','100vw',false)}</div>
  <div class="wrap">
    <h1 class="rv">A Home Where Your Loved One Becomes <em>Family.</em></h1>
    <div class="hero-row">
      <div>
        <p class="sub rv d1">Small by design, intentional by nature</p>
        <div class="btns rv d2"><a class="btn btn-clay" href="/contact">Schedule a Tour {{arrow}}</a><a class="btn btn-ghost" href="tel:+19404423626">{{phone}} (940) 442-3626</a></div>
      </div>
      <a class="hero-badge rv d3" href="/about" style="text-decoration:none"><img src="/img/best-of-denton-2024-800.jpg" alt="Best of Denton 2024 award" width="64" height="85"><span>Voted Best Residential Care Home 2024-26</span></a>
    </div>
  </div>
</section>

<section class="pad on-light">
  <div class="wrap">
    <div class="welcome">
      <div class="txt">
        <h2 class="rv">Welcoming You to Denton’s <em>Top Rated</em> Residential Care Home</h2>
        <p class="rv d1">Selah Ridge is the work of Rhonda Doman, who has spent over two decades caring for others. Throughout her 24-year career, she has cared for and welcomed hundreds of patients and residents at their homes, as well as in her own home. The Selah Ridge family prides themselves on being a lively, family-oriented residence, not a facility built to fill beds. Selah Ridge has a reputation built on respect, resilience, and routine. Rhonda and her family represent the only care home in the area that operates and functions as a home for everyone who steps foot in their door.</p>
        <p class="rv d1">Families from all over don't just visit their loved ones here; they even integrate, spend time with, and get to know Rhonda's immediate family members. That's why families across the nation have trusted Rhonda with the people they love most, and why Selah Ridge has a reputation to reflect their identity, philosophy, and industry-leading approach to in-home care.</p>
        <a class="btn btn-plum rv d2" href="/contact">Schedule a Tour {{arrow}}</a>
      </div>
      <div class="stack rv d1">
        <div class="a">${pic('kathy','Best Care Home','(max-width:860px) 80vw, 40vw')}</div>
        <div class="b">${pic('gardening','Gardening','(max-width:860px) 45vw, 22vw')}</div>
      </div>
    </div>
    <div class="videos">
      <div class="vid rv"><video src="/video/video-a48b88.mp4" poster="/video/video-a48b88.jpg" playsinline muted loop preload="none" aria-label="Life at Selah Ridge"></video><button type="button" data-play>{{play}}<span>Play</span></button></div>
      <div class="vid rv d1"><video src="/video/video-484e18.mp4" poster="/video/video-484e18.jpg" playsinline muted loop preload="none" aria-label="Life at Selah Ridge"></video><button type="button" data-play>{{play}}<span>Play</span></button></div>
    </div>
  </div>
</section>

<section class="dark pad" aria-labelledby="diff-h">
  <div class="wrap">
    <div class="diff-head">
      <div><span class="eyebrow rv">Selah Ridge</span><h2 id="diff-h" class="rv">What Makes Us <em>Different</em></h2></div>
      <a class="btn btn-clay rv" href="/contact">Schedule a Tour {{arrow}}</a>
    </div>
    <div class="diff">
      <article class="rv"><span class="n">01</span><h3>Who we are</h3><p>Selah Ridge is a small, private residential care home in Denton, TX, run with the heart and hands-on experience of someone who has spent her life caring for others. Our residents are known by their routines and what makes them who they are.</p></article>
      <article class="rv d1"><span class="n">02</span><h3>Our approach</h3><p>At its core, Selah Ridge was built with one thing in mind, servitude. Our caregivers and founders have dedicated their lives to providing the best care to everyone they encounter. We have been recognized as the best in the city and metroplex because quality care isn’t our job, it’s who we are.</p></article>
      <article class="rv d2"><span class="n">03</span><h3>Who we work with</h3><p>We work with families looking to honor their loved ones by bringing them to a home that will make them feel like family. You and your loved one deserve peace of mind, knowing they’re cared for by people who treat them like their own.</p></article>
    </div>
    <figure class="rv" style="margin:clamp(56px,7vw,96px) 0 0;border-radius:20px;overflow:hidden;aspect-ratio:21/9">${pic('rhonda-in-action','Rhonda with residents by the pool at Selah Ridge','100vw').replace('<img','<img style="width:100%;height:100%;object-fit:cover"')}</figure>
  </div>
</section>

<section class="pad on-light">
  <div class="wrap since">
    <div>
      <span class="eyebrow rv">Since 2014</span>
      <p class="lead rv">Selah Ridge LLC. has proudly served Denton, TX with residential care since 2014.</p>
      <p class="body-l rv d1">Our commitment to our community, the families who have entrusted us, and our recognized excellence is the reason your family should join our home. No matter where you look in the area, Selah Ridge Private Residential Care Home has proven itself to be in a tier of its own. We don’t own an institution, we own a home that was built for multiple families.</p>
    </div>
    <div class="plaques">
      <a class="rv" href="/about"><img src="/img/plaque-900.jpg" alt="Selah Ridge Best of Denton plaque" width="900" height="1126" loading="lazy"></a>
      <a class="rv d1" href="/about"><img src="/img/plaque-2-900.jpg" alt="Selah Ridge Best of Denton plaque" width="900" height="1126" loading="lazy"></a>
    </div>
  </div>
</section>

<section class="pad sand quote">
  <div class="wrap">
    <blockquote class="rv">My Mother has been lovingly cared for at Selah Ridge Private Residential Care Home for 5 years now. Best place in Denton!</blockquote>
    <cite class="rv d1">— Donald P.</cite>
  </div>
</section>
${cta('pool')}
`});
