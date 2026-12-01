/* Maverloom Lottie helper v0.1. Small vector animations for micro-interactions (a success tick, a like, a toggle, a loader).
   Plain script: no modules. Needs window.lottie, the SVG-only light build (vendor/lottie/lottie_light.min.js, from `maverloom vendor`).
   Find and vet an animation with `maverloom lottie` (scripts/lottie-find.mjs); serve the page over http: the JSON is fetched.

   <span data-ml-lottie="assets/third-party/lottiefiles/success-tick/success-tick.json" data-ml-trigger="visible"
         data-ml-loop="false" role="img" aria-label="Saved">fallback: inline SVG or text</span>

   Attributes
     data-ml-lottie="url"       the animation JSON. Fetched only when the element is near the viewport.
     data-ml-trigger            visible (default: plays once when it scrolls into view) | hover | click | state
                                hover and click listen on the closest button, link or [role=button] when there is one, else on the element.
                                state plays forward when the element, or its closest [aria-pressed] / [aria-checked], becomes "true", and backward when it is not.
     data-ml-loop="true"        loops. Off by default. A looping animation pauses off screen and while the tab is hidden.
     data-ml-rest="first"       frame to rest on under prefers-reduced-motion: "first", else the last frame.
   The element needs a size (CSS width and height); the animation fills it. Without one, the animation's own pixel size is used.
   Without an aria-label the animation is decorative and gets aria-hidden="true".

   Contract: under prefers-reduced-motion: reduce the animation is loaded, set to its rest frame and never played. If the player or the
   file cannot be loaded, the content inside the element stays as authored and nothing throws.
   API: window.MaverloomLottie = { init(root), play(el), stop(el) } */
(function () {
  if (window.MaverloomLottie) return;
  const SEL = '[data-ml-lottie]';
  const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const states = new WeakMap();
  const all = [];
  const safe = fn => { try { return fn(); } catch (e) { return undefined; } };
  const reduced = () => !!mq.matches;

  function restFrame(s) {   // last frame, or the first with data-ml-rest="first"; a state trigger rests on the frame that matches its state
    const last = Math.max(0, s.anim.totalFrames - 1);
    if (s.el.getAttribute('data-ml-rest') === 'first') return 0;
    return s.trigger === 'state' && !stateOn(s) ? 0 : last;
  }
  function toRest(s) { if (s.anim) safe(() => s.anim.goToAndStop(restFrame(s), true)); }

  function playFrom(s, frame) {
    if (!s.anim || reduced()) return;
    safe(() => { s.anim.setDirection(1); s.anim.loop = s.loop; s.anim.goToAndPlay(frame, true); });
  }

  function load(s) {
    if (s.loading || s.anim || s.failed) return;
    s.loading = true;
    if (!window.lottie || typeof window.fetch !== 'function') { s.failed = true; return; }   // fallback content stays
    fetch(s.url, { credentials: 'same-origin' })
      .then(r => { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(data => {
        const stage = document.createElement('span');
        stage.setAttribute('data-ml-lottie-stage', '');
        stage.style.cssText = 'display:block;width:100%;height:100%;';
        stage.hidden = true;
        s.el.appendChild(stage);
        const anim = window.lottie.loadAnimation({ container: stage, renderer: 'svg', loop: false, autoplay: false, animationData: data, rendererSettings: { preserveAspectRatio: 'xMidYMid meet' } });
        s.anim = anim; s.stage = stage;
        const ready = () => {
          if (s.ready) return;
          s.ready = true;
          if (!s.el.getBoundingClientRect().width || !s.el.getBoundingClientRect().height) { s.el.style.display = s.el.style.display || 'inline-block'; s.el.style.width = (data.w || 48) + 'px'; s.el.style.height = (data.h || 48) + 'px'; }
          Array.from(s.el.childNodes).forEach(n => { if (n !== stage) { if (n.nodeType === 1) { n.setAttribute('data-ml-fallback', ''); n.hidden = true; } else if (n.nodeType === 3 && n.textContent.trim()) { s.textNodes.push([n, n.textContent]); n.textContent = ''; } } });
          stage.hidden = false;
          s.el.setAttribute('data-ml-state', 'ready');
          settle(s);
        };
        anim.addEventListener('DOMLoaded', ready);
        if (anim.isLoaded) ready();
      })
      .catch(() => { s.failed = true; s.loading = false; });
  }

  // Put the animation where it belongs once it exists: rest frame under reduced motion, else the start state of its trigger.
  function settle(s) {
    if (reduced()) { toRest(s); return; }
    if (s.trigger === 'state') { const on = stateOn(s); safe(() => s.anim.goToAndStop(on ? s.anim.totalFrames - 1 : 0, true)); return; }
    safe(() => s.anim.goToAndStop(0, true));
    if (s.pending === 'play') { s.pending = null; playFrom(s, 0); }
    else if (s.trigger === 'visible' && s.inView && !s.played) { s.played = true; playFrom(s, 0); }
  }

  function stateHost(s) { return s.el.closest('[aria-pressed],[aria-checked]'); }
  function stateOn(s) { const h = stateHost(s); return !!h && (h.getAttribute('aria-pressed') === 'true' || h.getAttribute('aria-checked') === 'true'); }
  function onState(s) {
    if (!s.anim || !s.ready || reduced()) { if (s.anim && s.ready) toRest(s); return; }
    const on = stateOn(s);
    if (on === s.lastOn) return;
    s.lastOn = on;
    const last = Math.max(0, s.anim.totalFrames - 1);
    safe(() => {
      const cur = Math.min(last, Math.max(0, s.anim.currentFrame || 0));
      s.anim.loop = false;
      s.anim.setDirection(on ? 1 : -1);
      s.anim.goToAndPlay(on ? (cur >= last ? 0 : cur) : (cur <= 0 ? last : cur), true);
    });
  }

  function setup(el) {
    if (states.has(el)) return states.get(el);
    const url = el.getAttribute('data-ml-lottie');
    if (!url) return null;
    const s = { el, url, trigger: (el.getAttribute('data-ml-trigger') || 'visible').toLowerCase(), loop: el.getAttribute('data-ml-loop') === 'true', anim: null, loading: false, failed: false, ready: false, inView: false, played: false, wasPlaying: false, pending: null, textNodes: [], lastOn: false };
    states.set(el, s); all.push(s);
    el.setAttribute('data-ml-state', 'idle');
    if (!el.hasAttribute('aria-label') && !el.hasAttribute('aria-labelledby')) el.setAttribute('aria-hidden', 'true');

    if (s.trigger === 'hover' || s.trigger === 'click') {
      const target = el.closest('button,a,[role="button"]') || el;
      const go = () => { if (reduced()) return; if (!s.anim) { s.pending = 'play'; load(s); return; } playFrom(s, 0); };
      if (s.trigger === 'hover') { target.addEventListener('mouseenter', go); target.addEventListener('focusin', go); target.addEventListener('mouseleave', () => { if (s.loop && s.anim) safe(() => s.anim.goToAndStop(0, true)); }); }
      else target.addEventListener('click', go);
    }
    if (s.trigger === 'state') {
      s.lastOn = stateOn(s);
      const host = stateHost(s);
      if (host && window.MutationObserver) new MutationObserver(() => onState(s)).observe(host, { attributes: true, attributeFilter: ['aria-pressed', 'aria-checked'] });
    }

    if (window.IntersectionObserver) {
      new IntersectionObserver(entries => {      // lazy load, near the viewport
        if (entries.some(e => e.isIntersecting)) { load(s); }
      }, { rootMargin: '200px' }).observe(el);
      new IntersectionObserver(entries => {      // in view: play on first sight (visible trigger), pause when it leaves
        const e = entries[entries.length - 1];
        s.inView = e.isIntersecting;
        if (!s.anim || !s.ready) return;
        if (s.inView) {
          if (s.wasPlaying) { s.wasPlaying = false; safe(() => s.anim.play()); }
          else if (s.trigger === 'visible' && !reduced() && !s.played) { s.played = true; playFrom(s, 0); }
        } else if (!s.anim.isPaused) { s.wasPlaying = true; safe(() => s.anim.pause()); }
      }, { threshold: 0.4 }).observe(el);
    } else load(s);
    return s;
  }

  function init(root) {
    root = root || document;
    const list = root.nodeType === 1 && root.matches && root.matches(SEL) ? [root] : [];
    safe(() => list.push.apply(list, root.querySelectorAll(SEL)));
    list.forEach(el => safe(() => setup(el)));
  }

  function play(el) {
    const s = safe(() => setup(el));
    if (!s || reduced()) { if (s && s.anim) toRest(s); return; }
    if (!s.anim || !s.ready) { s.pending = 'play'; load(s); return; }
    playFrom(s, 0);
  }
  function stop(el) {
    const s = states.get(el);
    if (!s) return;
    s.pending = null;
    if (s.anim) safe(() => { s.anim.pause(); s.anim.goToAndStop(reduced() ? restFrame(s) : 0, true); });
  }

  document.addEventListener('visibilitychange', () => {
    all.forEach(s => {
      if (!s.anim || !s.ready) return;
      if (document.hidden) { if (!s.anim.isPaused) { s.wasPlaying = true; safe(() => s.anim.pause()); } }
      else if (s.wasPlaying && s.inView) { s.wasPlaying = false; safe(() => s.anim.play()); }
    });
  });
  if (mq.addEventListener) mq.addEventListener('change', () => { all.forEach(s => { if (s.anim && s.ready && reduced()) { safe(() => s.anim.pause()); toRest(s); } }); });

  window.MaverloomLottie = { init, play, stop };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init(document)); else init(document);
})();
