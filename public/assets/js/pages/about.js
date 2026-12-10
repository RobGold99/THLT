DC.define("Page_About", `<div class="ts-root" style="background: #0A0A0A">
  <dc-import name="Fx" hint-size="0px,0px"></dc-import>

  <section class="m-hero-sub" style="position: relative; height: 720px; overflow: hidden; background: #000">
    <img src="{{ heroImg.src }}" srcset="{{ heroImg.srcset }}" sizes="100vw" alt="{{ heroImg.alt }}" data-fx="y" data-s="180" style="position: absolute; inset: -90px 0; width: 100%; height: calc(100% + 180px); object-fit: cover; object-position: {{ heroImg.pos }}; filter: grayscale(1) brightness(0.62) contrast(1.05)">
    <div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0) 40%, rgba(0,0,0,0.7))"></div>
    <dc-import name="Nav" current="about" hint-size="100%,88px"></dc-import>
    <div class="m-inset" style="position: absolute; left: 40px; right: 40px; bottom: 48px; display: flex; flex-direction: column; gap: 20px">
      <h1 class="serif split" data-reveal="split" style="margin: 0; font-size: clamp(64px, 9vw, 136px); font-weight: 600; line-height: 0.95; letter-spacing: -0.04em; color: #fff"><sc-for list="{{ title }}" as="wd"><span class="wd"><sc-for list="{{ wd.chars }}" as="c"><span class="ch {{ c.d }}">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h1>
      <p data-reveal="1" style="margin: 0; max-width: 620px; font-size: 18px; line-height: 1.5; color: rgba(255,255,255,0.86)">{{ hero.subtitle }}</p>
    </div>
  </section>
  <dc-import name="Sections" items="{{ LY.slots.hero }}" hint-size="100%,0px"></dc-import>

  <sc-if value="{{ LY.show.studio }}">
  <section id="studio" class="m-sec" style="background: #0A0A0A; color: #fff; padding: 140px 40px 120px">
    <div style="max-width: 1360px; margin: 0 auto; display: flex; flex-direction: column; gap: 72px">
      <div style="display: flex; flex-wrap: wrap; gap: 48px">
        <span class="cap" data-reveal="1" style="flex: 1 1 200px; max-width: 280px; color: #A3A3A3">{{ studio.label }}</span>
        <p data-words="1" style="flex: 999 1 560px; min-width: 0; margin: 0; font-size: clamp(30px, 3.4vw, 50px); font-weight: 600; line-height: 1.12; letter-spacing: -0.04em"><sc-for list="{{ words }}" as="w" hint-placeholder-count="24"><span class="w">{{ w }} </span></sc-for></p>
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 48px">
        <div class="hide-sm" style="flex: 1 1 200px; max-width: 280px"></div>
        <div class="m-1col" style="flex: 999 1 560px; min-width: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px">
          <sc-for list="{{ studioParas }}" as="sp" hint-placeholder-count="2"><p data-reveal="1" style="margin: 0; font-size: 17px; line-height: 1.6; color: rgba(255,255,255,0.8)">{{ sp }}</p></sc-for>
        </div>
      </div>
      <div data-reveal="img" class="m-h360" style="position: relative; height: 680px; overflow: hidden">
        <img src="{{ studioImg.src }}" srcset="{{ studioImg.srcset }}" sizes="100vw" alt="{{ studioImg.alt }}" loading="lazy" data-fx="y" data-s="140" style="position: absolute; inset: -70px 0; width: 100%; height: calc(100% + 140px); object-fit: cover; object-position: {{ studioImg.pos }}">
      </div>
    </div>
  </section>
  </sc-if>
  <dc-import name="Sections" items="{{ LY.slots.studio }}" hint-size="100%,0px"></dc-import>

  <sc-if value="{{ LY.show.values }}">
  <section id="values" class="m-px" style="background: #0A0A0A; color: #fff; padding: 40px 40px 160px">
    <div style="max-width: 1360px; margin: 0 auto; display: flex; flex-direction: column; gap: 48px">
      <div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap">
        <h2 class="split" data-reveal="split" style="margin: 0; font-size: clamp(40px, 5vw, 72px); font-weight: 600; letter-spacing: -0.05em; line-height: 1"><sc-for list="{{ valuesTitle }}" as="wd"><span class="wd"><sc-for list="{{ wd.chars }}" as="c"><span class="ch {{ c.d }}">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h2>
        <span class="cap" style="color: #A3A3A3">{{ valuesB.label }}</span>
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
  </sc-if>
  <dc-import name="Sections" items="{{ LY.slots.values }}" hint-size="100%,0px"></dc-import>

  <sc-if value="{{ LY.show.disciplines }}">
  <section id="disciplines" class="m-sec" style="background: #fff; color: #0A0A0A; padding: 160px 40px">
    <div style="max-width: 1360px; margin: 0 auto; display: flex; flex-direction: column; gap: 56px">
      <div style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 16px">
        <h2 class="split" data-reveal="split" style="margin: 0; font-size: clamp(40px, 5vw, 72px); font-weight: 600; letter-spacing: -0.05em; line-height: 1"><sc-for list="{{ discTitle }}" as="wd"><span class="wd"><sc-for list="{{ wd.chars }}" as="c"><span class="ch {{ c.d }}">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h2>
        <p data-reveal="1" style="margin: 0; max-width: 520px; font-size: 17px; line-height: 1.5; color: #5E5E5E">{{ disc.subtitle }}</p>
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
  </sc-if>
  <dc-import name="Sections" items="{{ LY.slots.disciplines }}" hint-size="100%,0px"></dc-import>

  <dc-import name="Footer" cta="{{ true }}" hint-size="100%,1800px"></dc-import>
</div>`, (function () {
class Component extends DCLogic {
  renderVals() {
    const LY = TS.layout('about', ['about.hero', 'about.studio', 'about.values', 'about.disciplines']);
    const splitW = TS.splitW;
    const hero = TS.c('about.hero'), studio = TS.c('about.studio'), valuesB = TS.c('about.values'), disc = TS.c('about.disciplines');
    const values = (valuesB.items || []).map((v, i) => ({ num: String(i + 1).padStart(2, '0'), title: v.title, body: v.body }));
    // the disciplines are the services, each linked to its projects
    const disciplines = TS.services.map((s) => ({
      num: s.num, title: s.title, href: s.projects[0] ? s.projects[0].href : '/work',
      label: s.projects[0] ? 'Open ' + s.projects[0].name + ' project' : 'See all work',
      projects: s.projects.map((p, i) => ({ name: p.name, href: p.href, dot: i === 0 ? 'none' : 'inline' }))
    }));
    return {
      LY,
      hero, studio, valuesB, disc, heroImg: TS.img(hero.image), studioImg: TS.img(studio.image),
      studioParas: (studio.paragraphs || []).filter(Boolean),
      title: splitW(hero.title), valuesTitle: splitW(valuesB.title), discTitle: splitW(disc.title),
      words: String(studio.statement || '').split(' '), values, disciplines
    };
  }
}
return Component;
})());
DC.mount("Page_About");
