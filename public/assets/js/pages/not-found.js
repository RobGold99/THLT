DC.define("Page_NotFound", `<div class="ts-root" style="background: #0A0A0A">
  <dc-import name="Fx" hint-size="0px,0px"></dc-import>

  <section class="m-hero-sub" style="position: relative; min-height: 720px; overflow: hidden; background: #000; display: flex; align-items: flex-end">
    <img src="{{ img.src }}" alt="" aria-hidden="true" data-fx="y" data-s="180" style="position: absolute; inset: -90px 0; width: 100%; height: calc(100% + 180px); object-fit: cover; object-position: {{ img.pos }}; filter: grayscale(1) brightness(0.45)">
    <div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0) 40%, rgba(0,0,0,0.7))"></div>
    <dc-import name="Nav" current="" hint-size="100%,88px"></dc-import>
    <div class="m-px" style="position: relative; width: 100%; padding: 180px 40px 64px; display: flex; flex-direction: column; gap: 24px">
      <span class="cap" style="color: rgba(255,255,255,0.7)">{{ n.label }}</span>
      <h1 class="serif split" data-reveal="split" style="margin: 0; font-size: clamp(56px, 9vw, 136px); font-weight: 600; line-height: 0.95; letter-spacing: -0.04em; color: #fff"><sc-for list="{{ title }}" as="wd"><span class="wd"><sc-for list="{{ wd.chars }}" as="c"><span class="ch {{ c.d }}">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h1>
      <p data-reveal="1" style="margin: 0; max-width: 560px; font-size: 18px; line-height: 1.5; color: rgba(255,255,255,0.86)">{{ n.text }}</p>
      <div data-reveal="1" style="display: flex; gap: 12px; flex-wrap: wrap">
        <sc-for list="{{ buttons }}" as="b" hint-placeholder-count="3"><a href="{{ b.href }}" class="btn" style="color: #fff">{{ b.label }}</a></sc-for>
      </div>
    </div>
  </section>

  <dc-import name="Footer" cta="{{ false }}" hint-size="100%,760px"></dc-import>
</div>`, (function () {
class Component extends DCLogic {
  renderVals() {
    const splitW = (t) => { let k = 0; return t.split(' ').map((w, wi, arr) => ({ chars: w.split('').map((ch) => ({ c: ch, d: 'd' + Math.min(60, ++k) })), sp: wi < arr.length - 1 ? ' ' : '' })); };
    const n = TS.c('notfound.page');
    return { n, img: TS.img(n.image), title: splitW(n.title), buttons: (n.buttons || []).filter((b) => b && b.label && b.href) };
  }
}
return Component;
})());
DC.mount("Page_NotFound");
