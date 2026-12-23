# Assessment features and reviewer journeys

## Local release verification

Chrome 159.0.8154.113 ran 50 Playwright cases. The full run passed 49, with one timeout waiting for a primary heading after reload. Both routing cases then passed on a fresh server with unchanged assertions and timeouts. The cause of the initial delay remains unconfirmed.

The static build under `/techbuddy-labs/` passed 68 direct-load and refresh checks across both themes, including the 404 and connected-only path. The seven guides passed 56 layout checks at 320, 390, 768 and 1440 CSS pixels. After naming the contact landmark, 28 axe scans at 390 and 1440 reported no violations. These are local automated checks. They do not verify a deployed revision, physical devices or full WCAG conformance.

All five API groups and the connected browser check passed. Separate simulated API responses exercised the 401, 403, 404, 500 and empty-list displays. Both builds include TypeScript checks. Frontend and backend lint passed. Dependency audits reported no known vulnerabilities at review time.

## Public demo

Open the site, let Lumi greet you, then choose **Let's Chat**. Ask for a beginner course, a demo role or a service. Try a project brief and review the draft before adding it to Contact. No email is sent.

Lumi AI is a website-aware conversational assistant with local pattern matching and curated replies. It uses no generative model. Closing and clearing removes the conversation from component state. Minimizing preserves it. A tab-session flag remembers dismissal. The theme and Academy progress use local storage. No chatbot transcript is written there.

The WhatsApp shortcut opens a general destination in a new tab. The [configuration](../src/contactConfig.ts) has an empty phone field. The current link does not use that field, select a conversation or include text. A business link would require a separately reviewed change. Both shortcuts share a viewport-fixed portal outside the scrolling page. The full conversation temporarily replaces the WhatsApp shortcut.

## Guides

| Path | What to check |
|---|---|
| /help | Search for Academy, expand an answer with Enter and clear a search with no matches. |
| /privacy-policy | Compare simulated forms with local server activity. |
| /terms-of-service | Read the demonstration scope and safe-use guidance. |
| /cookie-policy | Review stored preferences, progress, the greeting flag and the connected session cookie. |
| /disclaimer | Check the limits of examples, applications and chat. |
| /accessibility | Try keyboard navigation, themes and reduced motion. |
| /security | Review local permissions and safe disclosure guidance. |

These are assessment explanations. They make no claim of verified company policy or certification. There is no analytics or advertising integration in the reviewed application. The hosting provider and external destinations have separate practices.

## Feedback and recovery

- A missing public URL shows the ocean 404. The static build also treats /security-demo as unavailable.
- The loading fallback and offline notice describe temporary states. A failed page import or render offers recovery without exposing an exception. A first visit still needs a connection. There is no offline cache.
- Help, Academy and Careers offer empty-search feedback and reset controls. Contact and applications confirm simulated submissions.
- The [connected exercise](SECURITY.md) is local only. The server makes authorization decisions. A 401 prompts sign-in, 403 denies the operation, 404 withholds unavailable resources and 500 reports a safe failure. The private view distinguishes an empty project list from an unavailable service.
