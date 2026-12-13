[Back to index](README.md)

## SKIL — Skills

The Skills page (called "Superpowers" in the menu) shows each technology as an icon tile with its name and, on hover, how long Maro has used it.

> **SKIL-BR-001**
> **Rule:** Skills appear as tiles: first all those with a built-in symbol, then all those with their own picture, each group in the order of the content file. Each tile shows the icon and the skill name.
> **Why (inferred):** Inferred: the page builds two lists by icon type, then shows one after the other.
> **Confidence:** High (covered by a test)
> **Status:** Active

> **SKIL-BR-002**
> **Rule:** A skill's experience is worked out one of two ways. A skill still in active use stores the date Maro started, and the page works out the time since then, so the figure grows by itself. A skill no longer in use stores a fixed number of months, which never changes.
> **Why (inferred):** Inferred: past skills have a closed history ("used for 9 months") while current ones keep accumulating.
> **Confidence:** High (explicit in the page; the content file follows this: 20 of 36 skills are in active use)
> **Status:** Active

> **SKIL-BR-003**
> **Rule:** The experience label is worded by length of time, as in the table.
> **Why (inferred):** Inferred: keeps short labels, and avoids "11 m" or "0.9 y".
> **Confidence:** High (covered by tests for both ways of working it out)
> **Status:** Active

| Condition | Skill in active use | Skill no longer in use |
|---|---|---|
| Under 10 months | "N m" (months) | "N m" |
| 10 or 11 months | "1 y" | "1 y" |
| 12 months or more | Whole years, rounded (78 months shows "7 y") | Years to one decimal place (78 months shows "6.5 y") |
| **Source of the length** | Time since the stored start date | The stored month count |

> **SKIL-BR-004**
> **Rule:** The experience label is hidden until the visitor hovers over a tile, when it fades in at the corner.
> **Why (inferred):** Inferred: keeps the grid clean; the introduction tells visitors to hover.
> **Confidence:** High (explicit in the styles, which hide the label and reveal it on hover)
> **Status:** Active

> **SKIL-BR-005**
> **Rule:** An introduction above the tiles is read from a content file and displayed with its formatting. It currently explains that the icons are tools used daily and tells visitors to hover for how long each has been used.
> **Why (inferred):** Inferred: lets the wording change without touching the page.
> **Confidence:** High (explicit in the page and the content file)
> **Status:** Active

> **SKIL-EC-001**
> **Rule:** The two ways of rounding years give different answers for the same duration (78 months is "7 y" for an active skill and "6.5 y" for a retired one).
> **Why (inferred):** Inferred: two separate pieces of working were written at different times; no business reason is visible.
> **Confidence:** Medium (the difference is certain; whether it is intended is not known)
> **Status:** Active

> **SKIL-EC-002**
> **Rule:** For a retired skill the month count is typed into the content file and never updated, so its label does not change as time passes.
> **Why (inferred):** Inferred: it records how long the skill was used, a closed period, so it should not grow.
> **Confidence:** High (follows from the page and the content file)
> **Status:** Active
