DC.define("Page_Main", `<div class="ts-root" data-intro="curtain" style="background: #0A0A0A">
  <dc-import name="Fx" hint-size="0px,0px"></dc-import>

  <!-- ============ HERO: changing mockups + horizontal counter ============ -->
  <section id="home" class="m-hero" style="position: relative; height: 900px; overflow: hidden; background: #000">
    <div style="position: absolute; inset: 0; overflow: hidden">
      <div class="hs-track" style="transform: {{ slideTf }}">
        <sc-for list="{{ slides }}" as="s" hint-placeholder-count="5">
          <div class="hs-slide {{ s.cls }}"><img src="{{ s.img }}" srcset="{{ s.srcset }}" sizes="100vw" alt="{{ s.alt }}" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: {{ s.pos }}"></div>
        </sc-for>
      </div>
    </div>
    <div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.22) 38%, rgba(0,0,0,0.28) 60%, rgba(0,0,0,0.78) 100%)"></div>
    <svg aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.16; mix-blend-mode: overlay; pointer-events: none"><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"></feTurbulence></filter><rect width="100%" height="100%" filter="url(#grain)"></rect></svg>

    <dc-import name="Nav" current="home" hint-size="100%,88px"></dc-import>

    <div class="m-hero-title" style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; padding: 0 24px; pointer-events: none">
      <h1 class="serif hero-h1 m-hero-h1 pt-host" style="margin: 0; font-size: clamp(72px, 14.5vw, 224px); font-weight: 600; line-height: 1; letter-spacing: -0.045em; color: #fff; text-align: center; white-space: nowrap; pointer-events: auto"><span data-ptext="1">{{ hero.title }}</span><canvas data-particles="1" aria-hidden="true"></canvas></h1>
    </div>

    <div class="hero-fade m-inset m-hero-bot" style="position: absolute; left: 40px; right: 40px; bottom: 40px; display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 32px">
      <div style="display: flex; flex-direction: column; gap: 18px; flex: 0 1 360px">
        <p class="serif m-cs" style="margin: 0; font-size: 52px; font-weight: 500; line-height: 1; letter-spacing: -0.03em">{{ hero.subtitle }}</p>
        <p class="cap" style="margin: 0; line-height: 1.7; color: rgba(255,255,255,0.88)"><sc-for list="{{ heroLines }}" as="ln" hint-placeholder-count="3"><span style="display: block">{{ ln }}</span></sc-for></p>
      </div>

      <div style="flex: 0 1 300px; display: flex; flex-direction: column; gap: 10px">
        <div style="display: flex; align-items: center; gap: 14px">
          <span class="cap" style="font-variant-numeric: tabular-nums">{{ slideNum }}</span>
          <div style="flex: 1; display: flex; gap: 6px">
            <sc-for list="{{ slides }}" as="s" hint-placeholder-count="5">
              <button onClick="{{ s.go }}" aria-label="{{ s.label }}" style="flex: 1; height: 24px; display: flex; align-items: center"><span class="seg {{ s.seg }}"><i></i></span></button>
            </sc-for>
          </div>
          <span class="cap" style="color: rgba(255,255,255,0.6)">{{ slideTotal }}</span>
        </div>
        <a href="{{ slideCur.href }}" style="display: flex; justify-content: space-between; gap: 12px">
          <span style="font-size: 15px; font-weight: 600">{{ slideCur.name }}</span>
          <span class="cap" style="color: rgba(255,255,255,0.75)">{{ slideCur.type }}</span>
        </a>
      </div>

      <div style="flex: 0 1 340px; padding: 18px 20px 20px; background: rgba(0,0,0,0.5); backdrop-filter: blur(5px); -webkit-backdrop-filter: blur(5px); display: flex; flex-direction: column; gap: 14px">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px">
          <div style="display: flex; gap: 4px">
            <button onClick="{{ prevSvc }}" aria-label="Previous service" style="width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; color: #fff"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 18l-6-6 6-6"></path></svg></button>
            <button onClick="{{ nextSvc }}" aria-label="Next service" style="width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; color: #fff"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18l6-6-6-6"></path></svg></button>
          </div>
          <span class="cap" style="color: rgba(255,255,255,0.8)">{{ svcCur.num }}/{{ svcTotal }}</span>
        </div>
        <div style="height: 2px; background: rgba(255,255,255,0.2)"><div style="height: 2px; background: #fff; transition: width .9s cubic-bezier(.16,1,.3,1); width: {{ svcBar }}"></div></div>
        <a href="#{{ svcCur.id }}" style="display: flex; flex-direction: column; gap: 6px">
          <span style="font-size: 20px; font-weight: 600; letter-spacing: -0.03em">{{ svcCur.title }}</span>
          <span style="font-size: 15px; font-weight: 500; line-height: 1.4; color: rgba(255,255,255,0.78)">{{ svcCur.short }}</span>
        </a>
      </div>
    </div>
  </section>
  <dc-import name="Sections" items="{{ LY.slots.hero }}" hint-size="100%,0px"></dc-import>

  <!-- ============ INTRO ============ -->
  <sc-if value="{{ LY.show.intro }}">
  <section id="about" class="m-sec" style="background: #0A0A0A; padding: 140px 40px 160px">
    <div style="max-width: 1360px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 64px">
      <div style="flex: 1 1 260px; max-width: 300px; display: flex; flex-direction: column; gap: 28px">
        <div data-reveal="img" style="position: relative; aspect-ratio: 1 / 1; overflow: hidden">
          <img src="{{ introImg.src }}" srcset="{{ introImg.srcset }}" sizes="300px" alt="{{ introImg.alt }}" data-fx="y" data-s="70" style="position: absolute; inset: -35px 0; width: 100%; height: calc(100% + 70px); object-fit: cover; object-position: {{ introImg.pos }}">
          <span class="serif" style="position: absolute; left: 18px; bottom: 14px; font-size: 26px; font-style: italic; color: #fff">{{ intro.caption }}</span>
        </div>
        <a href="/about" class="btn" style="align-self: flex-start; color: #fff"><span class="roll"><sc-for list="{{ moreLetters }}" as="l"><span class="l" data-ch="{{ l }}">{{ l }}</span></sc-for></span></a>
        <div data-fx="rot" data-s="160" style="width: 150px; height: 150px; margin-top: 24px">
          <svg class="spin" viewBox="0 0 567.44 567.44" width="150" height="150" role="img" aria-label="{{ stampLabel }}">
            <defs><path id="stampCircle" d="M283.72,283.72 m-198,0 a198,198 0 1,1 396,0 a198,198 0 1,1 -396,0"></path></defs>
            <circle cx="283.72" cy="283.72" r="283.72" fill="{{ accent }}"></circle>
            <text fill="#fff" style="font-family: 'Instrument Sans', Helvena, sans-serif; font-size: 64px; letter-spacing: 0"><textPath href="#stampCircle" textLength="1236" lengthAdjust="spacing">{{ intro.stamp }}</textPath></text>
            <g transform="translate(156.76 195.27)" fill="#fff"><polygon points="53.41 167.21 64.21 176.89 118.18 128.47 107.38 118.79 64.21 157.52 21.62 119.3 10.82 128.99 53.41 167.2"></polygon><polygon points="64.21 19.38 107.38 58.11 118.18 48.42 64.21 0 53.41 9.69 10.82 47.9 21.62 57.59 64.21 19.38"></polygon><path d="M253.93,57.59l-10.8-9.69L189.72,0l-53.95,48.42,10.78,9.69,43.18-38.74,42.6,38.22-23.6,21.17-17.87-16.03l-10.8-9.67c-9.55,8.57-19.11,17.14-28.66,25.71-8.14-7.31-16.29-14.61-24.43-21.92-3.6,3.23-7.19,6.45-10.79,9.68-4.55,4.08-9.1,8.16-13.65,12.24-9.56-8.57-19.12-17.14-28.68-25.71l-10.78,9.67-17.88,16.03L10.8,47.9,0,57.59l34.4,30.85L0,119.29l10.8,9.69,34.39-30.86,17.88,16.04,10.78,9.67c9.56-8.57,19.11-17.14,28.67-25.72,8.15,7.31,16.29,14.62,24.44,21.93,3.6-3.23,7.2-6.46,10.8-9.69,4.54-4.08,9.09-8.16,13.64-12.24,9.55,8.57,19.11,17.14,28.66,25.71l10.8-9.67,17.88-16.04,34.39,30.86,10.8-9.69-34.4-30.85,34.4-30.85ZM73.88,104.48l-17.88-16.04,17.87-16.04c5.96,5.35,11.92,10.7,17.88,16.04-5.96,5.35-11.91,10.69-17.87,16.04ZM126.97,100.68c-4.55-4.08-9.1-8.16-13.64-12.24,4.55-4.08,9.1-8.16,13.64-12.24,4.55,4.08,9.09,8.16,13.64,12.24-4.55,4.08-9.09,8.16-13.64,12.24ZM180.06,104.48c-5.96-5.34-11.91-10.69-17.87-16.03,5.96-5.35,11.92-10.69,17.87-16.04l17.87,16.03-17.88,16.03Z"></path><polygon points="189.73 157.53 146.55 118.79 135.77 128.47 189.72 176.89 243.13 128.99 232.33 119.3 189.73 157.53"></polygon></g>
          </svg>
        </div>
      </div>
      <div style="flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 48px">
        <sc-for list="{{ introParas }}" as="para" hint-placeholder-count="2"><p data-words="1" style="margin: 0; font-size: clamp(30px, 3.4vw, 50px); font-weight: 600; line-height: 1.12; letter-spacing: -0.04em"><sc-for list="{{ para }}" as="w" hint-placeholder-count="20"><span class="w">{{ w }} </span></sc-for></p></sc-for>
        <div data-reveal="1" style="display: flex; align-items: center; gap: 14px">
          <span style="width: 44px; height: 44px; border-radius: 50%; background: #fff; color: #0A0A0A; display: flex; align-items: center; justify-content: center"><svg viewBox="0 0 253.93 176.89" width="24" height="17" fill="currentColor" aria-hidden="true"><polygon points="53.41 167.21 64.21 176.89 118.18 128.47 107.38 118.79 64.21 157.52 21.62 119.3 10.82 128.99 53.41 167.2"></polygon><polygon points="64.21 19.38 107.38 58.11 118.18 48.42 64.21 0 53.41 9.69 10.82 47.9 21.62 57.59 64.21 19.38"></polygon><path d="M253.93,57.59l-10.8-9.69L189.72,0l-53.95,48.42,10.78,9.69,43.18-38.74,42.6,38.22-23.6,21.17-17.87-16.03l-10.8-9.67c-9.55,8.57-19.11,17.14-28.66,25.71-8.14-7.31-16.29-14.61-24.43-21.92-3.6,3.23-7.19,6.45-10.79,9.68-4.55,4.08-9.1,8.16-13.65,12.24-9.56-8.57-19.12-17.14-28.68-25.71l-10.78,9.67-17.88,16.03L10.8,47.9,0,57.59l34.4,30.85L0,119.29l10.8,9.69,34.39-30.86,17.88,16.04,10.78,9.67c9.56-8.57,19.11-17.14,28.67-25.72,8.15,7.31,16.29,14.62,24.44,21.93,3.6-3.23,7.2-6.46,10.8-9.69,4.54-4.08,9.09-8.16,13.64-12.24,9.55,8.57,19.11,17.14,28.66,25.71l10.8-9.67,17.88-16.04,34.39,30.86,10.8-9.69-34.4-30.85,34.4-30.85ZM73.88,104.48l-17.88-16.04,17.87-16.04c5.96,5.35,11.92,10.7,17.88,16.04-5.96,5.35-11.91,10.69-17.87,16.04ZM126.97,100.68c-4.55-4.08-9.1-8.16-13.64-12.24,4.55-4.08,9.1-8.16,13.64-12.24,4.55,4.08,9.09,8.16,13.64,12.24-4.55,4.08-9.09,8.16-13.64,12.24ZM180.06,104.48c-5.96-5.34-11.91-10.69-17.87-16.03,5.96-5.35,11.92-10.69,17.87-16.04l17.87,16.03-17.88,16.03Z"></path><polygon points="189.73 157.53 146.55 118.79 135.77 128.47 189.72 176.89 243.13 128.99 232.33 119.3 189.73 157.53"></polygon></svg></span>
          <div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 14px; font-weight: 600">{{ intro.badgeTitle }}</span><span style="font-size: 13px; color: #9A9A9A">{{ intro.badgeText }}</span></div>
        </div>
      </div>
    </div>
  </section>
  </sc-if>
  <dc-import name="Sections" items="{{ LY.slots.intro }}" hint-size="100%,0px"></dc-import>

  <!-- ============ WORK ============ -->
  <sc-if value="{{ LY.show.work }}">
  <section id="work" style="background: #0A0A0A">
    <div class="m-px" style="padding: 0 40px 40px; display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap; max-width: 1440px; margin: 0 auto">
      <h2 class="split" data-reveal="split" style="margin: 0; font-size: clamp(40px, 4.4vw, 64px); font-weight: 600; letter-spacing: -0.05em; line-height: 1"><sc-for list="{{ workTitle }}" as="wd"><span class="wd"><sc-for list="{{ wd.chars }}" as="c"><span class="ch {{ c.d }}">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h2>
      <a href="/work" class="btn" style="color: #fff"><span class="roll"><sc-for list="{{ allWorkLetters }}" as="l"><span class="l" data-ch="{{ l }}">{{ l }}</span></sc-for></span></a>
    </div>
    <dc-import name="ProjectList" filter="all" hint-size="100%,4100px"></dc-import>
  </section>
  </sc-if>
  <dc-import name="Sections" items="{{ LY.slots.work }}" hint-size="100%,0px"></dc-import>

  <!-- ============ PROCESS ============ -->
  <sc-if value="{{ LY.show.process }}">
  <section id="process" class="m-sec" style="background: #0A0A0A; padding: 160px 40px 140px">
    <div style="max-width: 1360px; margin: 0 auto; display: flex; flex-direction: column; gap: 64px">
      <h2 class="split" data-reveal="split" style="margin: 0; font-size: clamp(40px, 5vw, 72px); font-weight: 600; letter-spacing: -0.05em; line-height: 1.02; max-width: 960px"><sc-for list="{{ procTitle }}" as="wd"><span class="wd"><sc-for list="{{ wd.chars }}" as="c"><span class="ch {{ c.d }}">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h2>
      <div style="display: flex; flex-direction: column">
        <sc-for list="{{ steps }}" as="s" hint-placeholder-count="5">
          <div class="row-line {{ s.cls }}" data-proc="{{ s.idx }}">
            <button onClick="{{ s.toggle }}" aria-expanded="{{ s.open }}" class="m-proc" style="width: 100%; min-height: 76px; padding: 20px 0; display: grid; grid-template-columns: 120px 1fr auto; align-items: center; gap: 24px; text-align: left; color: {{ s.color }}; transition: color .5s">
              <span class="cap">{{ s.num }}</span>
              <span style="font-size: clamp(24px, 2.2vw, 34px); font-weight: 500; letter-spacing: -0.04em">{{ s.title }}</span>
              <span class="cap hide-sm">{{ s.tag }}</span>
            </button>
            <div class="reveal-body"><div><p class="m-proc-body" style="margin: 0 0 30px 144px; max-width: 580px; font-size: 17px; line-height: 1.55; color: rgba(255,255,255,0.78)">{{ s.body }}</p></div></div>
          </div>
        </sc-for>
        <div class="row-line"></div>
      </div>
    </div>
  </section>
  </sc-if>
  <dc-import name="Sections" items="{{ LY.slots.process }}" hint-size="100%,0px"></dc-import>

  <!-- ============ SERVICES (stacked, detailed) ============ -->
  <sc-if value="{{ LY.show.services }}">
  <section id="services" class="m-sec" style="background: #0A0A0A; padding: 120px 40px 140px">
    <div style="max-width: 1240px; margin: 0 auto">
      <div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 32px; flex-wrap: wrap; margin-bottom: 72px">
        <h2 class="split" data-reveal="split" style="margin: 0; font-size: clamp(40px, 5vw, 72px); font-weight: 600; letter-spacing: -0.05em; line-height: 1; max-width: 760px"><sc-for list="{{ svcTitle }}" as="wd"><span class="wd"><sc-for list="{{ wd.chars }}" as="c"><span class="ch {{ c.d }}">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h2>
        <p data-reveal="1" style="margin: 0; max-width: 380px; font-size: 17px; line-height: 1.5; color: #A3A3A3">{{ svcBlock.intro }}</p>
      </div>
      <div style="display: flex; flex-direction: column; gap: 64px">
        <sc-for list="{{ services }}" as="v" hint-placeholder-count="4">
          <article id="{{ v.id }}" class="card {{ v.cls }}" style="scroll-margin-top: 96px; background: #EEEEEC; color: #0A0A0A; min-height: 560px; display: flex; flex-wrap: wrap; box-shadow: 0 30px 80px rgba(0,0,0,0.45)">
            <div class="m-card-in" style="flex: 1 1 420px; min-width: 0; padding: 40px; display: flex; flex-direction: column; gap: 26px">
              <div style="display: flex; justify-content: space-between; gap: 16px"><span class="cap" style="color: #5E5E5E">{{ svcBlock.cardLabel }}</span><span class="cap">{{ svcBlock.cardPrefix }} {{ v.num }}</span></div>
              <h3 class="serif" style="margin: 0; font-size: clamp(40px, 4vw, 60px); font-weight: 500; line-height: 1; letter-spacing: -0.03em">{{ v.title }}</h3>
              <p style="margin: 0; font-size: 16px; line-height: 1.6; color: #3A3A3A; max-width: 520px">{{ v.body }}</p>
              <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 24px">
                <sc-for list="{{ v.deliver }}" as="d" hint-placeholder-count="4"><span style="font-size: 14px; font-weight: 600; padding-top: 10px; border-top: 1px solid #CFCFCC">{{ d }}</span></sc-for>
              </div>
              <div style="margin-top: auto; display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap">
                <div style="display: flex; flex-direction: column; gap: 4px"><sc-if value="{{ v.seen }}"><span class="cap" style="color: #5E5E5E">{{ svcBlock.seenLabel }}</span><span class="serif" style="font-size: 20px; font-weight: 500">{{ v.seen }}</span></sc-if></div>
                <a href="/contact" class="btn dark">{{ svcBlock.button }}</a>
              </div>
            </div>
            <div class="m-card-img" style="flex: 1 1 380px; min-height: 360px; position: relative; overflow: hidden">
              <img src="{{ v.img }}" srcset="{{ v.srcset }}" sizes="(max-width: 760px) 100vw, 620px" alt="{{ v.alt }}" loading="lazy" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: {{ v.pos }}">
            </div>
          </article>
        </sc-for>
      </div>
    </div>
  </section>
  </sc-if>
  <dc-import name="Sections" items="{{ LY.slots.services }}" hint-size="100%,0px"></dc-import>

  <!-- ============ FAQ ============ -->
  <sc-if value="{{ LY.show.faq }}">
  <section id="faq" class="m-sec" style="background: #fff; color: #0A0A0A; padding: 160px 40px">
    <div style="max-width: 1360px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 64px">
      <div style="flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 48px">
        <div style="display: flex; flex-direction: column; gap: 14px">
          <h2 class="split" data-reveal="split" style="margin: 0; font-size: clamp(40px, 5vw, 72px); font-weight: 600; letter-spacing: -0.05em; line-height: 1"><sc-for list="{{ faqTitle }}" as="wd"><span class="wd"><sc-for list="{{ wd.chars }}" as="c"><span class="ch {{ c.d }}">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h2>
          <p data-reveal="1" style="margin: 0; font-size: 17px; color: #5E5E5E">{{ faq.subtitle }}</p>
        </div>
        <div>
          <sc-for list="{{ faqs }}" as="f" hint-placeholder-count="4">
            <div class="faq-line {{ f.cls }}">
              <button onClick="{{ f.toggle }}" aria-expanded="{{ f.open }}" style="width: 100%; min-height: 68px; padding: 18px 0; display: flex; justify-content: space-between; align-items: center; gap: 24px; text-align: left">
                <span style="font-size: 20px; font-weight: 600; letter-spacing: -0.03em">{{ f.q }}</span>
                <svg class="plus" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 4v16M4 12h16"></path></svg>
              </button>
              <div class="reveal-body"><div><p style="margin: 0 0 24px; max-width: 640px; font-size: 16px; line-height: 1.6; color: #4A4A4A">{{ f.a }}</p></div></div>
            </div>
          </sc-for>
          <div class="faq-line"></div>
        </div>
      </div>
      <div data-reveal="1" style="flex: 1 1 260px; max-width: 340px; display: flex; flex-direction: column; gap: 18px">
        <div style="aspect-ratio: 4 / 3; overflow: hidden"><img src="{{ faqImg.src }}" srcset="{{ faqImg.srcset }}" sizes="340px" alt="{{ faqImg.alt }}" loading="lazy" style="width: 100%; height: 100%; object-fit: cover; object-position: {{ faqImg.pos }}"></div>
        <p style="margin: 0; font-size: 16px; font-weight: 500; line-height: 1.4">{{ faq.text }}</p>
        <a href="/contact" class="btn dark" style="align-self: flex-start">{{ faq.button }}</a>
      </div>
    </div>
  </section>
  </sc-if>
  <dc-import name="Sections" items="{{ LY.slots.faq }}" hint-size="100%,0px"></dc-import>

  <dc-import name="Footer" cta="{{ true }}" hint-size="100%,1800px"></dc-import>
</div>`, (function () {
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { svc: 0, slide: 0, proc: 0, faq: 0 }; }
  componentDidMount() {
    this.startTimers();
    // process list follows the scroll: the step crossing the middle of the screen opens (hover takes over for a moment)
    this.hoverAt = 0;
    this.onProcScroll = () => {
      if (this.procRaf) return;
      this.procRaf = requestAnimationFrame(() => {
        this.procRaf = 0;
        if (Date.now() - this.hoverAt < 1200) return;
        const rows = document.querySelectorAll('[data-proc]');
        if (!rows.length) return;
        const H = window.innerHeight || 800, line = H * 0.5;
        const first = rows[0].getBoundingClientRect(), last = rows[rows.length - 1].getBoundingClientRect();
        if (last.bottom < 0 || first.top > H) return;
        let pick = 0;
        rows.forEach((r, i) => { if (r.getBoundingClientRect().top < line) pick = i; });
        if (pick !== this.state.proc) this.setState({ proc: pick });
      });
    };
    window.addEventListener('scroll', this.onProcScroll, { passive: true });
    // hovering a step opens it, like a pointer-driven accordion
    this.onProcOver = (e) => {
      const row = e.target.closest && e.target.closest('[data-proc]');
      if (!row) return;
      this.hoverAt = Date.now();
      const i = +row.getAttribute('data-proc');
      if (i !== this.state.proc) this.setState({ proc: i });
    };
    document.addEventListener('mouseover', this.onProcOver);
  }
  componentWillUnmount() { clearInterval(this.iv1); clearInterval(this.iv2); window.removeEventListener('scroll', this.onProcScroll); document.removeEventListener('mouseover', this.onProcOver); cancelAnimationFrame(this.procRaf); }
  startTimers() {
    clearInterval(this.iv1); clearInterval(this.iv2);
    this.iv1 = setInterval(() => this.setState((s) => ({ slide: (s.slide + 1) % Math.max(1, TS.projects.filter((p) => p.featured !== false).length || TS.projects.length) })), 6000);
    this.iv2 = setInterval(() => this.setState((s) => ({ svc: (s.svc + 1) % Math.max(1, TS.services.length) })), 5200);
  }
  renderVals() {
    const LY = TS.layout('home', ['home.hero', 'home.intro', 'home.work', 'home.process', 'home.services', 'home.faq']);
    const split = (t) => t.split('');
    const splitW = TS.splitW;
    const hero = TS.c('home.hero'), intro = TS.c('home.intro'), work = TS.c('home.work');
    const proc = TS.c('home.process'), svcBlock = TS.c('home.services'), faqB = TS.c('home.faq');
    // one slide per featured project
    const featured = TS.projects.filter((p) => p.featured !== false);
    const list = featured.length ? featured : TS.projects;
    const cur = Math.min(this.state.slide, Math.max(0, list.length - 1));
    const slides = list.map((p, i) => ({
      name: p.name, type: p.type, img: p.img, srcset: p.srcset, pos: p.pos, alt: p.alt, href: p.href, label: 'Show ' + p.name,
      cls: i === cur ? 'on' : '', seg: i === cur ? 'on' : (i < cur ? 'done' : ''),
      go: () => { this.setState({ slide: i }); this.startTimers(); }
    }));

    const services = TS.services.map((v, i) => ({ ...v, cls: 'c' + (i % 4) }));
    const nSvc = Math.max(1, services.length);

    const steps = (proc.steps || []).map((st, i) => {
      const open = this.state.proc === i;
      return { num: String(i + 1).padStart(3, '0'), title: st.title, tag: st.tag, body: st.body, open, idx: String(i), cls: open ? 'open' : '', color: open ? '#FFFFFF' : '#7A7A7A',
        toggle: () => { this.hoverAt = Date.now(); this.setState({ proc: i }); } };
    });

    const faqs = (faqB.items || []).map((f, i) => {
      const open = this.state.faq === i;
      return { q: f.q, a: f.a, open, cls: open ? 'open' : '', toggle: () => this.setState({ faq: open ? -1 : i }) };
    });

    const s = this.state.svc % nSvc;
    return {
      LY,
      accent: this.props.accent ?? '#2438C8',
      hero, heroLines: (hero.lines || []).filter(Boolean), intro, introImg: TS.img(intro.image), stampLabel: (TS.site.name || 'Tehlet') + ' stamp: ' + (intro.stamp || ''),
      introParas: (intro.paragraphs || []).filter(Boolean).map((t) => t.split(' ')),
      slides, slideCur: slides[cur] || {}, slideNum: String(cur + 1).padStart(2, '0'), slideTotal: String(slides.length).padStart(2, '0'), slideTf: 'translateX(' + (-cur * 100) + '%)',
      services, steps, faqs, svcBlock, faq: faqB, faqImg: TS.img(faqB.image),
      workTitle: splitW(work.title), procTitle: splitW(proc.title),
      svcTitle: splitW(svcBlock.title), faqTitle: splitW(faqB.title),
      moreLetters: split(String(intro.button || '').toUpperCase()), allWorkLetters: split(String(work.button || '').toUpperCase()),
      svcCur: services[s] || {}, svcTotal: String(services.length).padStart(2, '0'), svcBar: ((s + 1) / nSvc * 100) + '%',
      prevSvc: () => this.setState((x) => ({ svc: (x.svc + nSvc - 1) % nSvc })),
      nextSvc: () => this.setState((x) => ({ svc: (x.svc + 1) % nSvc }))
    };
  }
}
return Component;
})());
DC.mount("Page_Main");
