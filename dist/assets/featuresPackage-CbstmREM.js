import"./sunlightBackground-wk9FQnyg.js";/* empty css                 */const c={youtube:{label:"YouTube 16:9",vertical:!1,top:8,right:5,bottom:14,left:5,hint:"Scrub bar & watermark protected",margins:"8% T · 14% B · 5% L/R"},broadcast:{label:"Broadcast 16:9",vertical:!1,top:10,right:10,bottom:10,left:10,hint:"80% title-safe",margins:"10% all sides"},reels:{label:"Reels & Shorts 9:16",vertical:!0,top:18,right:15,bottom:32,left:6,hint:"Reels & Shorts UI cleared",margins:"18% T · 32% B · 6% L · 15% R"},clean:{label:"Clean Master",vertical:!1,top:0,right:0,bottom:0,left:0,hint:"Textless master",margins:"No graphics · No bumpers"}};function f(n){const e={target:"youtube",look:"editorial",lang:"en",reframe:"blur",safeGuide:!0,lowerThird:!0,captions:!0,brightShot:!1},l=()=>{const a=c[e.target],o=e.target==="clean",s=e.lang==="hi",g=s?"अनन्या राव":"Ananya Rao",b=s?"संस्थापक, द डेली ब्रीफ · बेंगलुरु":"Founder, The Daily Brief · Bengaluru",u=s?"एक बार <mark>सेट करें</mark>, हर एपिसोड अपने आप तैयार।":"Set your show <mark>once</mark>. Every episode wraps itself.",h=s?"बेंगलुरु":"BENGALURU",i=[];o?i.push("Clean Master: zero logos, zero lower thirds, zero bumpers"):(i.push("Sequence: Trailer → Pre-roll 0:05 → Cut → End-roll 0:08"),i.push(`Safe box: ${a.margins}`),e.captions&&e.lowerThird&&i.push("Captions shifted above lower third (zero overlap)"),e.brightShot&&i.push("Bright shot: automatic logo contrast scrim active"),a.vertical&&i.push(e.reframe==="blur"?"16:9 → 9:16 Blurred Fit (both speakers kept)":"16:9 → 9:16 Active-Speaker Reframe"));const d=`top:${a.top}%;right:${a.right}%;bottom:${a.bottom}%;left:${a.left}%;`,k=e.look==="broadcast"?"is-broadcast":e.look==="minimal"?"is-minimal":"",v=a.vertical?e.reframe==="blur"?"pkg-scene is-blur-fit":"pkg-scene is-speaker-reframe":"pkg-scene";n.innerHTML=`
      <div class="pkg-shell">
        <div class="pkg-toolbar">
          <div class="pkg-seg" role="group" aria-label="Export target">
            ${["youtube","broadcast","reels","clean"].map(t=>`<button type="button" class="pkg-btn" data-target="${t}" aria-pressed="${e.target===t}">${c[t].label}</button>`).join("")}
          </div>
          <div class="pkg-seg" role="group" aria-label="Look preset">
            ${["editorial","broadcast","minimal"].map(t=>{const r=t==="editorial"?"Editorial":t==="broadcast"?"Broadcast Desk":"Minimal";return`<button type="button" class="pkg-btn" data-look="${t}" aria-pressed="${e.look===t}">${r}</button>`}).join("")}
          </div>
        </div>

        <div class="pkg-subbar" role="group" aria-label="Preview options">
          <button type="button" class="pkg-btn" data-toggle="safeGuide" aria-pressed="${e.safeGuide}">Safe-Zone Guide (G)</button>
          <button type="button" class="pkg-btn" data-toggle="lowerThird" aria-pressed="${e.lowerThird}">Lower Third</button>
          <button type="button" class="pkg-btn" data-toggle="captions" aria-pressed="${e.captions}">Burned-in Captions</button>
          <button type="button" class="pkg-btn" data-toggle="brightShot" aria-pressed="${e.brightShot}">${e.brightShot?"Bright Shot":"Dark Shot"}</button>
          <button type="button" class="pkg-btn" data-toggle="lang" aria-pressed="${s}">${s?"हिन्दी (Indic)":"English"}</button>
          ${a.vertical?`<button type="button" class="pkg-btn" data-toggle="reframe" aria-pressed="${e.reframe==="speaker"}">${e.reframe==="blur"?"Reframe: Blurred Fit":"Reframe: Active Speaker"}</button>`:""}
        </div>

        <div class="pkg-stage-wrap">
          <div class="pkg-canvas ${a.vertical?"is-vertical":""} ${e.brightShot?"is-bright":""}">
            <div class="${v}">
              <div class="pkg-wide-band">
                <div class="pkg-person pkg-person-a" aria-hidden="true"></div>
                <div class="pkg-person pkg-person-b" aria-hidden="true"></div>
              </div>
            </div>

            ${o?"":`<div class="pkg-safe-bands ${e.safeGuide?"is-on":""}" aria-hidden="true">
                    <div class="pkg-safe-box" style="${d}"></div>
                    <span class="pkg-chrome-hint" style="bottom:6px;right:8px;">${a.hint}</span>
                  </div>`}

            ${o?"":`<div class="pkg-safe-content" style="${d}">
                    <div class="pkg-top-row">
                      <span class="pkg-badge">${h}</span>
                      <span class="pkg-logo ${e.brightShot||e.look==="broadcast"?"is-scrim":""}">THE BRIEF</span>
                    </div>
                    <div class="pkg-bottom-stack">
                      ${e.captions?`<div class="pkg-caption">${u}</div>`:""}
                      ${e.lowerThird?`<div class="pkg-lower-third ${k}">
                              <div class="pkg-lt-name">${g}</div>
                              <div class="pkg-lt-role">${b}</div>
                            </div>`:""}
                    </div>
                  </div>`}
          </div>
        </div>

        <div class="pkg-status" aria-live="polite">
          ${i.map(t=>`<span>${t}</span>`).join("")}
        </div>
      </div>
    `,n.querySelectorAll("[data-target]").forEach(t=>{t.addEventListener("click",()=>{e.target=t.dataset.target,l()})}),n.querySelectorAll("[data-look]").forEach(t=>{t.addEventListener("click",()=>{e.look=t.dataset.look,l()})}),n.querySelectorAll("[data-toggle]").forEach(t=>{t.addEventListener("click",()=>{const r=t.dataset.toggle;r==="safeGuide"?e.safeGuide=!e.safeGuide:r==="lowerThird"?e.lowerThird=!e.lowerThird:r==="captions"?e.captions=!e.captions:r==="brightShot"?e.brightShot=!e.brightShot:r==="lang"?e.lang=e.lang==="en"?"hi":"en":r==="reframe"&&(e.reframe=e.reframe==="blur"?"speaker":"blur"),l()})})};window.addEventListener("keydown",a=>{var s;const o=(s=a.target)==null?void 0:s.tagName;o==="INPUT"||o==="TEXTAREA"||a.metaKey||a.ctrlKey||a.altKey||(a.key==="g"||a.key==="G")&&(e.safeGuide=!e.safeGuide,l())}),l()}const p=document.querySelector("[data-vasu-package-demo]");p&&f(p);
