[Back to index](README.md)

## SKIL — Skills

The Skills page (called "Superpowers" in the menu) has five parts: an introduction, what Maro does, the Claude Skills he has built, his certifications, and a toolkit listing the technologies and practices he uses, by name and icon only.

> **SKIL-BR-001**
> **Rule:** Skills appear in five groups, always in this order: Applied AI, Architecture, Consulting and leadership, Engineering, Cloud and delivery. Each skill names its group in the content file and keeps its content-file order inside the group. A group with no skills is not shown, and a skill with an unknown group does not appear at all.
> **Why (inferred):** Inferred: puts AI and architecture ahead of hands-on tools.
> **Confidence:** High (covered by a test)
> **Status:** Active

> **SKIL-BR-002**
> **Rule:** A skill's experience is worked out one of two ways. A skill still in active use stores the date Maro started, and the page works out the time since then, so the figure grows by itself. A skill no longer in use stores a fixed number of months, which never changes.
> **Why (inferred):** Inferred: past skills have a closed history ("used for 9 months") while current ones keep accumulating.
> **Confidence:** High (explicit in the page; the content file follows this: 20 of the 23 skills with recorded experience are in active use; 31 more record none)
> **Status:** Retired (2026-12-27: length of experience was removed from the page)

> **SKIL-BR-003**
> **Rule:** The experience label is worded by length of time, as in the table.
> **Why (inferred):** Inferred: keeps short labels, and avoids "11 m" or "0.9 y".
> **Confidence:** High (covered by tests for both ways of working it out)
> **Status:** Retired (2026-12-27: length of experience was removed from the page)

| Condition | Skill in active use | Skill no longer in use |
|---|---|---|
| Under 10 months | "N m" (months) | "N m" |
| 10 or 11 months | "1 y" | "1 y" |
| 12 months or more | Whole years, rounded (78 months shows "7 y") | Years to one decimal place (78 months shows "6.5 y") |
| **Source of the length** | Time since the stored start date | The stored month count |

> **SKIL-BR-004**
> **Rule:** The experience label is visible next to the skill name whenever the toolkit is open. A skill with no recorded experience, such as line management, shows no label.
> **Why (inferred):** Inferred: the earlier hover-only label could not be seen on touch screens.
> **Confidence:** High (covered by a test)
> **Status:** Retired (2026-12-27: length of experience was removed from the page)

> **SKIL-BR-005**
> **Rule:** The page heading (job title), an optional headline credential and the introduction under it are read from a content file; the introduction is displayed with its formatting.
> **Why (inferred):** Inferred: lets the wording change without touching the page.
> **Confidence:** High (explicit in the page and the content file)
> **Status:** Active

> **SKIL-BR-006**
> **Rule:** Each capability (AI, architecture, consulting or leadership) shows a summary, the tools involved and one link to supporting evidence. The link opens a page on this site, or an outside address in a new tab.
> **Why (inferred):** Inferred: claims are backed by work the visitor can check.
> **Confidence:** High (covered by a test)
> **Status:** Active

> **SKIL-BR-007**
> **Rule:** Certifications are grouped by issuer in content-file order. Each shows its date as written in the content file (a year, or a month and year), and a short note under the name when there is one. The name becomes a link only when a public credential address is recorded; none is recorded today.
> **Why (inferred):** Inferred: lets credential links be added later without touching the page.
> **Confidence:** High (covered by a test)
> **Status:** Active

> **SKIL-BR-008**
> **Rule:** Each Claude Skill or tool Maro has built shows a short description and how he uses it. The skill itself is never shown or linked, but an article Maro has published about it can be.
> **Why (inferred):** Maro asked for descriptions only, because the skills are not published.
> **Confidence:** High (covered by a test)
> **Status:** Active

> **SKIL-BR-009**
> **Rule:** The Claude Skills, certifications and toolkit sections are closed when the page opens. Each heading shows how many entries it holds, and opens or closes on its own when selected. The introduction and capability cards are always open.
> **Why (inferred):** Inferred: keeps the page short, above all on phones.
> **Confidence:** High (covered by a test)
> **Status:** Active

> **SKIL-EC-001**
> **Rule:** The two ways of rounding years give different answers for the same duration (78 months is "7 y" for an active skill and "6.5 y" for a retired one).
> **Why (inferred):** Inferred: two separate pieces of working were written at different times; no business reason is visible.
> **Confidence:** Medium (the difference is certain; whether it is intended is not known)
> **Status:** Retired (2026-12-27: length of experience was removed from the page)

> **SKIL-EC-002**
> **Rule:** For a retired skill the month count is typed into the content file and never updated, so its label does not change as time passes.
> **Why (inferred):** Inferred: it records how long the skill was used, a closed period, so it should not grow.
> **Confidence:** High (follows from the page and the content file)
> **Status:** Retired (2026-12-27: length of experience was removed from the page)
