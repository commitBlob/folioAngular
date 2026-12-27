---
name: folio-work
description: How to work on this portfolio site, learned from the owner's feedback. Use before changing any page, content file, style, test or pipeline in this repository, and before reporting that such a change is done.
---

# Working on the portfolio

This site represents a real person to clients and employers. A wrong fact or a broken page costs them credibility, so check what a visitor would see, not only what the code says.

Each principle ends with the lesson it came from (`lessons.json` in the `folio-improve` skill).

## Content

- Write only facts the owner gave or the repository shows. If a detail is missing, ask or leave it out; a plausible guess in their voice reads as their claim. (L1)
- The repository is public. Keep client systems, internal decisions and personal details out, and describe the owner's private tools by purpose and use, never by their full content. (L2)
- Link to the exact thing being described, not to the top of a repository or site, because a visitor will not search for it. (L3)
- Take counts from the data at the time of writing; remembered numbers go stale. (L4)
- Skills carry no years of experience and no level labels. The owner decided this; do not bring either back. (L5)

## Pictures

- Never commit a placeholder. If there is no real picture, leave the gallery empty and ask for one. (L6)

## Finishing

- Open every page the change touches or links to, in a real browser, at phone and desktop width. Tests passing does not mean the page looks right. (L7)
- When fixing a fault, look for the same fault elsewhere, then add a check that fails on the old state. The owner should not have to report it twice. (L8)
- Show results as phone-width screenshots. The owner is often on a phone and cannot run the site. (L9)
- Run the unit tests after every code change, and fix the code, not the test. Never skip, delete or loosen a test to get a pass. (L10)
