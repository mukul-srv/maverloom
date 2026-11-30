/* Maverloom motion kit v0.1. Attribute-driven site-wide motion on GSAP. Method and hard rules: pipeline/MOTION-DIRECTION.md.
   Load after: vendor/gsap/gsap.min.js, ScrollTrigger, SplitText, CustomEase (required); DrawSVGPlugin, lenis.min.js (optional).
   Start:  ML.init({ smooth: false, cursor: false, root: document })

   Contract (hard rules 1 and 2): the stylesheet never hides content. Every hidden-until-animated state is set here, and only when the
   visitor has not asked for reduced motion. With JS off, or under prefers-reduced-motion, the page is complete and still.

   Attributes (data-ml takes one or more, space separated):
     lines | words | chars   display type revealed from behind a mask, by line, word or character, on enter
     rise                    element fades and rises on enter; siblings entering together are staggered
     slap                    object lands: overshoot and rotation settle. Expressive objects only, never controls or text blocks
     draw                    SVG strokes inside draw themselves on enter
     scrub-words             words of a display line light up with scroll (not for body copy, M2)
     marquee                 children loop sideways; speed follows scroll velocity
     magnet                  element leans toward a fine pointer; resets on leave
     sheet                   section arrives like a sheet landing on the stack
   Other:
     data-ml-rate="0.3"      scrubbed parallax rate for a plane inside its section (run the depth test first: pipeline/CREATIVE-ENGINE.md G)
     data-ml-load="1..n"     first-viewport load sequence, in order
     data-ml-cursor          cursor grows over this element (with cursor: true)
   Scenes: ML.scene(el, tl => { ... }, { length: 2 }) builds a pinned, scrubbed timeline of 'length' viewport heights. */
(function () {
  const g = window.gsap;
  const ML = (window.ML = { version: "0.1", ready: false });
  if (!g || !window.ScrollTrigger) { ML.init = () => {}; ML.scene = () => {}; return; }
  const plugins = [window.ScrollTrigger, window.SplitText, window.CustomEase, window.DrawSVGPlugin].filter(Boolean);
  g.registerPlugin(...plugins);
  const ST = window.ScrollTrigger;

  // tokens: read from the element so [data-ease] and project token layers apply where they are set
  const tok = (el, name, fallback) => (getComputedStyle(el).getPropertyValue(name).trim() || fallback);
  const secs = (el, name, fallback) => { const v = tok(el, name, ''); return v ? parseFloat(v) / (v.endsWith('ms') ? 1000 : 1) : fallback; };
  const px = (el, name, fallback) => parseFloat(tok(el, name, '')) || fallback;
  const eases = {};
  const ease = (el, name, fallback) => {
    const m = tok(el, name, '').match(/cubic-bezier\(([^)]+)\)/);
    if (!m || !window.CustomEase) return fallback;
    return eases[m[1]] || (eases[m[1]] = window.CustomEase.create('om' + Object.keys(eases).length, m[1]));
  };
  const has = (el, word) => (el.dataset.ml || '').split(/\s+/).includes(word);
  const all = (root, word) => g.utils.toArray(root.querySelectorAll('[data-ml~="' + word + '"]'));
  // SplitText's default adds aria-label to the element, which is only valid on headings and other named roles; elsewhere leave the text to be read as is
  const labelOk = el => (/^H[1-6]$/.test(el.tagName) || el.hasAttribute('role') ? 'auto' : 'none');
  const enter = (el, extra) => Object.assign({ trigger: el, start: 'top 88%', once: true }, extra);

  const scenes = [];
  ML.scene = (el, build, opts) => { scenes.push([el, build, opts || {}]); if (ML.ready) ST.refresh(); };

  ML.init = function (opts) {
    opts = Object.assign({ smooth: false, cursor: false, root: document }, opts);
    const root = opts.root;
    const mm = (ML.mm = g.matchMedia());
    const start = () => {
      mm.add({ motion: '(prefers-reduced-motion: no-preference)', fine: '(hover: hover) and (pointer: fine)', wide: '(min-width: 641px)' }, ctx => {
        const { motion, fine, wide } = ctx.conditions;
        if (!motion) return;                       // reduced motion: nothing below runs; the page stays as authored
        const undo = [];

        // smooth scroll (Motion level 3, or 2 with a pinned scene). Native scroll remains the fallback everywhere else.
        if (opts.smooth && window.Lenis && fine) {
          const lenis = (ML.lenis = new window.Lenis({ autoRaf: false }));
          lenis.on('scroll', ST.update);
          const tick = t => lenis.raf(t * 1000);
          g.ticker.add(tick); g.ticker.lagSmoothing(0);
          undo.push(() => { g.ticker.remove(tick); lenis.destroy(); ML.lenis = null; });
        }

        // L1 load sequence
        const load = g.utils.toArray(root.querySelectorAll('[data-ml-load]')).sort((a, b) => a.dataset.mlLoad - b.dataset.mlLoad);
        if (load.length) g.from(load, { autoAlpha: 0, y: px(load[0], '--p-distance-travel', 32), duration: secs(load[0], '--motion-enter', 0.7), ease: ease(load[0], '--ease-enter', 'power3.out'), stagger: 0.09, delay: 0.1 });

        // L4 type: masked reveals. autoSplit re-splits on font load and resize; the tween is returned so SplitText can sync it.
        ['lines', 'words', 'chars'].forEach(unit => all(root, unit).forEach(el => {
          if (!window.SplitText) return;
          const inLoad = el.closest('[data-ml-load]') || el.hasAttribute('data-ml-load');
          window.SplitText.create(el, {
            type: unit === 'chars' ? 'words,chars' : unit, mask: unit, autoSplit: true, aria: labelOk(el),
            onSplit: self => g.from(self[unit], {
              yPercent: 112, rotation: unit === 'lines' ? 0 : 3, transformOrigin: '0% 100%',
              duration: secs(el, '--motion-enter', 0.7), ease: ease(el, '--ease-enter', 'power3.out'),
              stagger: unit === 'chars' ? secs(el, '--p-stagger-tight', 0.03) : unit === 'words' ? secs(el, '--stagger', 0.06) : secs(el, '--p-stagger-loose', 0.11),
              delay: inLoad ? 0.15 : 0, scrollTrigger: inLoad ? null : enter(el),
            }),
          });
        }));

        // L4 scrubbed word reveal (display lines only)
        all(root, 'scrub-words').forEach(el => {
          if (!window.SplitText) return;
          window.SplitText.create(el, {
            type: 'words', autoSplit: true, aria: 'none',
            onSplit: self => g.fromTo(self.words, { opacity: 0.16 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: true } }),
          });
        });

        // L3 reveals: whatever enters together is staggered together
        const batch = (word, from, to) => {
          const els = all(root, word);
          if (!els.length) return;
          g.set(els, from);
          ST.batch(els, { start: 'top 90%', once: true, onEnter: b => g.to(b, Object.assign({ overwrite: true, stagger: secs(b[0], '--stagger', 0.06) }, to(b[0]))) });
        };
        batch('rise', { autoAlpha: 0, y: px(document.documentElement, '--distance-rise', 14) * 2 }, el => ({ autoAlpha: 1, y: 0, duration: secs(el, '--motion-enter', 0.7), ease: ease(el, '--ease-enter', 'power3.out') }));
        batch('slap', { autoAlpha: 0, scale: 1.45, rotation: () => g.utils.random(-16, 16) }, el => ({ autoAlpha: 1, scale: 1, rotation: 0, duration: 0.5, ease: ease(el, '--p-ease-snap-enter', 'back.out(2)') }));

        // stroke draw-on
        all(root, 'draw').forEach(el => {
          const paths = el.matches('path,line,polyline,circle,ellipse,rect') ? [el] : g.utils.toArray(el.querySelectorAll('path,line,polyline,circle,ellipse'));
          if (!paths.length) return;
          const dur = secs(el, '--motion-draw', 0.9);
          if (window.DrawSVGPlugin) g.from(paths, { drawSVG: 0, duration: dur, ease: 'power2.inOut', stagger: 0.12, scrollTrigger: enter(el) });
          else paths.forEach((p, i) => { const L = p.getTotalLength ? p.getTotalLength() : 600; g.fromTo(p, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: dur, delay: i * 0.12, ease: 'power2.inOut', scrollTrigger: enter(el) }); });
        });

        // section arrives like a sheet
        all(root, 'sheet').forEach(el => g.fromTo(el, { clipPath: 'inset(10% 5% 0% 5% round 36px)', y: 60 }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', y: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: true } }));

        // planes (only where the depth test passed)
        g.utils.toArray(root.querySelectorAll('[data-ml-rate]')).forEach(el => {
          const rate = parseFloat(el.dataset.mlRate) || 0, scene = el.closest('[data-ml-scene]') || el.parentElement;
          g.fromTo(el, { y: () => rate * 90 }, { y: () => -rate * 90, ease: 'none', scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
        });

        // L4 marquee: speed follows scroll velocity, direction follows scroll direction
        all(root, 'marquee').forEach(el => {
          const original = el.innerHTML, track = document.createElement('div');
          track.style.cssText = 'display:flex;flex:none;will-change:transform';
          track.innerHTML = '<div style="display:flex;flex:none">' + original + '</div><div style="display:flex;flex:none" aria-hidden="true">' + original + '</div>';
          el.textContent = ''; el.appendChild(track);
          const speed = parseFloat(el.dataset.mlSpeed) || 70;  // px per second
          const loop = g.to(track, { xPercent: -50, ease: 'none', repeat: -1, duration: Math.max(4, track.scrollWidth / 2 / speed) });
          const st = ST.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: s => (s.isActive ? loop.play() : loop.pause()),
            onUpdate: s => { const v = g.utils.clamp(-6, 6, s.getVelocity() / 260); g.to(loop, { timeScale: (v < 0 ? -1 : 1) + v, duration: 0.3, overwrite: true }); } });
          undo.push(() => { loop.kill(); st.kill(); el.innerHTML = original; });
        });

        // L5 touch: magnetic targets and the cursor, fine pointers only
        if (fine) {
          all(root, 'magnet').forEach(el => {
            const xTo = g.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' }), yTo = g.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
            const move = e => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.28); yTo((e.clientY - r.top - r.height / 2) * 0.28); };
            const leave = () => { xTo(0); yTo(0); };
            el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
            undo.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); g.set(el, { x: 0, y: 0 }); });
          });
          if (opts.cursor) {
            const dot = document.createElement('div'); dot.className = 'ml-cursor'; dot.setAttribute('aria-hidden', 'true'); document.body.appendChild(dot);
            const xTo = g.quickTo(dot, 'x', { duration: 0.18, ease: 'power3.out' }), yTo = g.quickTo(dot, 'y', { duration: 0.18, ease: 'power3.out' });
            const move = e => { xTo(e.clientX); yTo(e.clientY); g.to(dot, { autoAlpha: 1, scale: e.target.closest && e.target.closest('[data-ml-cursor],a,button') ? 3.2 : 1, duration: 0.25, overwrite: 'auto' }); };
            window.addEventListener('pointermove', move, { passive: true });
            undo.push(() => { window.removeEventListener('pointermove', move); dot.remove(); });
          }
        }

        // L3/L7 authored scenes: pinned and scrubbed on wide screens, half length and no pin on small ones (hard rule 7)
        scenes.forEach(([el, build, o]) => {
          if (!el) return;
          const tl = g.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: wide ? 'top top' : 'top 70%', end: () => '+=' + innerHeight * (o.length || 2) * (wide ? 1 : 0.5), scrub: o.scrub == null ? 0.6 : o.scrub, pin: wide && o.pin !== false, anticipatePin: 1, invalidateOnRefresh: true } });
          build(tl, { wide, fine });
        });

        return () => undo.forEach(f => f());
      });
      ML.ready = true;
      addEventListener('load', () => ST.refresh(), { once: true });
    };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);   // hard rule 8: split text after fonts
  };
})();
