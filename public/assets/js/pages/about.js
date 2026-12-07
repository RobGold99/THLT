DC.define("Page_About", `<div class="ts-root" style="background: #0A0A0A">
  <dc-import name="Fx" hint-size="0px,0px"></dc-import>

  <section class="m-hero-sub" style="position: relative; height: 720px; overflow: hidden; background: #000">
    <img src="/assets/img/8347266c4447cbd8359176b9269afc9f.webp" alt="Defiance mark on textured fabric" data-fx="y" data-s="180" style="position: absolute; inset: -90px 0; width: 100%; height: calc(100% + 180px); object-fit: cover; filter: grayscale(1) brightness(0.62) contrast(1.05)">
    <div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0) 40%, rgba(0,0,0,0.7))"></div>
    <dc-import name="Nav" current="about" hint-size="100%,88px"></dc-import>
    <div class="m-inset" style="position: absolute; left: 40px; right: 40px; bottom: 48px; display: flex; flex-direction: column; gap: 20px">
      <h1 class="serif split" data-reveal="split" style="margin: 0; font-size: clamp(64px, 9vw, 136px); font-weight: 600; line-height: 0.95; letter-spacing: -0.04em; color: #fff"><sc-for list="{{ title }}" as="wd"><span class="wd"><sc-for list="{{ wd.chars }}" as="c"><span class="ch {{ c.d }}">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h1>
      <p data-reveal="1" style="margin: 0; max-width: 620px; font-size: 18px; line-height: 1.5; color: rgba(255,255,255,0.86)">Design should have a purpose, a foundation, and a reason to exist. Everything we make starts there.</p>
    </div>
  </section>

  <section class="m-sec" style="background: #0A0A0A; color: #fff; padding: 140px 40px 120px">
    <div style="max-width: 1360px; margin: 0 auto; display: flex; flex-direction: column; gap: 72px">
      <div style="display: flex; flex-wrap: wrap; gap: 48px">
        <span class="cap" data-reveal="1" style="flex: 1 1 200px; max-width: 280px; color: #A3A3A3">The studio</span>
        <p data-words="1" style="flex: 999 1 560px; min-width: 0; margin: 0; font-size: clamp(30px, 3.4vw, 50px); font-weight: 600; line-height: 1.12; letter-spacing: -0.04em"><sc-for list="{{ words }}" as="w" hint-placeholder-count="24"><span class="w">{{ w }} </span></sc-for></p>
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 48px">
        <div class="hide-sm" style="flex: 1 1 200px; max-width: 280px"></div>
        <div class="m-1col" style="flex: 999 1 560px; min-width: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px">
          <p data-reveal="1" style="margin: 0; font-size: 17px; line-height: 1.6; color: rgba(255,255,255,0.8)">At TEHLET, we explore how design adapts across different contexts and real-world scenarios. We begin with the bigger picture, not the logo. We take the time to understand what a business stands for, where it wants to go, and what it needs to communicate.</p>
          <p data-reveal="1" style="margin: 0; font-size: 17px; line-height: 1.6; color: rgba(255,255,255,0.8)">Because good design should do more than look appealing; it should have a purpose, a foundation, and a reason to exist. Once that clarity is established, the design becomes a natural extension of the vision.</p>
        </div>
      </div>
      <div data-reveal="img" class="m-h360" style="position: relative; height: 680px; overflow: hidden">
        <img src="/assets/img/8f1b4ba0043556724ebda4cc121285fd.webp" alt="Antachia Gold banner hanging under a timber lattice ceiling" data-fx="y" data-s="140" style="position: absolute; inset: -70px 0; width: 100%; height: calc(100% + 140px); object-fit: cover">
      </div>
    </div>
  </section>

  <section class="m-px" style="background: #0A0A0A; color: #fff; padding: 40px 40px 160px">
    <div style="max-width: 1360px; margin: 0 auto; display: flex; flex-direction: column; gap: 48px">
      <div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap">
        <h2 class="split" data-reveal="split" style="margin: 0; font-size: clamp(40px, 5vw, 72px); font-weight: 600; letter-spacing: -0.05em; line-height: 1"><sc-for list="{{ valuesTitle }}" as="wd"><span class="wd"><sc-for list="{{ wd.chars }}" as="c"><span class="ch {{ c.d }}">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h2>
        <span class="cap" style="color: #A3A3A3">Our values</span>
      </div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 16px">
        <sc-for list="{{ values }}" as="v" hint-placeholder-count="4">
          <div class="val" data-reveal="1" style="min-height: 300px; padding: 28px; border: 1px solid rgba(255,255,255,0.16); display: flex; flex-direction: column; justify-content: space-between; gap: 32px">
            <div style="display: flex; justify-content: space-between; gap: 16px"><span class="serif" style="font-size: 30px; font-weight: 500; letter-spacing: -0.02em">{{ v.title }}</span><span class="cap">{{ v.num }}</span></div>
            <p style="margin: 0; font-size: 15px; line-height: 1.55; opacity: 0.82">{{ v.body }}</p>
          </div>
        </sc-for>
      </div>
    </div>
  </section>

  <section class="m-sec" style="background: #fff; color: #0A0A0A; padding: 160px 40px">
    <div style="max-width: 1360px; margin: 0 auto; display: flex; flex-direction: column; gap: 56px">
      <div style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 16px">
        <h2 class="split" data-reveal="split" style="margin: 0; font-size: clamp(40px, 5vw, 72px); font-weight: 600; letter-spacing: -0.05em; line-height: 1"><sc-for list="{{ discTitle }}" as="wd"><span class="wd"><sc-for list="{{ wd.chars }}" as="c"><span class="ch {{ c.d }}">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h2>
        <p data-reveal="1" style="margin: 0; max-width: 520px; font-size: 17px; line-height: 1.5; color: #5E5E5E">Four disciplines, one foundation, applied across every project we take on.</p>
      </div>
      <div>
        <sc-for list="{{ disciplines }}" as="d" hint-placeholder-count="4">
          <div class="c-row" style="min-height: 96px">
            <a href="{{ d.href }}" style="display: flex; align-items: baseline; gap: 32px"><span class="cap" style="color: #6B6B6B">{{ d.num }}</span><span class="serif" style="font-size: clamp(30px, 3.4vw, 48px); font-weight: 500; letter-spacing: -0.03em">{{ d.title }}</span></a>
            <span style="display: flex; align-items: center; gap: 24px">
              <span class="hide-sm" style="display: flex; align-items: center; gap: 6px; font-size: 15px; color: #5E5E5E">
                <sc-for list="{{ d.projects }}" as="p" hint-placeholder-count="2"><span style="display: flex; align-items: center; gap: 6px"><span style="display: {{ p.dot }}">·</span><a href="{{ p.href }}" class="disc-link" style="min-height: 32px; display: flex; align-items: center">{{ p.name }}</a></span></sc-for>
              </span>
              <a href="{{ d.href }}" aria-label="{{ d.label }}" style="width: 32px; height: 32px; display: flex; align-items: center; justify-content: center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"></path></svg></a>
            </span>
          </div>
        </sc-for>
        <div class="faq-line"></div>
      </div>
    </div>
  </section>

  <dc-import name="Footer" cta="{{ true }}" hint-size="100%,1800px"></dc-import>
</div>`, (function () {
class Component extends DCLogic {
  renderVals() {
    const splitW = (t) => { let k = 0; return t.split(' ').map((w, wi, arr) => ({ chars: w.split('').map((ch) => ({ c: ch, d: 'd' + Math.min(60, ++k) })), sp: wi < arr.length - 1 ? ' ' : '' })); };
    const statement = 'TEHLET is a creative space where thoughtful design blends with tech to create experiences that feel as good as they function.';
    const values = [
      ['01', 'Purpose First', 'Good design should do more than look appealing. Every mark, colour and word we choose has a reason to exist.'],
      ['02', 'A Real Foundation', 'We start with what a business stands for and where it wants to go, so the design grows from something solid.'],
      ['03', 'Built for Context', 'We test how work adapts across contexts and real-world scenarios: shelf, street, storefront, feed and screen.'],
      ['04', 'Made to Function', 'Design and technology meet in experiences that feel as good as they function, for the people who use them.']
    ].map(([num, title, body]) => ({ num, title, body }));
    const pages = {};
    TS.projects.forEach((p) => { pages[p.name] = p.href; });
    const disciplines = [
      ['01', 'Brand Identity', ['Blue Oven', 'Defiance', 'Kora']],
      ['02', 'Package Design', ['Antachia Gold', 'Kora']],
      ['03', 'Social & Campaigns', ['Queens Custom', 'Antachia Gold']],
      ['04', 'Digital Experience', ['Antachia Gold']]
    ].map(([num, title, names]) => ({
      num, title, href: pages[names[0]], label: 'Open ' + names[0] + ' project',
      projects: names.map((n, i) => ({ name: n, href: pages[n], dot: i === 0 ? 'none' : 'inline' }))
    }));
    return {
      title: splitW('About Tehlet'), valuesTitle: splitW('What we stand on.'), discTitle: splitW('What we do.'),
      words: statement.split(' '), values, disciplines
    };
  }
}
return Component;
})());
DC.mount("Page_About");
