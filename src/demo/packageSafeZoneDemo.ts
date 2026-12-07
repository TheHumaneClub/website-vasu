import '../styles/packageDemo.css';

type TargetKey = 'youtube' | 'broadcast' | 'reels' | 'clean';
type LookKey = 'editorial' | 'broadcast' | 'minimal';
type LangKey = 'en' | 'hi';
type ReframeKey = 'blur' | 'speaker';

interface SafeSpec {
  label: string;
  vertical: boolean;
  top: number;
  right: number;
  bottom: number;
  left: number;
  hint: string;
  margins: string;
}

const TARGETS: Record<TargetKey, SafeSpec> = {
  youtube: {
    label: 'YouTube 16:9',
    vertical: false,
    top: 8,
    right: 5,
    bottom: 14,
    left: 5,
    hint: 'Scrub bar & watermark protected',
    margins: '8% T · 14% B · 5% L/R',
  },
  broadcast: {
    label: 'Broadcast 16:9',
    vertical: false,
    top: 10,
    right: 10,
    bottom: 10,
    left: 10,
    hint: '80% title-safe',
    margins: '10% all sides',
  },
  reels: {
    label: 'Reels & Shorts 9:16',
    vertical: true,
    top: 18,
    right: 15,
    bottom: 32,
    left: 6,
    hint: 'Reels & Shorts UI cleared',
    margins: '18% T · 32% B · 6% L · 15% R',
  },
  clean: {
    label: 'Clean Master',
    vertical: false,
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    hint: 'Textless master',
    margins: 'No graphics · No bumpers',
  },
};

interface DemoState {
  target: TargetKey;
  look: LookKey;
  lang: LangKey;
  reframe: ReframeKey;
  safeGuide: boolean;
  lowerThird: boolean;
  captions: boolean;
  brightShot: boolean;
}

function mountPackageDemo(root: HTMLElement): void {
  const state: DemoState = {
    target: 'youtube',
    look: 'editorial',
    lang: 'en',
    reframe: 'blur',
    safeGuide: true,
    lowerThird: true,
    captions: true,
    brightShot: false,
  };

  const render = (): void => {
    const spec = TARGETS[state.target];
    const isClean = state.target === 'clean';
    const isHi = state.lang === 'hi';

    const speakerName = isHi ? 'अनन्या राव' : 'Ananya Rao';
    const speakerRole = isHi ? 'संस्थापक, द डेली ब्रीफ · बेंगलुरु' : 'Founder, The Daily Brief · Bengaluru';
    const captionHtml = isHi
      ? 'एक बार <mark>सेट करें</mark>, हर एपिसोड अपने आप तैयार।'
      : 'Set your show <mark>once</mark>. Every episode wraps itself.';
    const badgeText = isHi ? 'बेंगलुरु' : 'BENGALURU';

    const notes: string[] = [];
    if (isClean) {
      notes.push('Clean Master: zero logos, zero lower thirds, zero bumpers');
    } else {
      notes.push(`Sequence: Trailer → Pre-roll 0:05 → Cut → End-roll 0:08`);
      notes.push(`Safe box: ${spec.margins}`);
      if (state.captions && state.lowerThird) {
        notes.push('Captions shifted above lower third (zero overlap)');
      }
      if (state.brightShot) {
        notes.push('Bright shot: automatic logo contrast scrim active');
      }
      if (spec.vertical) {
        notes.push(state.reframe === 'blur' ? '16:9 → 9:16 Blurred Fit (both speakers kept)' : '16:9 → 9:16 Active-Speaker Reframe');
      }
    }

    const safeStyle = `top:${spec.top}%;right:${spec.right}%;bottom:${spec.bottom}%;left:${spec.left}%;`;
    const lookClass = state.look === 'broadcast' ? 'is-broadcast' : state.look === 'minimal' ? 'is-minimal' : '';
    const sceneClass = spec.vertical
      ? state.reframe === 'blur'
        ? 'pkg-scene is-blur-fit'
        : 'pkg-scene is-speaker-reframe'
      : 'pkg-scene';

    root.innerHTML = `
      <div class="pkg-shell">
        <div class="pkg-toolbar">
          <div class="pkg-seg" role="group" aria-label="Export target">
            ${(['youtube', 'broadcast', 'reels', 'clean'] as TargetKey[])
              .map(
                (k) =>
                  `<button type="button" class="pkg-btn" data-target="${k}" aria-pressed="${state.target === k}">${TARGETS[k].label}</button>`,
              )
              .join('')}
          </div>
          <div class="pkg-seg" role="group" aria-label="Look preset">
            ${(['editorial', 'broadcast', 'minimal'] as LookKey[])
              .map((l) => {
                const label = l === 'editorial' ? 'Editorial' : l === 'broadcast' ? 'Broadcast Desk' : 'Minimal';
                return `<button type="button" class="pkg-btn" data-look="${l}" aria-pressed="${state.look === l}">${label}</button>`;
              })
              .join('')}
          </div>
        </div>

        <div class="pkg-subbar" role="group" aria-label="Preview options">
          <button type="button" class="pkg-btn" data-toggle="safeGuide" aria-pressed="${state.safeGuide}">Safe-Zone Guide (G)</button>
          <button type="button" class="pkg-btn" data-toggle="lowerThird" aria-pressed="${state.lowerThird}">Lower Third</button>
          <button type="button" class="pkg-btn" data-toggle="captions" aria-pressed="${state.captions}">Burned-in Captions</button>
          <button type="button" class="pkg-btn" data-toggle="brightShot" aria-pressed="${state.brightShot}">${state.brightShot ? 'Bright Shot' : 'Dark Shot'}</button>
          <button type="button" class="pkg-btn" data-toggle="lang" aria-pressed="${isHi}">${isHi ? 'हिन्दी (Indic)' : 'English'}</button>
          ${
            spec.vertical
              ? `<button type="button" class="pkg-btn" data-toggle="reframe" aria-pressed="${state.reframe === 'speaker'}">${
                  state.reframe === 'blur' ? 'Reframe: Blurred Fit' : 'Reframe: Active Speaker'
                }</button>`
              : ''
          }
        </div>

        <div class="pkg-stage-wrap">
          <div class="pkg-canvas ${spec.vertical ? 'is-vertical' : ''} ${state.brightShot ? 'is-bright' : ''}">
            <div class="${sceneClass}">
              <div class="pkg-wide-band">
                <div class="pkg-person pkg-person-a" aria-hidden="true"></div>
                <div class="pkg-person pkg-person-b" aria-hidden="true"></div>
              </div>
            </div>

            ${
              !isClean
                ? `<div class="pkg-safe-bands ${state.safeGuide ? 'is-on' : ''}" aria-hidden="true">
                    <div class="pkg-safe-box" style="${safeStyle}"></div>
                    <span class="pkg-chrome-hint" style="bottom:6px;right:8px;">${spec.hint}</span>
                  </div>`
                : ''
            }

            ${
              !isClean
                ? `<div class="pkg-safe-content" style="${safeStyle}">
                    <div class="pkg-top-row">
                      <span class="pkg-badge">${badgeText}</span>
                      <span class="pkg-logo ${state.brightShot || state.look === 'broadcast' ? 'is-scrim' : ''}">THE BRIEF</span>
                    </div>
                    <div class="pkg-bottom-stack">
                      ${state.captions ? `<div class="pkg-caption">${captionHtml}</div>` : ''}
                      ${
                        state.lowerThird
                          ? `<div class="pkg-lower-third ${lookClass}">
                              <div class="pkg-lt-name">${speakerName}</div>
                              <div class="pkg-lt-role">${speakerRole}</div>
                            </div>`
                          : ''
                      }
                    </div>
                  </div>`
                : ''
            }
          </div>
        </div>

        <div class="pkg-status" aria-live="polite">
          ${notes.map((n) => `<span>${n}</span>`).join('')}
        </div>
      </div>
    `;

    root.querySelectorAll<HTMLButtonElement>('[data-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.target = btn.dataset.target as TargetKey;
        render();
      });
    });
    root.querySelectorAll<HTMLButtonElement>('[data-look]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.look = btn.dataset.look as LookKey;
        render();
      });
    });
    root.querySelectorAll<HTMLButtonElement>('[data-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.toggle;
        if (key === 'safeGuide') state.safeGuide = !state.safeGuide;
        else if (key === 'lowerThird') state.lowerThird = !state.lowerThird;
        else if (key === 'captions') state.captions = !state.captions;
        else if (key === 'brightShot') state.brightShot = !state.brightShot;
        else if (key === 'lang') state.lang = state.lang === 'en' ? 'hi' : 'en';
        else if (key === 'reframe') state.reframe = state.reframe === 'blur' ? 'speaker' : 'blur';
        render();
      });
    });
  };

  window.addEventListener('keydown', (e: KeyboardEvent) => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'g' || e.key === 'G') {
      state.safeGuide = !state.safeGuide;
      render();
    }
  });

  render();
}

const el = document.querySelector<HTMLElement>('[data-vasu-package-demo]');
if (el) {
  mountPackageDemo(el);
}
