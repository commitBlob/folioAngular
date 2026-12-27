[Back to index](README.md)

## REL — Delivery Rules

How a change reaches the live site: the checks it must pass, when it is published, and how version numbers are decided. These are engineering rules, included because they decide what visitors can see and when.

> **REL-BR-001**
> **Rule:** A change must pass the code-style check before the site can be built for publishing or a release made.
> **Why (inferred):** Inferred: keeps the code consistent.
> **Confidence:** High (explicit in the delivery pipeline)
> **Status:** Active

> **REL-BR-002**
> **Rule:** A change must also pass all automated tests, and the tests must cover at least 90% of statements, functions and lines and 80% of decision branches across the application code. Falling below any of these fails the run.
> **Why (inferred):** Inferred: a quality floor so regressions are caught before visitors see them.
> **Confidence:** High (explicit in the test settings and pipeline)
> **Status:** Active

> **REL-BR-003**
> **Rule:** Module wiring files, page-route tables, the tests themselves and shared test helpers are left out of the coverage measure.
> **Why (inferred):** Inferred: they hold no decisions to test, and would only inflate the figures.
> **Confidence:** High (explicit in the test settings)
> **Status:** Active

> **REL-BR-004**
> **Rule:** The live site is updated only when a change reaches the main branch. Changes proposed for review are built and tested but never published.
> **Why (inferred):** Inferred: keeps unreviewed work off the public site.
> **Confidence:** High (explicit in the pipeline)
> **Status:** Active

> **REL-BR-005**
> **Rule:** The published build is created with the site's public folder name (`/folioAngular/`) as its base address.
> **Why (inferred):** Inferred: the site is hosted under a folder on GitHub Pages, not at the top of a domain. Using the wrong base would break every file address (see PROF-EC-002).
> **Confidence:** High (explicit in the build command)
> **Status:** Active

> **REL-BR-012**
> **Rule:** The published site is built for the two most recent versions of Chrome and of Firefox, plus Firefox's long-term-support release. Only one set of script files is produced, in the modern format. Older Chrome or Firefox versions that cannot run that format will not run the site. No compatibility shims for older browsers are shipped either: the only script loaded ahead of the application is the framework's own change-tracking library.
> **Why (inferred):** Inferred: it matches the site's own browser check, which lets in only Chrome and Firefox (SITE-BR-001), so no older-format copy is built for browsers the site would turn away anyway. Visitors on supported browsers already fetched only the modern copy; the change stops building and publishing an unused older-format copy (about 1.4 MB of script) and shortens the build.
> **Confidence:** High (explicit in the build's browser list and the browser check)
> **Status:** Active

> **REL-LH-001**
> **Rule:** When publishing, a copy of the start page is saved as the "404" page, and a marker file switches off a GitHub processing step called Jekyll.
> **Why (inferred):** Inferred: see below.
> **Confidence:** High (explicit in the pipeline; matches the project's documentation of "the GitHub Pages fallback")
> **Status:** Active
> **Likely original problem:** GitHub Pages answers "not found" for any address that is not a real file, which would break a bookmarked or shared deep link such as the Skills page. Serving the start page as the "404" page lets the site load and show the right page. The marker file stops Pages from ignoring folders that begin with an underscore.
> **Workaround context:** Browsers still receive an official "404" code for those addresses, which may matter to search engines. Replacing this means moving to hosting that supports a "rewrite everything to the start page" rule.

> **REL-BR-006**
> **Rule:** After a change reaches the main branch, version numbers are chosen automatically from the wording of the change messages: a "fix" or a "perf" (performance) change raises the last number (1.3.2 to 1.3.3), a "feat" raises the middle number, and a marked breaking change raises the first. A chore labelled as an upgrade or a dependency change also raises the last number. Other kinds of change (documentation, plain chores, tests, tidying) do not create a release. Each release gets a tag and published release notes; the notes list features, fixes, performance changes, reverts and the labelled upgrades under "Dependency Upgrades", and leave the other kinds out.
> **Why (inferred):** Inferred: removes manual version bookkeeping and tells readers what changed.
> **Confidence:** High (stated in the project guide and in the release settings; the wording rules for fixes, features and breaking changes come from the standard "conventional commits" convention used by the release tool, the upgrade and dependency rule is a setting in this repository)
> **Status:** Active

> **REL-BR-007**
> **Rule:** After each release, an automated step writes the new version number into the two package files and saves that as its own change labelled "chore(release): X.Y.Z [skip ci]". The "skip ci" label stops that save from starting another run of the pipeline.
> **Why (inferred):** Inferred: keeps the number inside the files equal to the latest release, so nobody edits it by hand.
> **Confidence:** High (explicit in the release settings and script)
> **Status:** Active

> **REL-BR-008**
> **Rule:** The release step runs in a restricted environment that only the main branch can use, and it pushes with an administrator's access token rather than the standard automatic one, because the main branch needs a reviewed pull request that the standard token cannot satisfy.
> **Why (inferred):** Inferred: lets the automated release save to a protected branch without lowering protection for people.
> **Confidence:** High (explicit in pipeline comments; the protection itself is a GitHub setting held outside the repository — see OQ-11)
> **Status:** Active

> **REL-BR-009**
> **Rule:** If a new run starts while an older one on the same branch is still going, the older run is cancelled only for proposed changes. On the main branch every run is allowed to finish.
> **Why (inferred):** Inferred: saves effort on review branches but never abandons a publish halfway.
> **Confidence:** High (explicit in the pipeline settings)
> **Status:** Active

> **REL-BR-010**
> **Rule:** The version-stamping step refuses anything that is not a proper version number (such as 1.4.0, optionally with a label) and stops with an error if it cannot find a version line to change.
> **Why (inferred):** Inferred: prevents a bad value from reaching the package files.
> **Confidence:** High (explicit in the script)
> **Status:** Active

> **REL-BR-011**
> **Rule:** The code-style check, tests and site build run on the version of Node (the engine that runs the tools) named in the project's version file (currently Node 22). The release step also runs on Node 22.
> **Why (inferred):** Inferred: the site's build tools support only particular Node versions, and the release tool needs a newer one.
> **Confidence:** High (explicit in the pipeline)
> **Status:** Active

> **REL-BR-013**
> **Rule:** Before the site can be published or a release made, swiping the project picture gallery must work in a real browser: swipe right shows the next picture, swipe left the previous one, and it wraps round at both ends (see PORT-BR-004 and PORT-BR-005).
> **Why (inferred):** Inferred: upgrades have repeatedly removed the library that recognises swipes, and no other automated check notices.
> **Confidence:** High (explicit in the pipeline)
> **Status:** Active

> **REL-BR-014**
> **Rule:** The site cannot be published or released while any picture or icon is broken. The unit tests read the content files and reject a missing, incomplete, blank or too-small picture. A real browser then opens every page and every project, hidden ones included, and steps through every gallery picture.
> **Why (inferred):** Four projects reached the live site with broken pictures and no check noticed.
> **Confidence:** High (explicit in the pipeline and tests)
> **Status:** Active
