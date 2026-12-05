---
tags: [craft, copy]
summary: "addresses, maps, phone, email, coined names, links"
---
Up: [[craft/COPY]]

## Contacts the brief does not give

What the brief gives is printed exactly as given. Each kind is separate: a brief that gives only a
phone number still gets the address, email and imprint rules.

- **Address: a street and a district only** ("Elmgatan, Malmö-Möllevången"). Never a house number,
  a postcode or map coordinates. One street address a page (the visit block and the footer, at 390
  too), never readable only on a sign in a photograph. Several shops: each name, then its street. A
  studio by appointment says so.
- **A brief with no street:** print the district only ("Eimsbüttel, Hamburg"), the town when no district is named,
  and never an invented street or number; the type moment `address` sets that district. List the missing street in the report
  as the client's to supply.
- **Maps:** no map loads with the page. Get directions opens
  `https://www.openstreetmap.org/search?query=<street>+<district>`, with no coordinates and no
  route; on the phone the address opens the same search. No street given: the link says "See the
  area" and opens `?query=<district>+<town>`; only a town: no map link and no directions button at
  all, since a search for a whole city shows nobody the door. A map is drawn only for a street the brief gives (`fx-map` baked still, the pin on the
  street line, never a building); a builder's real street never gets a real map, since it pins a
  stranger's door. Never an iframe.
- **Phone: none, unless the brief gives one.** No number, no `tel:` link, no Call button. A
  "Request a call" form may stand in.
- **No imprint page and no company details:** no register number (HRB), VAT or tax id, company
  number, managing director or court. The legal row holds the brand, the current year, Privacy,
  Terms and the credits line; an Imprint link only when the brief gives the company's own details.
- **Email and web:** a form (`SECTIONS-SYSTEM.md`, Forms: it posts to the client's form address when the
  brief gives one, else its `mailto:` on `.example` stands in and the report lists it), or a button
  ("Email us") whose `mailto:` is on `.example` (`hello@brand.example`). Never print an email
  address, a domain or a social handle, not even a `.example` one. `.socials` stays empty unless the brief gives the accounts.
- **Names are coined,** not dictionary words and not a business that exists, unless the brief gives
  the name, and never one that models keep coining (Kestrel, Halcyon, Lumen, Nimbus, Fieldnote:
  `COPY.md` (the tells); copy-lint FAILs one as the page's own name, in its title or h1, and WARNs one
  anywhere else, a logo wall or a mock); person names come only from the brief. Search a coined name with its trade ("name
  coffee") and as a domain; if a business of that trade or a famous person has that exact name in
  the first 10 results, coin another. Write each query and result in `names.json` beside the page
  (`"searched": false` with no search tool).
- **Links** go where their label says: a part of the page (`#rooms`) or a page that exists; never
  "here", never two different labels to one target, never a link to a closed answer.
- **Newsletter:** asked once, in or just above the footer, "Subscribe" or "Sign up", an email field
  only; never in a modal, never twice.

> In Maverloom: what the brief gives is printed as given; these rules cover what is missing, which is asked at the next gate and listed in the handover, never invented. The name search is recorded in the project notes, not in a `names.json` beside the page; the type moment `address` is described in `SECTIONS-PLACE.md`.

*Source: taste-skill (Leonxlnx/taste-skill)*
