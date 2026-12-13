[Back to index](README.md)

## SITE — Site-wide Behaviour

Rules that apply to every page: which browsers are allowed, the menu, how pages slide in and out, the "not found" page, page titles and descriptions, and what happens when content fails to load.

> **SITE-BR-001**
> **Rule:** The site works only in Chrome and Firefox. Visitors using any other browser see a warning triangle and the message "For the best user experience please use Chrome or Firefox. I am sorry for any inconvenience caused." in place of the entire site.
> **Why (inferred):** Inferred: the layout and page animations were designed and checked in those two browsers only.
> **Confidence:** High (covered by tests for Chrome, Firefox and "any other browser")
> **Status:** Active

> **SITE-EC-001**
> **Rule:** The check uses the browser's self-reported name and passes only for exactly "Chrome" or "Firefox". Microsoft Edge, although built on the same engine as Chrome, reports a different name and is therefore blocked. Safari, Opera and Chrome-based browsers that report their own name are blocked too.
> **Why (inferred):** Inferred: a simple name check was chosen over testing for features.
> **Confidence:** High (the project's own testing tool notes that it has to pretend to be Chrome to get past the check)
> **Status:** Active

> **SITE-BR-002**
> **Rule:** Opening the site with no page named (the bare address) sends the visitor to the About page.
> **Why (inferred):** Inferred: About is the front page.
> **Confidence:** High (explicit in the page routes)
> **Status:** Active

> **SITE-BR-003**
> **Rule:** The menu has five items, in this order: About, Superpowers (which opens the Skills page and carries a smaller "Skills" label), Experience, Portfolio and Contact. The FAQs are not in the menu.
> **Why (inferred):** Inferred: "Superpowers" is the preferred brand name for skills, with "Skills" kept as a plain-language hint.
> **Confidence:** High (explicit in the menu list)
> **Status:** Active

> **SITE-BR-004**
> **Rule:** The menu opens and closes with the burger icon (which turns into a cross when open). Choosing a menu item also flips the menu's open/closed state, so on a small screen choosing an item closes the menu.
> **Why (inferred):** Inferred: the flip is meant to close the menu on phones. It simply reverses the current state, so on a wide screen where the menu is always visible the state still flips (OQ-9).
> **Confidence:** High (covered by tests that the state is flipped)
> **Status:** Active

> **SITE-BR-005**
> **Rule:** When the visitor moves between pages, the old page slides off to the right over half a second and the new page slides in from the left over 0.8 seconds, starting slightly after. This applies to every move between pages; the FAQs and "not found" pages have no transition name set but still play the same slide.
> **Why (inferred):** Inferred: a signature visual effect for the site.
> **Confidence:** High (explicit in the animation settings; the behaviour for pages without a name is Medium, as it relies on how the animation system treats a missing value)
> **Status:** Active

> **SITE-BR-006**
> **Rule:** An address that matches no page shows "4 0h 4", "Requested page has not been found" and a "Back to safety" link that returns to the start of the site (which then goes to About).
> **Why (inferred):** Inferred: a friendly dead-end page.
> **Confidence:** High (covered by a test)
> **Status:** Active

> **SITE-BR-007**
> **Rule:** Every page title follows the pattern "Maro Radovic - AI Solution Architect & Lead Forward Deployed Engineer | <page name>". The page names are About, Contact Me, Experience, FAQs, Projects List and Skills.
> **Why (inferred):** Inferred: consistent titles for browser tabs and search results.
> **Confidence:** High (covered by tests)
> **Status:** Active

> **SITE-BR-008**
> **Rule:** The About page's description is a longer sentence ("Hello, and welcome. I'm Maro Radovic. Currently I work in Version 1 as a …. This website is an extension of my CV"). Every other page's description is just its page name followed by "Page" (for example "Skills Page").
> **Why (inferred):** Inferred: only the About page got a hand-written description.
> **Confidence:** High (explicit in the code)
> **Status:** Active

> **SITE-BR-009**
> **Rule:** The name, job title, current employer, site address and share picture are held in one shared place, used by both the page titles and the About page. Changing the job title there updates all of them.
> **Why (inferred):** Inferred: earlier, these were copied in several places and had drifted apart (wrong employer, an old website address); they were gathered into one place to stop that.
> **Confidence:** High (explicit in the code; the history is shown in the project's change log)
> **Status:** Active

> **SITE-BR-010**
> **Rule:** All content comes from fixed files shipped with the site. The site contacts no server of its own, has no accounts, and stores nothing about visitors.
> **Why (inferred):** Inferred: a deliberately simple hosting model (static publishing).
> **Confidence:** High (the only data requests in the code are for those files)
> **Status:** Active

> **SITE-EC-002**
> **Rule:** The "summary card" sharing setting is written with the wrong field name, so it carries no usable value. Social networks that read it will probably ignore it and fall back to defaults.
> **Why (inferred):** Inferred: a typing mistake that has no visible effect on the site itself.
> **Confidence:** Medium (the wrong field is certain; the effect on other platforms is not tested)
> **Status:** Active

> **SITE-EC-003**
> **Rule:** When a content file fails to load, the problem is written to the developer console ("Whoops, something went wrong" plus the reason) and passed on, but nothing is shown to the visitor. Most pages simply stay empty or partly empty.
> **Why (inferred):** Inferred: failure was treated as unlikely because the files ship with the site. See XD-3.
> **Confidence:** High (covered by tests of the error handling; the missing visitor message follows from the pages)
> **Status:** Active

> **SITE-LH-001**
> **Rule:** The page title in the site's starting page (shown before the application loads and to crawlers that do not run it) is a hand-typed copy of the name and job title, kept in step with the shared profile by hand.
> **Why (inferred):** Inferred: see below.
> **Confidence:** Medium
> **Status:** Active
> **Likely original problem:** The starting page is plain text read before any program runs, so it cannot use the shared profile. Search engines and link previews that read it need some title.
> **Workaround context:** Today the two agree. A change of job title must be made in both places (XD-6); the starting page also has no description or sharing details, so link previews of non-About addresses are bare.
