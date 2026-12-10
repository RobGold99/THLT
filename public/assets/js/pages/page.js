// A page made in the dashboard: a title (with an optional photo behind it) and its sections.
DC.define("Page_Custom", `<div class="ts-root" style="background: #0A0A0A">
  <dc-import name="Fx" hint-size="0px,0px"></dc-import>

  <section class="{{ heroCls }}" style="position: relative; min-height: {{ heroH }}; overflow: hidden; background: #000; display: flex; align-items: flex-end">
    <sc-if value="{{ img.src }}">
      <img src="{{ img.src }}" srcset="{{ img.srcset }}" sizes="100vw" alt="{{ img.alt }}" data-fx="y" data-s="180" style="position: absolute; inset: -90px 0; width: 100%; height: calc(100% + 180px); object-fit: cover; object-position: {{ img.pos }}; filter: {{ imgFilter }}">
      <div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0) 40%, rgba(0,0,0,0.7))"></div>
    </sc-if>
    <dc-import name="Nav" current="{{ navKey }}" hint-size="100%,88px"></dc-import>
    <div class="m-px" style="position: relative; width: 100%; padding: 220px 40px 56px; display: flex; flex-direction: column; gap: 20px">
      <h1 class="serif split" data-reveal="split" style="margin: 0; font-size: clamp(64px, 9vw, 136px); font-weight: 600; line-height: 0.95; letter-spacing: -0.04em; color: #fff"><sc-for list="{{ title }}" as="wd"><span class="wd"><sc-for list="{{ wd.chars }}" as="c"><span class="ch {{ c.d }}">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h1>
      <sc-if value="{{ pg.subtitle }}"><p data-reveal="1" style="margin: 0; max-width: 620px; font-size: 18px; line-height: 1.5; color: rgba(255,255,255,0.86)">{{ pg.subtitle }}</p></sc-if>
    </div>
  </section>

  <dc-import name="Sections" items="{{ pg.sections }}" hint-size="100%,0px"></dc-import>

  <dc-import name="Footer" cta="{{ pg.footerCta }}" hint-size="100%,1800px"></dc-import>
</div>`, (function () {
class Component extends DCLogic {
  renderVals() {
    const pg = TS.page.custom || { title: '', sections: [] };
    const photo = pg.heroStyle !== 'none' && pg.heroImage && pg.heroImage.src;
    return {
      pg, title: TS.splitW(pg.title), navKey: 'page-' + (pg.slug || ''),
      img: photo ? TS.img(pg.heroImage) : { src: '' },
      imgFilter: pg.heroStyle === 'color' ? 'brightness(0.78)' : 'grayscale(1) brightness(0.6) contrast(1.05)',
      heroCls: photo ? 'm-hero-sub' : '',
      heroH: photo ? '720px' : '0px'
    };
  }
}
return Component;
})());
DC.mount("Page_Custom");
