[Back to index](README.md)

## FAQS — FAQs

A list of thirteen questions, each expanding to show an answer.

> **FAQS-BR-001**
> **Rule:** Questions are listed in the order of the content file, numbered from 1, each as a collapsed panel that expands to show the answer. Opening one panel closes the one that was open, so only one answer is open at a time.
> **Why (inferred):** Inferred: keeps a long list readable.
> **Confidence:** Medium (numbering and expanding are explicit; "one at a time" is the standard behaviour of the accordion component and is not stated in the page)
> **Status:** Active

> **FAQS-BR-002**
> **Rule:** Answers may contain formatting (paragraphs, links, emphasis) and are displayed with that formatting, not as plain text.
> **Why (inferred):** Inferred: the answers are written as formatted text in the content file; the site owner is trusted not to put harmful content there.
> **Confidence:** High (explicit in the page)
> **Status:** Active

> **FAQS-BR-003**
> **Rule:** The "Return" link takes the visitor back one step in their browsing history, not always to the same page. A visitor who arrived from About returns to About; one who arrived by typing the address returns to wherever they were before.
> **Why (inferred):** Inferred: the page can be reached from the About page buttons or by direct address, so "back" is the only destination that fits both.
> **Confidence:** High (covered by a test)
> **Status:** Active

> **FAQS-EC-001**
> **Rule:** The FAQs have no entry in the menu; they can be reached only from the "FAQs" button on the About page or by typing the address. The FAQs page also has no page-slide transition setting, so its transition behaves differently from the other pages.
> **Why (inferred):** Inferred: the FAQs were treated as a secondary page.
> **Confidence:** High (the menu list and the page routes show it)
> **Status:** Active

> **FAQS-EC-002**
> **Rule:** Each question in the content file carries an "active" flag and a "position" number, but the page ignores both. Every question is shown, in file order. All thirteen are currently active and numbered 1 to 13, so there is no visible effect today.
> **Why (inferred):** Inferred: the fields were meant for hiding and reordering questions, but the page never uses them.
> **Confidence:** High (the data holds the fields; the code never reads them)
> **Status:** Active

> **FAQS-LH-001**
> **Rule:** The list of questions appears half a second after the page opens, not immediately.
> **Why (inferred):** Inferred: see below. The code comment reads "don't rush".
> **Confidence:** Medium
> **Status:** Active
> **Likely original problem:** The questions probably drew in while the page-slide animation was still moving, which looked jerky; a pause lets the page settle first.
> **Workaround context:** Any visitor on a slow device sees an empty page for at least half a second. Removing it will make the animation and the list compete again; check by eye.

> **FAQS-LH-002**
> **Rule:** When the visitor presses "Return", the list is emptied first and only then does the page go back.
> **Why (inferred):** Inferred: see below. The code comment says it is a workaround to prevent an animation firing when the visitor leaves.
> **Confidence:** High (explained in a code comment)
> **Status:** Active
> **Likely original problem:** The leaving page animation played over the open accordion and looked broken, so the content is cleared before the page slides away.
> **Workaround context:** Linked to FAQS-LH-001: both exist to tame the page transition. If the transition is changed, retest both.
