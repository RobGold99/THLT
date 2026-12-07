DC.define("Page_Work", `<div class="ts-root" style="background: #0A0A0A">
  <dc-import name="Fx" hint-size="0px,0px"></dc-import>

  <section class="m-sec-top" style="position: relative; background: #0A0A0A; color: #fff; padding: 220px 40px 56px">
    <dc-import name="Nav" current="work" hint-size="100%,88px"></dc-import>
    <div style="max-width: 1360px; margin: 0 auto; display: flex; flex-direction: column; gap: 56px">
      <div style="display: flex; flex-direction: column; gap: 22px">
        <h1 class="serif split" data-reveal="split" style="margin: 0; font-size: clamp(64px, 9vw, 136px); font-weight: 600; line-height: 0.95; letter-spacing: -0.04em"><sc-for list="{{ title }}" as="wd"><span class="wd"><sc-for list="{{ wd.chars }}" as="c"><span class="ch {{ c.d }}">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h1>
        <p data-reveal="1" style="margin: 0; max-width: 560px; font-size: 18px; line-height: 1.5; color: rgba(255,255,255,0.8)">Brand identity, packaging and social design for businesses with something to stand for, from Addis Ababa to Antakya.</p>
      </div>
      <div data-reveal="1" style="display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap">
        <div role="group" aria-label="Filter projects" style="display: flex; gap: 8px; flex-wrap: wrap">
          <sc-for list="{{ tabs }}" as="t" hint-placeholder-count="4">
            <button class="tab {{ t.cls }}" onClick="{{ t.pick }}" aria-pressed="{{ t.on }}">{{ t.label }}</button>
          </sc-for>
        </div>
        <span class="serif" style="font-size: 28px; font-style: italic; color: rgba(255,255,255,0.75)">({{ count }})</span>
      </div>
    </div>
  </section>

  <dc-import name="ProjectList" filter="{{ filter }}" hint-size="100%,4100px"></dc-import>

  <dc-import name="Footer" cta="{{ false }}" hint-size="100%,760px"></dc-import>
</div>`, (function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    // the chosen filter is kept in the address (/work?filter=brand) so links and the back button keep it
    let f = 'all';
    try { f = new URLSearchParams(location.search).get('filter') || 'all'; } catch (e) {}
    if (!(TS.categories || []).some((c) => c.key === f)) f = 'all';
    this.state = { filter: f };
  }
  pick(k) {
    this.setState({ filter: k });
    try { history.replaceState(null, '', k === 'all' ? location.pathname : location.pathname + '?filter=' + k); } catch (e) {}
  }
  renderVals() {
    const splitW = (t) => { let k = 0; return t.split(' ').map((w, wi, arr) => ({ chars: w.split('').map((ch) => ({ c: ch, d: 'd' + Math.min(60, ++k) })), sp: wi < arr.length - 1 ? ' ' : '' })); };
    const f = this.state.filter;
    // tabs and counts come from the project data (src/data/projects.js)
    const cats = TS.categories || [];
    const tabs = cats.map(({ key: k, label }) => ({ label, on: k === f, cls: k === f ? 'on' : '', pick: () => this.pick(k) }));
    const cur = cats.find((c) => c.key === f) || { count: 0 };
    return { title: splitW('Selected Projects'), tabs, filter: f, count: String(cur.count).padStart(2, '0') };
  }
}
return Component;
})());
DC.mount("Page_Work");
