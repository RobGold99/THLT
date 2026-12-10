DC.define("Page_Contact", `<div class="ts-root" style="background: #0A0A0A">
  <dc-import name="Fx" hint-size="0px,0px"></dc-import>

  <section class="m-hero-sub" style="position: relative; height: 720px; overflow: hidden; background: #000">
    <img src="{{ heroImg.src }}" srcset="{{ heroImg.srcset }}" sizes="100vw" alt="{{ heroImg.alt }}" data-fx="y" data-s="180" style="position: absolute; inset: -90px 0; width: 100%; height: calc(100% + 180px); object-fit: cover; object-position: {{ heroImg.pos }}; filter: grayscale(1) brightness(0.55)">
    <div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0) 40%, rgba(0,0,0,0.7))"></div>
    <dc-import name="Nav" current="contact" hint-size="100%,88px"></dc-import>
    <div class="m-inset" style="position: absolute; left: 40px; right: 40px; bottom: 48px; display: flex; flex-direction: column; gap: 20px">
      <h1 class="serif split" data-reveal="split" style="margin: 0; font-size: clamp(64px, 9vw, 136px); font-weight: 600; line-height: 0.95; letter-spacing: -0.04em; color: #fff"><sc-for list="{{ title }}" as="wd"><span class="wd"><sc-for list="{{ wd.chars }}" as="c"><span class="ch {{ c.d }}">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h1>
      <p data-reveal="1" style="margin: 0; max-width: 600px; font-size: 18px; line-height: 1.5; color: rgba(255,255,255,0.86)">{{ c.subtitle }}</p>
    </div>
  </section>

  <section class="m-sec" style="background: #fff; color: #0A0A0A; padding: 120px 40px 140px">
    <div style="max-width: 1360px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 64px">
      <form action="/api/contact" method="post" onSubmit="{{ submit }}" data-reveal="1" style="flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 22px">
        <h2 style="margin: 0 0 12px; font-size: clamp(36px, 4vw, 56px); font-weight: 600; letter-spacing: -0.05em; line-height: 1">{{ c.formTitle }}</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 22px">
          <label class="field"><span>{{ c.nameLabel }}</span><input type="text" name="name" autocomplete="name" placeholder="{{ c.namePlaceholder }}" required minlength="2" maxlength="120" aria-invalid="{{ bad.name }}"><em class="field-err">{{ err.name }}</em></label>
          <label class="field"><span>{{ c.emailLabel }}</span><input type="email" name="email" autocomplete="email" inputmode="email" placeholder="{{ c.emailPlaceholder }}" required maxlength="254" aria-invalid="{{ bad.email }}"><em class="field-err">{{ err.email }}</em></label>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 22px">
          <label class="field"><span>{{ c.companyLabel }}</span><input type="text" name="company" autocomplete="organization" placeholder="{{ c.companyPlaceholder }}" maxlength="160"></label>
          <label class="field"><span>{{ c.typeLabel }}</span>
            <select name="project">
              <sc-for list="{{ types }}" as="o" hint-placeholder-count="5"><option>{{ o }}</option></sc-for>
            </select>
          </label>
        </div>
        <label class="field"><span>{{ c.messageLabel }}</span><textarea name="message" rows="6" placeholder="{{ c.messagePlaceholder }}" required minlength="10" maxlength="5000" aria-invalid="{{ bad.message }}" style="resize: vertical"></textarea><em class="field-err">{{ err.message }}</em></label>
        <div class="hp" aria-hidden="true"><label>Leave this field empty<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
        <button type="submit" class="btn dark" disabled="{{ sending }}" aria-busy="{{ sending }}" style="width: 100%; min-height: 54px">{{ btnLabel }}</button>
        <p class="form-status {{ statusCls }}" role="status" aria-live="polite">{{ statusText }}<sc-if value="{{ showMail }}"> <a href="{{ mailto }}" style="text-decoration: underline">{{ c.emailDirect }}</a>.</sc-if></p>
      </form>

      <div data-reveal="1" style="flex: 1 1 320px; max-width: 460px; display: flex; flex-direction: column; gap: 28px">
        <div style="display: flex; flex-direction: column; gap: 10px">
          <span class="cap" style="color: #6B6B6B">{{ c.sideLabel }}</span>
          <p style="margin: 0; font-size: 17px; line-height: 1.55; color: #3A3A3A">{{ c.sideText }}</p>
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
  <dc-import name="Sections" items="{{ LY.slots.page }}" hint-size="100%,0px"></dc-import>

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
    const LY = TS.layout('contact', ['contact.page']);
    const splitW = TS.splitW, c = TS.c('contact.page');
    const L = TS.site.links, email = TS.site.email;
    const ui = TS.c('ui'), clean = (u) => String(u || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
    const rows = [
      [ui.labelEmail, email, 'mailto:' + email, '_self'],
      [ui.labelTalk, clean(L.talk), L.talk, '_blank'],
      [ui.labelInstagram, '@' + String(L.instagram || '').replace(/\/$/, '').split('/').pop(), L.instagram, '_blank'],
      [ui.labelLinkedIn, c.linkedinName || clean(L.linkedin), L.linkedin, '_blank']
    ].filter(([label, value, href]) => label && href && href !== 'mailto:').map(([label, value, href, target]) => ({ label, value, href, target }));
    const st = this.state, errs = st.errors || {};
    const statusText = {
      sent: c.success || 'Thank you. Your message is on its way.',
      mail: c.mailOpened || 'Your email app should open with the message ready to send.',
      error: st.error || c.errorText || 'Something went wrong and the message was not sent.'
    }[st.status] || '';
    return {
      LY,
      c, heroImg: TS.img(c.image), title: splitW(c.title), rows,
      types: TS.site.projectTypes,
      submit: (e) => this.submit(e),
      sending: st.sending,
      btnLabel: st.sending ? (c.sending || 'Sending…') : (c.button || 'Send message'),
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
