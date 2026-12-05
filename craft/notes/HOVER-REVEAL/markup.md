---
tags: [craft, hover-reveal]
summary: "the two stacked images"
---
Up: [[craft/HOVER-REVEAL]]

## Markup

Use real images so loading, intrinsic sizing, and accessibility remain predictable.

```html
<figure class="reveal-hover" data-reveal-hover data-reveal-radius="260">
  <img
    class="reveal-hover__image reveal-hover__image--base"
    src="/images/product-linework.webp"
    alt="Sculpted product shown in a pale linework treatment"
    width="1600"
    height="1000"
    decoding="async"
  />
  <img
    class="reveal-hover__image reveal-hover__image--overlay"
    src="/images/product-color.webp"
    alt=""
    width="1600"
    height="1000"
    decoding="async"
    aria-hidden="true"
  />
</figure>
```

Keep the overlay decorative when both images communicate the same subject. If the comparison carries unique information, provide visible labels or a separate accessible description.

*Source: reveal-hover-effect (MengTo/Skills)*
