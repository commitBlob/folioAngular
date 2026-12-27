[Back to index](README.md)

## PORT — Portfolio and Project Details

The Portfolio page shows a grid of projects. Selecting one opens a detail page with a picture gallery, a description, the technologies used and, where one exists, a link.

> **PORT-BR-001**
> **Rule:** The project grid shows only projects marked active. Today that is 9 of the 14 in the project list; five are hidden (Employee Platform, Cafcass AI Scribe, .NET Legacy Modernisation Workshop, Claude & Copilot Custom Instructions Workshop, Knowledge Discovery Portal).
> **Why (inferred):** Inferred: a way to retire or hold back a project from the showcase without deleting its details.
> **Confidence:** High (covered by tests, including one that checks inactive projects are not drawn)
> **Status:** Active

> **PORT-BR-002**
> **Rule:** Each project tile shows its main picture. Hovering shows a caption "View" plus the project name, and clicking opens that project's detail page. The picture's alternative text is the project name.
> **Why (inferred):** Inferred: a visual gallery with an obvious next step.
> **Confidence:** High (covered by tests)
> **Status:** Active

> **PORT-BR-003**
> **Rule:** A detail page finds its project by number. The number in the address (always text) is matched against the numeric project number in the content file, and the first match is shown.
> **Why (inferred):** Inferred: the address supplies text and the data holds numbers, so both are compared as text.
> **Confidence:** High (covered by tests, including a numeric-against-text test)
> **Status:** Active

> **PORT-BR-004**
> **Rule:** The gallery starts on the project's first picture. A row of dots shows how many pictures there are and which is current; clicking a dot jumps to it. "Next" after the last picture wraps to the first, and "previous" before the first wraps to the last.
> **Why (inferred):** Inferred: a continuous loop so the visitor never meets a dead end.
> **Confidence:** High (covered by tests)
> **Status:** Active

> **PORT-BR-005**
> **Rule:** On a touch screen, swiping right shows the next picture and swiping left shows the previous one.
> **Why (inferred):** Inferred: possibly deliberate, possibly reversed by mistake. Most galleries show the previous picture when the visitor swipes right, so a reviewer may want to confirm which way is intended.
> **Confidence:** High (the direction is explicit in the code and covered by a test)
> **Status:** Active

> **PORT-BR-006**
> **Rule:** The left and right arrow keys move to the previous and next picture, but only if the project has two or more pictures. Other keys are ignored.
> **Why (inferred):** Inferred: a keyboard alternative to swiping and clicking.
> **Confidence:** High (covered by tests)
> **Status:** Active

> **PORT-BR-007**
> **Rule:** The hint "swipe or use arrow keys" is shown only when the project has more than one picture.
> **Why (inferred):** Inferred: no point teaching navigation for a single picture.
> **Confidence:** High (explicit in the page)
> **Status:** Active

> **PORT-BR-008**
> **Rule:** The technologies used are shown as icons with names: those with a built-in symbol first, then those with their own picture.
> **Why (inferred):** Inferred: groups icons by how they are drawn, not by importance.
> **Confidence:** High (covered by a test)
> **Status:** Active

> **PORT-BR-009**
> **Rule:** A link to the live project, titled with the project name, appears only when the project has one. Seven of the fourteen have no link.
> **Why (inferred):** Inferred: many projects are private client work with nothing public to link to.
> **Confidence:** High (explicit in the page; the count comes from the content file)
> **Status:** Active

> **PORT-BR-010**
> **Rule:** "Return" goes back one step in the visitor's history. A visitor who arrived from the Experience page therefore returns to Experience, not to the grid.
> **Why (inferred):** Inferred: the detail page can be reached from two places, so history is used instead of a fixed destination.
> **Confidence:** High (covered by a test)
> **Status:** Active

> **PORT-BR-011**
> **Rule:** A project with no pictures shows no gallery at all: no picture area, arrows or dots, and the text takes the full width. Today that is four hidden projects (Cafcass AI Scribe, .NET Legacy Modernisation Workshop, Claude & Copilot Custom Instructions Workshop, Knowledge Discovery Portal). A project shown in the grid must have a main picture and at least one gallery picture.
> **Why (inferred):** Those four carried a blank placeholder that browsers showed as a broken picture.
> **Confidence:** High (covered by tests)
> **Status:** Active

> **PORT-EC-001**
> **Rule:** If the address names a project that does not exist, the page shows only the "Return" link, with no message and no redirect to the "not found" page.
> **Why (inferred):** Inferred: only the normal case was designed; the page ignores an empty result.
> **Confidence:** High (covered by tests that confirm nothing is shown for an empty result)
> **Status:** Active

> **PORT-EC-002**
> **Rule:** A project marked inactive can still be opened if its number is typed into the address, and from the Experience page. The detail page does not check the active flag.
> **Why (inferred):** Inferred: the flag was designed to control the grid only. See XD-1.
> **Confidence:** High (follows from the code)
> **Status:** Active

> **PORT-EC-003**
> **Rule:** The "active" flag is stored twice: in the project list and again in the project details. They disagree for projects 9, 10 and 11 (inactive in the list, active in the details). Only the list's flag is ever used.
> **Why (inferred):** Inferred: the details file's flag was copied once and not kept up to date, or was never used.
> **Confidence:** High (checked in the content files)
> **Status:** Active
