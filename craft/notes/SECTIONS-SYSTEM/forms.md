---
tags: [craft, sections-system]
summary: "where it sends, labels, errors, the status line, success"
---
Up: [[craft/SECTIONS-SYSTEM]]

## Forms

One recipe for every form (booking, enquiry, call request, newsletter).
A booking system the brief names replaces the form with its link.

- **Where it sends:** `data-endpoint` holds the address of the client's form service when the
  brief gives one; system.js posts to it. Without one the form's `action` is a `mailto:` on
  `.example` (`hello@brand.example`, `COPY.md`): a stand-in, listed in the report as the address
  the client must supply. Never `action="#"`, an empty action or a submit a page script swallows.
- **Size:** fields 48px with labels at 14px and 16px text (on the phone too, so the browser never
  enlarges the page), tap targets 44px, six fields at most, one column under 640.
- **Labels you can see:** every field has a `<label for>` above it, in words that say what goes in
  ("Arrival", "Guests"). A placeholder is never the label, and an `aria-label` alone is not one
- **The right field:** `type="email"` with `autocomplete="email"`, `type="tel"` only for a phone
  the brief asks to collect, `autocomplete="name"`, `inputmode="numeric"` for a count, text fields
  for dates on a page not in English. A visitor may paste into any field, and the button stays live
  until it is pressed.
- **Errors under their fields:** checked on submit, never while typing. Each field that fails gets
  `aria-invalid="true"` and its reason in the `.field__error` under it, named by
  `aria-describedby`; the reason names the field and what to type ("Write an email address with an
  @"). The first field that failed takes the focus, and the status line says how many there are.
- **One status line:** `<p class="form__status" role="status" data-form-status>` under the button,
  read out as it changes: "Sending" after 300ms, then the confirmation or the failure. A failure
  keeps everything typed.
- **Success only after a real send:** `data-sent` shows only once `data-endpoint` answered. A
  mailto stand-in shows no success line, and no page script writes "Thank you" on submit
 Never a modal.
- **The button names the action:** the button is the main action word for word ("Request a
  table"), the sent line names what was sent in the button's own words ("Your table request is in.
  We reply within a day."), and a line under the form says when the reply comes.

*Source: taste-skill (Leonxlnx/taste-skill)*
