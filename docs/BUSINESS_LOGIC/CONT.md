[Back to index](README.md)

## CONT — Contact

A contact page that currently does not take messages. It shows an apology with direct contact options. A complete message form still exists in the code but is switched off.

> **CONT-BR-001**
> **Rule:** The Contact page tells the visitor "The contact form is currently unavailable", and offers a LinkedIn link, the email address (as a clickable link) and a "Back to Profile" button. The page heading reads "Get In Touch".
> **Why (inferred):** Inferred: with no server behind the site there is nowhere to send a message, so visitors are directed to LinkedIn or email instead.
> **Confidence:** High (explicit in the page)
> **Status:** Active

| Condition | Form switched off | Form on, message sent | Form on, nothing sent yet |
|---|---|---|---|
| Heading shown | "Get In Touch" | The heading from the reply | "Say Hello!" |
| Body shown | Unavailable message plus LinkedIn and email | The reply's message plus a Back button | The message form |
| **Today** | **This is the case in use** | Not reachable | Not reachable |

> **CONT-LH-001**
> **Rule:** The form is switched off by a single fixed setting, not by a business condition. Everything else about the form (fields, checks, sending, thank-you screen) is still in place behind that setting.
> **Why (inferred):** Inferred: this is a workaround, not a policy (see below).
> **Confidence:** Medium
> **Status:** Active
> **Likely original problem:** The form probably used to send messages through a server or mail service. When the site moved to plain static hosting there was nowhere to send them, so the form was disabled rather than removed.
> **Workaround context:** The "send" step currently does nothing and returns nothing (CONT-EC-001). Re-enabling the form needs a real sending service first. Tests still describe the full form behaviour, so they pass even though visitors can never reach it. Removing the form would also remove those tests.

> **CONT-BR-002**
> **Rule:** If the form were switched on, the visitor would have to fill in a name, an email address and a message. None may be empty.
> **Why (inferred):** Inferred: the minimum needed to reply to someone.
> **Confidence:** High (covered by tests)
> **Status:** Active

> **CONT-BR-003**
> **Rule:** The email address is checked for a valid format. A missing address shows "Please insert your email address"; an address that is not in a valid format shows "Email format seems to be invalid"; a valid address clears the message.
> **Why (inferred):** Inferred: to catch typing mistakes before sending.
> **Confidence:** High (covered by tests)
> **Status:** Active

> **CONT-BR-004**
> **Rule:** The email address is re-checked 0.8 seconds after the visitor stops typing, rather than on every key press. The check stops when the visitor leaves the page.
> **Why (inferred):** Inferred: avoids flashing an error while someone is still typing their address.
> **Confidence:** High (covered by tests, including one that checks it stops after leaving)
> **Status:** Active

> **CONT-BR-005**
> **Rule:** "Please fill in your name" and "Please insert your message" appear only after the visitor has clicked into and out of that field. A field that has not been touched shows no error.
> **Why (inferred):** Inferred: avoids scolding people before they have started.
> **Confidence:** High (covered by tests)
> **Status:** Active

> **CONT-BR-006**
> **Rule:** The message is limited to 500 characters and a live counter shows how many have been used (for example 120/500).
> **Why (inferred):** Inferred: keeps messages short and the counter tells people why typing has stopped.
> **Confidence:** High (explicit in the page)
> **Status:** Active

> **CONT-BR-007**
> **Rule:** The "Send Message" button is greyed out until the whole form is valid, and pressing send on an invalid form does nothing.
> **Why (inferred):** Inferred: prevents incomplete messages.
> **Confidence:** High (covered by tests)
> **Status:** Active

> **CONT-BR-008**
> **Rule:** On sending, the form plays a short "send" animation and then the page switches to a result screen: a heading and message taken from the reply, and a "Back to Profile" button.
> **Why (inferred):** Inferred: gives the visitor a clear confirmation.
> **Confidence:** High (explicit in the page; sending itself is covered by tests using a stand-in reply)
> **Status:** Active

> **CONT-BR-009**
> **Rule:** "Back to Profile" always takes the visitor to the About page.
> **Why (inferred):** Inferred: the About page is the site's home.
> **Confidence:** High (covered by a test)
> **Status:** Active

> **CONT-EC-001**
> **Rule:** The send step does nothing and answers with an empty reply. If the form were switched on today, the thank-you screen would try to read a heading and message from that empty reply and would fail to display properly.
> **Why (inferred):** Inferred: the sending was removed but the screen that expects a reply was not updated.
> **Confidence:** Medium (the empty reply is confirmed by a test; the screen failing is a consequence worked out from the page, not observed)
> **Status:** Active

> **CONT-EC-002**
> **Rule:** If sending failed, the failure reply is shown on the same result screen as a success, with no separate "something went wrong" treatment.
> **Why (inferred):** Inferred: the page assumes the server's reply carries its own wording.
> **Confidence:** High (covered by a test)
> **Status:** Active
