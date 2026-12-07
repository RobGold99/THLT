DC.define("Page_Contact", `<div class="ts-root" style="background: #0A0A0A">
  <dc-import name="Fx" hint-size="0px,0px"></dc-import>

  <section class="m-hero-sub" style="position: relative; height: 720px; overflow: hidden; background: #000">
    <img src="/assets/img/1bf77fc262103a09971930cfb5255bc1.webp" alt="Blue Oven poster leaning on a shelf beside plants" data-fx="y" data-s="180" style="position: absolute; inset: -90px 0; width: 100%; height: calc(100% + 180px); object-fit: cover; filter: grayscale(1) brightness(0.55)">
    <div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0) 40%, rgba(0,0,0,0.7))"></div>
    <dc-import name="Nav" current="contact" hint-size="100%,88px"></dc-import>
    <div class="m-inset" style="position: absolute; left: 40px; right: 40px; bottom: 48px; display: flex; flex-direction: column; gap: 20px">
      <h1 class="serif split" data-reveal="split" style="margin: 0; font-size: clamp(64px, 9vw, 136px); font-weight: 600; line-height: 0.95; letter-spacing: -0.04em; color: #fff"><sc-for list="{{ title }}" as="wd"><span class="wd"><sc-for list="{{ wd.chars }}" as="c"><span class="ch {{ c.d }}">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h1>
      <p data-reveal="1" style="margin: 0; max-width: 600px; font-size: 18px; line-height: 1.5; color: rgba(255,255,255,0.86)">Have a brand, a product or an idea that needs a foundation? Tell us where you are and where you want to go.</p>
    </div>
  </section>

  <section class="m-sec" style="background: #fff; color: #0A0A0A; padding: 120px 40px 140px">
    <div style="max-width: 1360px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 64px">
      <form action="/api/contact" method="post" onSubmit="{{ submit }}" data-reveal="1" style="flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 22px">
        <h2 style="margin: 0 0 12px; font-size: clamp(36px, 4vw, 56px); font-weight: 600; letter-spacing: -0.05em; line-height: 1">Tell us about your project.</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 22px">
          <label class="field"><span>Name</span><input type="text" name="name" autocomplete="name" placeholder="Your name" required minlength="2" maxlength="120" aria-invalid="{{ bad.name }}"><em class="field-err">{{ err.name }}</em></label>
          <label class="field"><span>Email</span><input type="email" name="email" autocomplete="email" inputmode="email" placeholder="you@company.com" required maxlength="254" aria-invalid="{{ bad.email }}"><em class="field-err">{{ err.email }}</em></label>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 22px">
          <label class="field"><span>Company (optional)</span><input type="text" name="company" autocomplete="organization" placeholder="Business name" maxlength="160"></label>
          <label class="field"><span>Project type</span>
            <select name="project">
              <sc-for list="{{ types }}" as="o" hint-placeholder-count="5"><option>{{ o }}</option></sc-for>
            </select>
          </label>
        </div>
        <label class="field"><span>Message</span><textarea name="message" rows="6" placeholder="What does your business stand for, and what do you need?" required minlength="10" maxlength="5000" aria-invalid="{{ bad.message }}" style="resize: vertical"></textarea><em class="field-err">{{ err.message }}</em></label>
        <div class="hp" aria-hidden="true"><label>Leave this field empty<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
        <button type="submit" class="btn dark" disabled="{{ sending }}" aria-busy="{{ sending }}" style="width: 100%; min-height: 54px">{{ btnLabel }}</button>
        <p class="form-status {{ statusCls }}" role="status" aria-live="polite">{{ statusText }}<sc-if value="{{ showMail }}"> <a href="{{ mailto }}" style="text-decoration: underline">Email us directly</a>.</sc-if></p>
      </form>

      <div data-reveal="1" style="flex: 1 1 320px; max-width: 460px; display: flex; flex-direction: column; gap: 28px">
        <div style="display: flex; flex-direction: column; gap: 10px">
          <span class="cap" style="color: #6B6B6B">Prefer a direct line?</span>
          <p style="margin: 0; font-size: 17px; line-height: 1.55; color: #3A3A3A">Reach TEHLET wherever suits you. We read every message and reply personally.</p>
        </div>
        <div>
          <sc-for list="{{ rows }}" as="r" hint-placeholder-count="4">
            <a href="{{ r.href }}" target="{{ r.target }}" rel="noopener" class="c-row">
              <span style="display: flex; flex-direction: column; gap: 4px"><span class="cap" style="color: #6B6B6B">{{ r.label }}</span><span style="font-size: 20px; font-weight: 600; letter-spacing: -0.03em">{{ r.value }}</span></span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"></path></svg>
            </a>
          </sc-for>
          <div class="faq-line"></div>
        </div>
      </div>
    </div>
  </section>

  <dc-import name="Footer" cta="{{ false }}" hint-size="100%,760px"></dc-import>
</div>`, (function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    // a plain (no-JavaScript) form post comes back here as /contact?sent=1 or ?error=...
    let status = '';
    try {
      const q = new URLSearchParams(location.search);
      if (q.get('sent')) status = 'sent';
      else if (q.get('error')) status = 'error';
    } catch (e) {}
    this.state = { sending: false, status, error: '', errors: {} };
  }
  mailtoFor(d) {
    const body = [
      'Name: ' + (d.name || ''), 'Email: ' + (d.email || ''), 'Company: ' + (d.company || '-'), 'Project type: ' + (d.project || ''), '', d.message || ''
    ].join('\n');
    return 'mailto:' + TS.site.email + '?subject=' + encodeURIComponent('Project enquiry: ' + (d.project || '')) + '&body=' + encodeURIComponent(body);
  }
  async submit(e) {
    e.preventDefault();
    const form = e.currentTarget || (e.target && e.target.closest && e.target.closest('form'));
    if (!form || this.state.sending) return;
    if (form.checkValidity && !form.checkValidity()) { if (form.reportValidity) form.reportValidity(); return; }
    const data = {};
    new FormData(form).forEach((v, k) => { data[k] = String(v); });
    this.setState({ sending: true, status: '', error: '', errors: {} });
    let res;
    try {
      res = await fetch(form.getAttribute('action'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      });
    } catch (err) {
      this.setState({ sending: false, status: 'error', error: 'You seem to be offline, so the message was not sent.' });
      return;
    }
    // hosted as plain static files (no server behind the form): hand the message to the visitor's mail app
    if (res.status === 404 || res.status === 405 || res.status === 501) {
      this.setState({ sending: false, status: 'mail' });
      location.href = this.mailtoFor(data);
      return;
    }
    let j = {};
    try { j = await res.json(); } catch (err) {}
    if (res.ok && j.ok) {
      form.reset();
      this.setState({ sending: false, status: 'sent' });
    } else {
      this.setState({ sending: false, status: 'error', error: j.error || 'Something went wrong and the message was not sent.', errors: j.fields || {} });
    }
  }
  renderVals() {
    const splitW = (t) => { let k = 0; return t.split(' ').map((w, wi, arr) => ({ chars: w.split('').map((ch) => ({ c: ch, d: 'd' + Math.min(60, ++k) })), sp: wi < arr.length - 1 ? ' ' : '' })); };
    const L = TS.site.links, email = TS.site.email;
    const rows = [
      ['E-Mail', email, 'mailto:' + email, '_self'],
      ['Let’s talk', L.talk.replace(/^https?:\/\//, '').replace(/\/$/, ''), L.talk, '_blank'],
      ['Instagram', '@' + L.instagram.replace(/\/$/, '').split('/').pop(), L.instagram, '_blank'],
      ['LinkedIn', 'TEHLET', L.linkedin, '_blank']
    ].map(([label, value, href, target]) => ({ label, value, href, target }));
    const st = this.state, errs = st.errors || {};
    const statusText = {
      sent: 'Thank you. Your message is on its way, and we will reply personally.',
      mail: 'Your email app should open with the message ready to send.',
      error: st.error || 'Something went wrong and the message was not sent.'
    }[st.status] || '';
    return {
      title: splitW('Get in touch'), rows,
      types: TS.site.projectTypes,
      submit: (e) => this.submit(e),
      sending: st.sending,
      btnLabel: st.sending ? 'Sending…' : 'Send message',
      statusText,
      statusCls: st.status ? 'is-' + st.status : '',
      showMail: st.status === 'error',
      mailto: 'mailto:' + email,
      err: { name: errs.name || '', email: errs.email || '', message: errs.message || '' },
      bad: { name: !!errs.name, email: !!errs.email, message: !!errs.message }
    };
  }
}
return Component;
})());
DC.mount("Page_Contact");
