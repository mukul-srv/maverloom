---
tags: [craft, platform-mobile-native]
summary: "the five rules every fix below obeys"
---
Up: [[craft/PLATFORM-MOBILE-NATIVE]]

## Hard rules

1. **Every fix ships with the reason.** Each rule below has a *why*. Apply it where the why applies, not globally out of habit — `user-select: none` on body text is a defect, on a button it's correct. Asked about one component, fix that component: a rule on `html` changes every other screen too, and nobody asked for that.
2. **Media queries over device sniffing.** `(hover: hover)`, `(pointer: fine)`, `env()`, `dvh` — the platform tells you what it can do. Never branch on user agent strings or screen width to guess at touch.
3. **Touch and mouse are not exclusive.** iPads with trackpads, laptops with touchscreens, phones with a mouse. Write for both at once; gate by capability, not by device.
4. **Never disable zoom.** `user-scalable=no` and `maximum-scale=1` are accessibility failures. Fix the input font size instead, which is what was causing the zoom.
5. **Test on hardware before calling it done.** Connect the phone, open the dev server by IP, use Safari's Web Inspector or Chrome remote debugging. Emulation cannot reproduce sticky hover, tap delay, rubber-banding, safe areas, or the keyboard.

> In Maverloom: rule 5 is the pipeline's real-phone check; a fix that was only read from code is reported as unverified.

*Source: mobile-native (emilkowalski/skill)*
