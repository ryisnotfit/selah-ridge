export default () => ({
  path:'/contact',
  title:"Contact Us | We'd Love to Hear From You — Selah Ridge",
  desc:"Contact Selah Ridge for residential care services that fit your loved ones needs. Best in Denton, TX, reach out via our contact form or email for more information on our benevolent care.",
  img:'rhon',
  body:`
<section class="pad on-light contact-sec">
  <div class="wrap contact">
    <div>
      <span class="eyebrow rv">Contact</span>
      <h1 class="rv">Meet with <em>Rhonda</em></h1>
      <p class="body-l rv d1">Use the form below to ask a question or request a tour. Rhonda will follow up to arrange a time.</p>
      <p class="rv d1">Prefer to talk? Call <a href="tel:+19404423626">(940) 442-3626</a> or email <a href="mailto:selahridgellc@gmail.com">selahridgellc@gmail.com</a>.</p>
      <div class="direct rv d2">
        <a href="tel:+19404423626">{{phone}}<span><small>Phone</small>(940) 442-3626</span></a>
        <a href="mailto:selahridgellc@gmail.com">{{mail}}<span><small>Email</small>selahridgellc@gmail.com</span></a>
        <a href="https://share.google/JCh3KeBweDMtaOXeb">{{pin}}<span><small>Address</small>1600 Cordero Ct, Denton, TX 76210</span></a>
      </div>
    </div>
    <form class="form rv d1" id="contactForm" action="/api/contact" method="post" novalidate>
      <fieldset style="border:0;margin:0;padding:0">
        <legend class="f" style="font:600 12px/1 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--ink-soft);padding:0">Name</legend>
        <div class="row">
          <div class="f"><label for="fn">First Name <span>(required)</span></label><input id="fn" name="first_name" autocomplete="given-name" required></div>
          <div class="f"><label for="ln">Last Name <span>(required)</span></label><input id="ln" name="last_name" autocomplete="family-name" required></div>
        </div>
      </fieldset>
      <div class="f"><label for="em">Email <span>(required)</span></label><input id="em" name="email" type="email" autocomplete="email" required></div>
      <div class="f"><label for="ms">Message <span>(required)</span></label><textarea id="ms" name="message" required></textarea></div>
      <div class="hp" aria-hidden="true"><label for="co">Company</label><input id="co" name="company" tabindex="-1" autocomplete="off"></div>
      <button class="btn btn-plum" type="submit">SEND</button>
      <p class="msg" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>
`});
