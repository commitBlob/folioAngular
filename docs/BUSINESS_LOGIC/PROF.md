[Back to index](README.md)

## PROF — Profile and Landing

The About page is where visitors land. It introduces Maro Radovic, shows his photographs, offers four contact and download icons, and points to the other pages.

> **PROF-BR-001**
> **Rule:** The page greets the visitor with Maro's name, his age in whole years, and his job title. His age is worked out from a fixed birth date of 11 May 1992 and the date on the visitor's device.
> **Why (inferred):** Inferred: a personal touch that stays correct without anyone editing the page each year.
> **Confidence:** High (explicit in the page and covered by a test that checks the age is a sensible positive number)
> **Status:** Active

> **PROF-BR-002**
> **Rule:** Two profile photographs are shown, one in front and one behind. Hovering the mouse over Maro's name makes the back photograph "bounce out"; moving the mouse away restores it.
> **Why (inferred):** Inferred: a small playful effect to make the page memorable.
> **Confidence:** High (covered by a test)
> **Status:** Active

> **PROF-BR-003**
> **Rule:** The photographs and the row of icons appear only once both the pictures and the icon list have finished loading. The heading and introduction appear straight away.
> **Why (inferred):** Inferred: avoids showing a half-built page.
> **Confidence:** High (explicit in the page and in the loading logic)
> **Status:** Active

> **PROF-BR-004**
> **Rule:** Four round icons are shown in one row: Contact, LinkedIn, GitHub and Download CV. They come from a list kept in a content file, so a link can be added, changed or reordered without changing the page. How each one behaves depends on its type (see the table).
> **Why (inferred):** Inferred: keeps editable content out of the page design.
> **Confidence:** High (covered by tests, including a test of the real content file)
> **Status:** Active

| Condition | Contact | LinkedIn and GitHub | Download CV |
|---|---|---|---|
| Link type in the content file | In-app | External | Download |
| Opens | The Contact page, in the same tab | The other site, in a new tab | The CV file, saved to the visitor's device |
| Visitor leaves the site | No | Yes | No |
| **Result** | Moves around inside the site | Opens separately, without giving the other site control of this tab | Downloads only this one file |

> **PROF-BR-005**
> **Rule:** Only the CV link downloads a file. The Contact and social links never trigger a download.
> **Why (inferred):** Inferred: a past defect made every icon try to download (the email icon downloaded a page); the rule and its tests make sure only the CV does.
> **Confidence:** High (covered by tests)
> **Status:** Active

> **PROF-BR-006**
> **Rule:** Links to other websites open in a new tab and do not let the other site control the original tab.
> **Why (inferred):** Inferred: keeps visitors on the portfolio while following outside links, and protects against a known browser weakness.
> **Confidence:** High (covered by a test)
> **Status:** Active

> **PROF-BR-007**
> **Rule:** Each icon, which has no visible words, carries a spoken name for screen readers (Contact, LinkedIn, GitHub, Download CV) and a hover label with the same text. The decorative symbol itself is hidden from screen readers.
> **Why (inferred):** Inferred: accessibility for visitors who cannot see the icons.
> **Confidence:** High (covered by a test)
> **Status:** Active

> **PROF-BR-008**
> **Rule:** Below the icons a line reads "Interested in more? Check these out..." with four buttons: FAQs, Experience, Superpowers (the Skills page) and Projects (the Portfolio page).
> **Why (inferred):** Inferred: these are the only on-page routes to the FAQs, which have no menu entry.
> **Confidence:** High (explicit in the page)
> **Status:** Active

> **PROF-BR-009**
> **Rule:** This page, and only this page, sets the longer description and the sharing details (title, description, picture and site address used when the page is shared on social media).
> **Why (inferred):** Inferred: the About page is treated as the shareable front door. Other pages set only a short title and description.
> **Confidence:** Medium (the sharing details exist only here; whether that was deliberate is not stated)
> **Status:** Active

> **PROF-EC-001**
> **Rule:** If a link in the content file has an unrecognised type (for example a typing mistake), no icon is shown for it and an error is written to the developer console naming the entry. The other icons are unaffected.
> **Why (inferred):** Inferred: showing nothing, loudly, was chosen over guessing how an unknown link should behave.
> **Confidence:** High (covered by tests)
> **Status:** Active

> **PROF-EC-002**
> **Rule:** The CV link address must be written relative to the site's own base address (not starting with a slash or with "../"), so it still works when the site is published in a sub-folder.
> **Why (inferred):** Inferred: the site is published at an address with a folder name in it (`/folioAngular/`), and an address that climbs out of that folder would point at the wrong place. A test checks the shipped content file and that the CV file exists.
> **Confidence:** High (covered by tests)
> **Status:** Active

> **PROF-EC-003**
> **Rule:** If either the pictures or the icon list fail to load, the photographs and icons never appear, and the visitor sees no explanation. Only the heading, introduction and the four shortcut buttons show.
> **Why (inferred):** Inferred: nobody designed a failure screen; the content ships with the site, so a failure was treated as very unlikely.
> **Confidence:** High (follows directly from the loading logic)
> **Status:** Active
