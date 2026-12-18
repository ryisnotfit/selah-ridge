const pic = (n, alt, sizes='50vw', lazy=true) => `<img src="/img/${n}-1600.jpg" srcset="/img/${n}-800.jpg 800w, /img/${n}-1600.jpg 1600w" sizes="${sizes}" alt="${alt}"${lazy?' loading="lazy"':' fetchpriority="high"'}>`;
const list = (items, cols) => `<ul class="ticks${cols?' cols':''}">${items.map(i=>`<li>{{check}}<span>${i}</span></li>`).join('')}</ul>`;
const stars = '<div class="stars" aria-label="5 stars">{{star}}{{star}}{{star}}{{star}}{{star}}</div>';
export default ({cta}) => ({
  path:'/services-sales-page-1',
  title:'Services | The Best Care from the Most Trusted — Selah Ridge',
  desc:"Selah Ridge provides residential care in Denton, TX, including daily living support and specialized care. Families trust us to treat every resident with the comfort, dignity, and attention they deserve",
  img:'livingarea4',
  body:`
<section class="hero page-hero">
  <div class="hero-media">${pic('livingarea4','Living area at Selah Ridge','100vw',false)}</div>
  <div class="wrap">
    <h1 class="rv">Residential Care Services in <em>Denton, TX</em></h1>
    <p class="sub rv d1">Personalized residential care in a comfortable, safe home, with dignity, compassion, and peace of mind for your family.</p>
    <div class="btns rv d2"><a class="btn btn-clay" href="/contact">Ask About Availability {{arrow}}</a><a class="btn btn-ghost" href="tel:+19404423626">{{phone}} (940) 442-3626</a></div>
  </div>
</section>

<section class="pad on-light">
  <div class="wrap intro">
    <h2 class="rv">What We <em>Offer</em></h2>
    <div>
      <p class="body-l rv d1">At Selah Ridge, we pride ourselves on being a home away from home for your loved ones. To us, care isn't a checklist, it's a relationship. Every resident who joins our home becomes part of our family, and we build their care around who they are, not just what they need.</p>
      <a class="btn btn-line rv d2" href="/about">Learn More About Us {{arrow}}</a>
    </div>
  </div>
</section>

<section class="on-light" style="padding-bottom:clamp(40px,6vw,80px)">
  <div class="wrap">
    <article class="prog">
      <div class="media rv">${pic('dinner','Caregiver assisting resident at Selah Ridge residential care home')}</div>
      <div><span class="num rv" aria-hidden="true">01</span><h3 class="rv">Daily Care Support</h3>
      <p class="rv d1">Our caregivers provide hands-on, personalized support with daily tasks. This includes bathing, dressing, personal hygiene and grooming. Additionally, we provide prepared meals tailored to each resident's dietary needs, carefully managed medication schedules, provide safe mobility/transfer assistance, and offer attentive, dignified incontinence care.</p></div>
    </article>
    <article class="prog flip">
      <div class="media rv">${pic('bedroom2','Bedroom')}</div>
      <div><span class="num rv" aria-hidden="true">02</span><h3 class="rv">Specialized Care</h3>
      <div class="rv d1">${list(['Diabetic care','Stroke recovery support','Oxygen use assistance','Respite (short-term) stays'])}</div></div>
    </article>
    <article class="prog">
      <div class="media rv">${pic('resident-living-room','Resident relaxing in the living room at Selah Ridge assisted living home')}</div>
      <div><span class="num rv" aria-hidden="true">03</span><h3 class="rv">Personalized Plan for Each Resident</h3>
      <p class="rv d1">Before a new resident moves in, we sit down with them and their family to build a care plan around their specific needs, routines, and preferences. We stay in close contact with doctors and nurses, with regular RN assessments, so care evolves as needs change.</p></div>
    </article>
  </div>
</section>

<section class="dark pad">
  <div class="wrap">
    <article class="prog">
      <div class="media rv">${pic('patio-garden','Outdoor patio and garden area at Selah Ridge assisted living home')}</div>
      <div><span class="num rv" aria-hidden="true">04</span><h3 class="rv">Comfort &amp; <em>Community</em></h3>
      <div class="rv d1">${list(['Transportation to medical appointments and religious services','Personalized daily activities and seasonal outings','Housekeeping and laundry','Home-cooked meals','Communication with medical providers'])}</div></div>
    </article>
    <article class="prog flip">
      <div class="media rv">${pic('pool','Backyard pool and patio at Selah Ridge assisted living home in Denton, TX')}</div>
      <div><span class="num rv" aria-hidden="true">05</span><h3 class="rv">Amenities</h3>
      <div class="rv d1">${list(['Wi-Fi and smart TV access','Media room','Salt-water pool','Adjustable beds','24-hour security monitoring','Backup generator','Fire suppression system'],true)}</div></div>
    </article>
  </div>
</section>

<section class="pad sand">
  <div class="wrap">
    <div class="reviews-head on-light"><h2 class="rv">What People Are <em>Saying</em> About Us</h2></div>
    <div class="reviews">
      <figure class="review rv" style="margin:0"><blockquote style="margin:0"><p>"Placing my father into a residential care facility was a tough decision for our family. However, within minutes of my father arriving at Selah Ridge, I knew we had made the perfect choice. We wholeheartedly recommend Selah Ridge to anyone seeking an exceptionally well run and caring facility for their loved ones...."</p></blockquote><footer>Don</footer></figure>
      <figure class="review rv d1" style="margin:0"><blockquote style="margin:0"><p>"I had a good friend that was lucky enough to live out her last few years at this wonderful place. Every time I visited (I dropped in unannounced semi-regularly) she was clean, happy, content and obviously very well taken care of and loved. I cannot recommend this establishment enough. Rhonda (R.N.) was a loving, involved, conscientious caregiver to my friend and I will always appreciate it. Also, that whole house is kept spotless and odorless, as are the residents. I can only hope to end up in this situation if I live long enough."</p></blockquote><footer>Bonnie</footer></figure>
      <figure class="review rv d2" style="margin:0"><blockquote style="margin:0"><p>"I cannot say enough great things about this amazing home!! Rhonda and Ernest and the rest of staff took fantastic care of my mother-in-law in her last few weeks on earth. They were so attentive, caring and treated her as if she were their own mother! Thank you so much for making this difficult process as easy as possible. ❤️❤️"</p></blockquote><footer>Lisa F.</footer></figure>
    </div>
  </div>
</section>
${cta('livingarea5')}
`});
