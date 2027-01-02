---
tags: [craft, platform-mobile-native]
summary: "a full-height layout overflows under the URL bar, or the page zooms when an input is focused"
---
Up: [[craft/PLATFORM-MOBILE-NATIVE]]

## Viewport height and input zoom

### 3. Layout has the wrong height

`100vh` on mobile is the *largest* viewport — the height with the browser chrome collapsed. On page load the URL bar is visible, so a `100vh` element overflows by the height of that bar, and a bottom-pinned button sits under it. Use the dynamic and small units instead:

```css
/* App shell, drawers, anything that should track the visible area as chrome shows/hides */
.app { height: 100dvh; }

/* Heroes and first screens — the smallest the viewport gets, so nothing is ever cut off */
.hero { min-height: 100svh; }
```

`dvh` resizes as the URL bar collapses, which is right for an app shell but causes layout shifts on marketing content mid-scroll. `svh` is stable and never overflows, which is right for a hero. `lvh` is the old `vh` — you almost never want it. Keep a `100vh` fallback line above for old browsers only if the project's support matrix demands it.

### 4. Page zooms into the input

iOS Safari zooms the page when focus lands on an input whose font size is under 16px, and it does not zoom back out on blur. The user is left looking at a cropped, drifted layout. This is the reason people reach for `maximum-scale=1`, which is the wrong fix (Hard Rule 4).

```css
input, textarea, select {
  font-size: 16px; /* the minimum; 1rem at the default root size */
}
```

If the design calls for smaller text in inputs on desktop, scale it up only where it matters:

```css
@media (pointer: coarse) {
  input, textarea, select { font-size: 16px; }
}
```

While you're in the inputs, set the keyboard: `inputmode="numeric"` for codes, `inputmode="decimal"` for amounts, `type="email"` and `type="tel"` for their fields, `autocapitalize="none"` and `autocorrect="off"` on usernames and codes, `enterkeyhint="send"` / `"search"` / `"done"` so the return key says what it does.

#### The keyboard covers the submit button

The browser scrolls the focused field into view. The button below it can still be under the keyboard, even with `interactive-widget=resizes-content`.

On a short form that scrolls with the page, call `revealSubmit` when the keyboard opens and again after an inline error appears. Wait for scroll and resize events on the window and `visualViewport` to settle first. On Safari, `offsetTop` can still change after `pageTop` stops. Leave up to 12px above the keyboard. Shrink that gap if the field and button only just fit.

**A short page can run out of scroll room.** If it does, put an empty `<div aria-hidden="true"></div>` at the end of the page content and pass it as `spacer`. Keep it in normal flow and prevent flex shrinking so it extends the document. Clear `spacer.style.height` when the keyboard closes or the form unmounts.

```js
function revealSubmit(field, submit, spacer) {
  const view = window.visualViewport;
  if (!view || view.scale !== 1 || document.activeElement !== field) return;
  if (spacer) {
    const covered = Math.max(0, document.documentElement.clientHeight - view.height);
    spacer.style.height = `${Math.ceil(covered) + 12}px`;
  }
  const room = field.getBoundingClientRect().top - view.offsetTop;
  const hidden = submit.getBoundingClientRect().bottom - (view.offsetTop + view.height);
  if (hidden > room) return;
  const gap = Math.min(12, (room - hidden) / 2);
  const distance = Math.min(room, Math.ceil(hidden + gap));
  if (distance > 0) window.scrollBy({ top: distance, behavior: "instant" });
}
```

In a sheet, measure, pad and scroll the sheet's own content. If the form is too tall, prioritize the field and its error and let the user scroll. Never pull them back on every scroll event.

**Submit a wrong value, correct it and submit again.** If tapping submit blurs the field and validation immediately refocuses it, the keyboard can close and reopen. Check `event.pointerType === "touch"` on the button's `pointerdown`. Only for that press, prevent the default on `mousedown` while the field is focused. Preserve `click`, form submission and keyboard navigation. If the form stays mounted after success and input is complete, dismiss the keyboard by blurring the field.

*Source: mobile-native (emilkowalski/skill)*
