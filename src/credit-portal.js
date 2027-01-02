/*
  <brad-credit> : the "Developed by Brad Robinson" credit that opens a small portal to his About and Contact pages.
  Use: load credit-portal.js as a module script, then put this where the credit goes:
       <brad-credit><a href="https://bradrobinson.vercel.app">Developed by Brad Robinson</a></brad-credit>
  Without JavaScript the plain link inside still works. Text takes the site's own font, size and color.
  Opens by mouse hover, tap, Enter or Space. Closes by moving away, tapping outside, Escape or tabbing past it.
*/
const HOME = 'https://bradrobinson.vercel.app/';
const MARK = 'M0 93L93 0L44 93L93 186ZM107 0L129.041 76.594A62 62 0 0 1 231 124A62 62 0 0 1 169 186A62 62 0 0 1 107 124ZM135 120.5A39 39 0 1 1 213 120.5A39 39 0 1 1 135 120.5ZM157 120.5A17 17 0 1 1 191 120.5A17 17 0 1 1 157 120.5ZM245 186L245 124A62 62 0 0 1 310.245 62.085A88.492 88.492 0 0 0 276 132L276 186ZM290 186L320 186L343.525 0ZM450.525 93L357.525 0L406.525 93L357.525 186Z';
const mark = (cls) => `<svg class="${cls}" viewBox="0 0 450.525 186" aria-hidden="true" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="${MARK}"/></svg>`;
const SIZE = 264;                     // the open portal, in px
const EYE = { x: 174 / 450.525, y: 120.5 / 186 }; // the ring in the logo, where the portal opens from
const NEW_TAB = 'target="_blank" rel="noopener"';

const CSS = `
:host { display: inline-block; }
button { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: .6em; -webkit-tap-highlight-color: transparent; }
.hit { position: relative; }
.hit::after { content: ""; position: absolute; inset: -14px -10px; }
button:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; border-radius: 3px; }
.small { height: var(--credit-mark-height, .85em); width: auto; flex: none; opacity: var(--credit-mark-opacity, 1); }
.portal {
  position: fixed; inset: auto; left: var(--l, 0); top: var(--t, 0); margin: 0; padding: 0; border: 0;
  width: ${SIZE}px; height: ${SIZE}px; background: none; color: #fff; overflow: visible; visibility: hidden;
  font-size: 16px; line-height: 1.3; font-weight: 400; letter-spacing: normal; text-align: center; text-transform: none; white-space: normal; z-index: 1000;
}
.portal.open { visibility: visible; }
.bridge { position: absolute; left: 0; right: 0; height: 14px; top: 100%; }
.below .bridge { top: auto; bottom: 100%; }
.disc {
  position: absolute; inset: 0; border-radius: 50%; overflow: hidden; background: #0B0E14; box-shadow: 0 0 0 1px rgba(255,255,255,.28), 0 18px 44px -12px rgba(11,14,20,.5);
  transform: translate(var(--dx, 0px), var(--dy, 0px)) scale(.03); transition: transform .24s cubic-bezier(.5,0,.8,.4), visibility 0s .24s; will-change: transform;
}
.on .disc { transform: none; transition: transform .46s cubic-bezier(.16,1,.3,1); }
.ring {
  position: absolute; left: 50%; top: 50%; width: calc(var(--d) * 1px); aspect-ratio: 1; margin: calc(var(--d) * -.5px) 0 0 calc(var(--d) * -.5px);
  border-radius: 50%; border: 1px solid rgba(255,255,255,var(--o));
  transform: translate(calc(var(--px, 0) * var(--k) * 1px), calc(var(--py, 0) * var(--k) * 1px)) scale(.08); transition: transform .24s ease-in;
}
.on .ring { transform: translate(calc(var(--px, 0) * var(--k) * 1px), calc(var(--py, 0) * var(--k) * 1px)); transition: transform calc(.5s + var(--k) * .035s) cubic-bezier(.16,1,.3,1); }
.in { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; opacity: 0; transition: opacity .1s; }
.on .in { opacity: 1; transition: opacity .24s .16s; }
a { color: #fff; text-decoration: none; display: flex; align-items: center; justify-content: center; min-height: 48px; border-radius: 24px; }
a:focus-visible { outline: 2px solid #fff; outline-offset: -2px; }
.home { padding: 0 14px; margin-bottom: 4px; }
.home svg { height: 26px; width: auto; }
.go { width: 150px; min-height: 44px; font-weight: 600; background: #0B0E14; border: 1px solid rgba(255,255,255,.34); transition: background .15s, color .15s; }
.go + .go { margin-top: 8px; }
.in { padding-bottom: 6px; }
@media (hover: hover) { .go:hover { background: #fff; color: #0B0E14; } }
.go:active { background: #fff; color: #0B0E14; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (prefers-reduced-motion: reduce) {
  .disc, .on .disc { transform: none; opacity: 0; transition: opacity .12s; }
  .on .disc { opacity: 1; }
  .ring, .on .ring { transform: none; transition: none; }
  .in, .on .in { transition: none; }
}
@media (forced-colors: active) { .disc { border: 2px solid CanvasText; } }
@media print { .portal { display: none; } }
`;

class BradCredit extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const text = this.textContent.trim() || 'Developed by Brad Robinson';
    const root = this.attachShadow({ mode: 'open' });
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(CSS);
    root.adoptedStyleSheets = [sheet];
    const rings = [[250, .34, 2], [236, .2, 5], [219, .11, 9]]
      .map(([d, o, k]) => `<i class="ring" data-d="${d}" data-o="${o}" data-k="${k}"></i>`).join('');
    root.innerHTML = `<button type="button" aria-expanded="false" aria-controls="p"><span class="hit">${mark('small')}</span><span class="hit t"></span></button>
      <div class="portal" id="p" role="group" aria-label="Brad Robinson" popover="manual">
        <span class="bridge"></span>
        <div class="disc">${rings}<div class="in">
          <a class="home" href="${HOME}" ${NEW_TAB}>${mark('big')}<span class="sr">Brad Robinson's website, opens in a new tab</span></a>
          <a class="go" href="${HOME}#about" ${NEW_TAB}>About me<span class="sr">, opens in a new tab</span></a>
          <a class="go" href="${HOME}#contact" ${NEW_TAB}>Contact me<span class="sr">, opens in a new tab</span></a>
        </div></div>
      </div>`;
    root.querySelector('.t').textContent = text;
    for (const r of root.querySelectorAll('.ring')) for (const v of ['d', 'o', 'k']) r.style.setProperty('--' + v, r.dataset[v]);
    this.b = root.querySelector('button');
    this.p = root.querySelector('.portal');
    this.events();
  }

  events() {
    let wait, byHover = false;
    const later = (fn, ms) => { clearTimeout(wait); wait = setTimeout(fn, ms); };
    this.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') later(() => { if (!this.isOpen) { byHover = true; this.open(); } }, 90); });
    this.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') later(() => this.close(), 260); });
    this.b.addEventListener('click', () => {
      clearTimeout(wait);
      if (this.isOpen && byHover) { byHover = false; return; } // a click just after the hover opened it keeps it open
      this.isOpen ? this.close() : this.open();
    });
    this.addEventListener('keydown', (e) => { if (e.key === 'Escape' && this.isOpen) { e.stopPropagation(); this.close(); this.b.focus(); } });
    let tabbing = false; // tabbing out of the portal closes it, also when the focus leaves the page
    this.addEventListener('keydown', (e) => { tabbing = e.key === 'Tab'; });
    this.addEventListener('pointerdown', () => { tabbing = false; });
    this.shadowRoot.addEventListener('focusout', (e) => { if (this.isOpen && tabbing && !this.shadowRoot.contains(e.relatedTarget)) this.close(); });
    this.p.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = this.p.getBoundingClientRect();
      this.p.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5).toFixed(3));
      this.p.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5).toFixed(3));
    });
    this.outside = (e) => { if (!e.composedPath().includes(this)) this.close(); };
    this.move = () => this.place();
  }

  // Sits above the credit, or below it when there is no room, and never leaves the screen.
  place() {
    const m = this.b.querySelector('svg').getBoundingClientRect(), b = this.b.getBoundingClientRect();
    const vw = document.documentElement.clientWidth, vh = innerHeight, gap = 14, edge = 12;
    const ex = m.left + m.width * EYE.x, ey = m.top + m.height * EYE.y;
    const below = b.top - gap - SIZE < edge && vh - b.bottom > b.top;
    const l = Math.max(edge, Math.min(b.left + b.width / 2 - SIZE / 2, vw - SIZE - edge));
    const t = below ? b.bottom + gap : b.top - gap - SIZE;
    const s = this.p.style;
    this.p.classList.toggle('below', below);
    s.setProperty('--l', l + 'px'); s.setProperty('--t', t + 'px');
    s.setProperty('--dx', ex - l - SIZE / 2 + 'px'); s.setProperty('--dy', ey - t - SIZE / 2 + 'px');
  }

  open() {
    clearTimeout(this.hiding);
    this.isOpen = true;
    try { this.p.showPopover?.(); } catch {}
    this.place();
    this.p.classList.add('open');
    this.p.getBoundingClientRect(); // start from the small ring
    this.p.classList.add('on');
    this.b.setAttribute('aria-expanded', 'true');
    document.addEventListener('pointerdown', this.outside, true);
    addEventListener('scroll', this.move, { passive: true, capture: true });
    addEventListener('resize', this.move);
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.place();
    this.p.classList.remove('on');
    this.b.setAttribute('aria-expanded', 'false');
    this.hiding = setTimeout(() => { this.p.classList.remove('open'); try { this.p.hidePopover?.(); } catch {} }, 250);
    document.removeEventListener('pointerdown', this.outside, true);
    removeEventListener('scroll', this.move, { capture: true });
    removeEventListener('resize', this.move);
  }

  disconnectedCallback() { this.close?.(); }
}
if (!customElements.get('brad-credit')) customElements.define('brad-credit', BradCredit);
