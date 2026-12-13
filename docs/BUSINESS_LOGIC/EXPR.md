[Back to index](README.md)

## EXPR — Experience

The Experience page lists employers (newest first), what Maro did at each, the projects he worked on there, a career-progression timeline for his current employer, and his education.

> **EXPR-BR-001**
> **Rule:** Employer cards appear in the order they are written in the content file, which is newest first. The page does not sort them.
> **Why (inferred):** Inferred: the order is controlled by editing the content, not by code.
> **Confidence:** Medium (the order is data-driven; "newest first" is what the data contains today)
> **Status:** Active

> **EXPR-BR-002**
> **Rule:** Each employer card shows a logo, the job title, the employer name and the period. A role that is still current has the word "Present" added after its period; finished roles show the period as written.
> **Why (inferred):** Inferred: the periods for current roles are written with an open end ("May 2021 -"), so the page completes the sentence.
> **Confidence:** High (covered by a test)
> **Status:** Active

> **EXPR-BR-003**
> **Rule:** Each card has a collapsed "Read position description" panel that opens to show a longer description.
> **Why (inferred):** Inferred: keeps the page short until a visitor wants detail.
> **Confidence:** High (explicit in the page)
> **Status:** Active

> **EXPR-BR-004**
> **Rule:** A second collapsed panel, "Career progression @Version 1", appears only on the card for the employer Version 1. It lists his roles there, newest first: for each, the title, the period ("Present" for the current role) and the clients he worked with in that role.
> **Why (inferred):** Inferred: Version 1 is the one employer where he held several roles in sequence across different client engagements, which the single card cannot show.
> **Confidence:** High (covered by tests; the data lists five roles)
> **Status:** Active

> **EXPR-BR-005**
> **Rule:** In the timeline, a role is marked "here" when any of its client engagements belongs to the employer card the visitor is looking at.
> **Why (inferred):** Inferred: helps the visitor see which roles relate to the card they opened the timeline from.
> **Confidence:** High (covered by tests)
> **Status:** Active

> **EXPR-BR-006**
> **Rule:** Clicking a client name in the timeline scrolls smoothly to that client's employer card. If no card exists for that client, nothing happens.
> **Why (inferred):** Inferred: connects the summary timeline to the detailed cards.
> **Confidence:** High (covered by tests)
> **Status:** Active

> **EXPR-BR-007**
> **Rule:** Under each employer card a "Related Projects" list shows the projects tied to that employer; clicking a project opens its detail page. If an employer has no projects, the "Related Projects" heading is hidden.
> **Why (inferred):** Inferred: links the career story to the work samples.
> **Confidence:** High (covered by tests)
> **Status:** Active

> **EXPR-BR-008**
> **Rule:** Education is listed below the employers, in the order written in the content file (currently four entries, newest first), each with a logo, qualification, institution and date.
> **Why (inferred):** Inferred: data-driven ordering, as for employers.
> **Confidence:** High (explicit in the page)
> **Status:** Active

> **EXPR-BR-009**
> **Rule:** Work done for a government client through Version 1 appears as its own employer card whose name ends "— via Version 1" (DSIT, Cafcass, HMCTS), in addition to the Version 1 card itself.
> **Why (inferred):** Inferred: a naming convention in the data, so visitors can see both the client and the employer that placed him there.
> **Confidence:** Medium (a data convention, not enforced by code)
> **Status:** Active

> **EXPR-EC-001**
> **Rule:** The career-progression panel shows only when the employer name is exactly "Version 1". Names such as "DSIT — via Version 1" or any other employer do not get it. If the employer name were reworded, the panel would silently disappear.
> **Why (inferred):** Inferred: a quick way to attach the timeline to one card without adding a flag to the data.
> **Confidence:** High (covered by a test of exact matching)
> **Status:** Active

> **EXPR-EC-002**
> **Rule:** The "Related Projects" lists include projects that are marked inactive, even though the Portfolio page hides those projects. Clicking one opens its detail page.
> **Why (inferred):** Inferred: the Experience list filters only by employer and never looks at whether a project is active. See cross-domain finding XD-1.
> **Confidence:** High (follows from the code and the data: inactive projects exist for four employers)
> **Status:** Active

> **EXPR-EC-003**
> **Rule:** A project tagged as personal (not belonging to any employer) never appears on the Experience page, because no employer card matches it. It can only be reached from the Portfolio page.
> **Why (inferred):** Inferred: a consequence of matching projects to employers by name.
> **Confidence:** Medium (worked out from the data and the matching rule)
> **Status:** Active

> **EXPR-EC-004**
> **Rule:** The page shows its content only when all four sets of content (projects, employers, education, career progression) have loaded. If any one fails, the whole page stays empty apart from the introduction.
> **Why (inferred):** Inferred: the loads are bundled together and no failure path was designed (see XD-3).
> **Confidence:** High (follows from the loading logic)
> **Status:** Active

> **EXPR-LH-001**
> **Rule:** The page carries a "highlight the card after jumping to it" feature that is never turned on: the highlight setting is never changed from empty, and no style exists for the highlight.
> **Why (inferred):** Inferred: unfinished or removed behaviour (see below).
> **Confidence:** Medium
> **Status:** Active
> **Likely original problem:** A visual cue was probably intended so a visitor could see which card the timeline click had scrolled to; the scrolling worked but the cue was never completed, or was later removed.
> **Workaround context:** The leftover code is harmless. The matching test is titled "scrolls … and highlights it temporarily" but only checks the scroll, so the title overstates what is tested. A reviewer should either build the cue (needs a style and a timer) or delete the leftovers and rename the test.

> **EXPR-LH-002**
> **Rule:** The project list for this page is wrapped in an extra layer (a "payload" container) before use, although the same list on the Portfolio page is used as it is.
> **Why (inferred):** Inferred: a remnant of an earlier set-up in which a server answered with a wrapped reply; the content is now a plain file and the wrapper is added back to keep the page unchanged.
> **Confidence:** Medium (inferred from naming; a test documents the wrapping)
> **Status:** Active
> **Likely original problem:** The page was written for a server whose replies had a "payload" section. When the data became static files, the page was kept as it was and the service re-created the wrapper.
> **Workaround context:** Removing it means changing the page and its tests together; nothing else reads the wrapper. Low risk.
