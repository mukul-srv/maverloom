---
tags: [craft, copy]
summary: "the brief lacks a price, proof, a photograph or a credit"
---
Up: [[craft/COPY]]

## Nothing invented: what may be assumed

- **Prices, address, hours and dates come from the brief;** the report lists any you assumed. Only
  two things may be assumed when the brief lacks them: a coined brand name (below), and on a place
  plausible hours and prices for the trade, uneven and in the local currency (3.60, not 4.00).
  Nothing else is invented: a product or service with no price in the brief says "Price on
  request" or shows none. Each assumed price, hour, date or place carries `data-assumed` on its own
  element (`<span class="rows__value" data-assumed>3.60 €</span>`, `<dl class="hours"
  data-assumed>`); the checker lists every one for the report, and assumed hours never
  drive an open-now line.
- **No invented proof:** no invented reviews, ratings, review counts, quotes, testimonials,
  statistics, customer counts, customer names, portraits, clients, awards, press lines or products.
  Customer logos only for real customers the brief names and that may be shown; a real tool the
  product works with keeps its real icon in its own colours (`IMAGERY-ICONS-PERF.md`), never a drawn imitation.
  Without proof, a strip of plain facts from the brief, or nothing.
- **No sample notes:** no "sample", "(sample)", "examples", "illustrative" tag, note or asterisk
  footnote anywhere. A target value the brief itself gives is worded inside it ("target 2 days").
- **No placeholders:** no square brackets, "lorem ipsum", "your name here", "to be added", TODO,
  kit sample text, and no link to `#` or an empty href. Write the real words, or leave the element
  out. "Coming soon" only for what the brief says is coming.
- **No caption, label or description under or on any visual** (house rule): not "A drawing made in code",
  "Photographs follow", "Representative image", not a name, price or link line under a bare picture,
  no hashtags. A heading names the set; a sold item's name and price sit inside its card's padding.
  The picture shows the thing or is left out; the report lists the photographs the client must
  supply.
- **Credits:** one short line at the end of the footer naming only the sources used, never the
  photographers: "Photographs via Unsplash and Wikimedia Commons" (as `photos.mjs credits` prints
  it; 110 characters at most, one line from 1024) that links or opens the credits list. Paste the
  line and the list exactly as `photos.mjs credits` prints them; never write a credit link per
  photograph into the footer (in testing: 18 and 20 credit links in a footer read as a credit wall).
  Map data credits join it. A page that shows real logos
  adds "Product names and logos are trademarks of their owners".
- **Each fact once:** an opening time, a price or an address has one value and one wording,
  repeated word for word only where it belongs (the hero, the visit panel, the phone sheet, the
  close, the footer); never two hours for one day.

> In Maverloom: an assumed fact is put to the owner at the next gate and every one is disclosed in the handover. The no-caption rule and the `data-assumed` markup are this source's house style and kit, kept as one option. `photos.mjs credits` is the source's tool: here the credits line and list come from the licence ledger.

*Source: taste-skill (Leonxlnx/taste-skill)*
