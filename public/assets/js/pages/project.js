// One page script for every project: the server sends which project to show (TS.page.slug).
DC.define("Page_Project", `<div class="ts-root" style="background: #fff">
  <dc-import name="Fx" hint-size="0px,0px"></dc-import>
  <div style="position: relative">
    <dc-import name="Nav" current="work" theme="dark" hint-size="100%,88px"></dc-import>
  </div>
  <dc-import name="ProjectPage" slug="{{ slug }}" hint-size="100%,5600px"></dc-import>
  <dc-import name="Footer" cta="{{ false }}" hint-size="100%,760px"></dc-import>
</div>`, (function () {
class Component extends DCLogic {
  renderVals() { return { slug: TS.page.slug }; }
}
return Component;
})());
DC.mount("Page_Project");
