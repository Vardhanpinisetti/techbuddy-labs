# TechBuddy Labs

[Visit the live website](https://vardhanpinisetti.github.io/techbuddy-labs/) · [Five project PDFs](#assessment-documents) · [Screenshot gallery](#page-gallery) · [Local setup](#run-locally) · [Architecture](docs/ARCHITECTURE.md) · [Technical answers](docs/SCENARIO-ANSWERS.md)

**TechBuddy Labs** is a web developer assessment built around three visitor journeys. A business owner can turn a service choice into a project brief, a learner can resume a course, and a candidate can practise applying for a role. All three work in a browser without an account.

| Homepage · Dark mode | Homepage · Light mode |
|---|---|
| [![Desktop homepage with project actions, the jellyfish and both visitor assistants in dark mode](screenshots/tour/home.webp)](screenshots/tour/home.webp) | [![Desktop homepage with project actions, the jellyfish and both visitor assistants in light mode](screenshots/tour/home-light.webp)](screenshots/tour/home-light.webp) |

## What we built

The website connects **five digital services, six short courses and four sample roles** through one responsive interface. A visitor can start with a question in Lumi, follow a suggestion to the right page and keep their place as they explore. For example, a learner can finish the first of four lessons, close the browser and return to the next lesson on the same device and browser profile.

The assessment also demonstrates what changes when a website needs private data. The public site runs entirely in the browser. A separate local version connects the same login screen to a server that checks who signed in, which business they belong to and what they can change.

| Area | Implementation | How to see it |
|---|---|---|
| Design and motion | Shared navigation, ocean artwork, a skippable logo animation and two persistent color themes | Switch themes, pause motion and visit another page. |
| Discovery and forms | Search, combined filters, service-specific enquiries and validation before simulated submission | Compare services or try an application with an empty required field. |
| Learning | Six courses with 24 lessons, practice exercises and browser-local completion tracking | Complete a lesson, refresh and choose **Continue Learning**. |
| Accessibility | Skip navigation, keyboard controls, focus restoration and reduced motion | Open a course using the keyboard, then press Escape to return to its button. |
| Engineering | Lazy-loaded routes, responsive images, automated browser checks and static entry pages | Refresh a direct link such as [Academy](https://vardhanpinisetti.github.io/techbuddy-labs/academy/) on GitHub Pages. |
| Access control | Local server sessions and project permissions for two fictional businesses | Compare an administrator with a read-only member in the [connected demo](#connected-security-demo). |

## Assessment documents

Start with the **PRD** for the product scope or the **Feature Ticket List** to trace individual requirements to implementation and test evidence. Each link opens a PDF on GitHub. Use the download button to read it offline.

| Document | What it covers | Pages |
|---|---|---:|
| [01 · Product Requirements Document (PRD)](docs/management/01_TechBuddy_Labs_PRD.pdf) | Audience, visitor journeys, priorities, acceptance criteria and future scope | 8 |
| [02 · Technical Architecture](docs/management/02_TechBuddy_Labs_Technical_Architecture.pdf) | System diagrams, React components, API flows, SQLite relationships and deployment | 9 |
| [03 · Security & Access](docs/management/03_TechBuddy_Labs_Security_and_Access.pdf) | Roles, tenant boundaries, session lifecycle, request validation and security limitations | 9 |
| [04 · Frontend Specification](docs/management/04_TechBuddy_Labs_Frontend_Specification.pdf) | Brand, typography, color palettes, layouts, motion, interactions and accessibility | 12 |
| [05 · Feature Ticket List](docs/management/05_TechBuddy_Labs_Feature_Tickets.pdf) | 40 assessment tickets across 20 epics, with priorities, dependencies, evidence and limitations | 24 |

The five documents cover **62 pages**. A completed simulation means the assessment interaction works within its stated scope. Real recruiting, enrollment, email delivery and production account registration remain outside that scope.

## Choose a demo

| | [Public website](https://vardhanpinisetti.github.io/techbuddy-labs/) | [Connected security demo](#connected-security-demo) |
|---|---|---|
| Where it runs | Static files on GitHub Pages | Local React frontend and Express API |
| What to review | Navigation, responsive design, simulated forms, learning progress and visitor assistance | Server-verified login, session expiry, permissions and isolation between two fictional businesses |
| Data | Browser-local preferences and course progress, temporary drafts | Seeded accounts, projects and server-side sessions in SQLite |
| Account behavior | Login, signup and recovery simulate feedback | Login verifies seeded accounts. Signup and recovery remain simulations. |

> **Use sample details only.** Contact and recruitment confirmations do not deliver messages or applications. The public build has no private API or functioning security dashboard.

## What to try

1. **[Compare services](https://vardhanpinisetti.github.io/techbuddy-labs/services/).** Choose AI & Automation, review its capabilities and select **Discuss This Service**. The enquiry opens with the subject filled in.
2. **[Resume a course](https://vardhanpinisetti.github.io/techbuddy-labs/academy/).** Search for Web Development, open one of the two matching courses and complete a lesson. Reload to see 25% progress, then continue or reset it.
3. **[Explore careers](https://vardhanpinisetti.github.io/techbuddy-labs/careers/).** Filter four demo roles by department and role type. Open the sample application and try an invalid email to see field-level feedback.
4. **[Inspect the work](https://vardhanpinisetti.github.io/techbuddy-labs/about/).** Visit the website and Academy prototypes. Open Business Workflow to see how an illustrative concept is distinguished from delivered work.
5. **[Find help](https://vardhanpinisetti.github.io/techbuddy-labs/help/).** Search for Academy and expand the answer about saving progress. Clear the search to return to all seven FAQs.

### The opening sequence

On a fresh homepage load or refresh, four orange pieces assemble into the TechBuddy Labs mark before the underwater scene appears. The six-second intro can be skipped by clicking, pressing a key or scrolling. Direct section links, internal navigation and reduced-motion preferences bypass it.

| Logo reveal | Lumi’s welcome after the intro |
|---|---|
| ![Orange TechBuddy Labs logo assembled over an underwater background](screenshots/tour/intro.webp) | ![Lumi greeting above the two fixed contact shortcuts on the homepage](screenshots/tour/welcome.webp) |

### Visitor assistance

**Lumi AI — Your Digital Buddy** is a website-aware conversational assistant. It matches questions against local rules and curated content. It uses no generative model, external inference service or API key.

- The greeting becomes eligible about three seconds after load and waits for the intro or an open dialog to clear. Choose **Let's Chat** or dismiss it for the tab session.
- Ask for a course, a demo role or a policy by name. Try preparing a project brief and review it before adding it to the Contact draft.
- Minimizing preserves the conversation. Clearing chat leaves any text already added to Contact. In development, append `?resetWelcome` to test the greeting again.
- **WhatsApp** opens WhatsApp Web on desktop or the general WhatsApp site on mobile. No recipient or message is configured. The shortcut stays beside Lumi while scrolling and hides when the full conversation opens.

### Visual design and accessibility

Dark and light themes use separate ocean artwork, responsive WebP images and locally hosted Manrope, Inter and Playfair Display fonts. The theme persists in browser storage. Try the motion pause control, keyboard skip link, mobile menu, tabbed capabilities and Escape-to-close dialogs. The [accessibility notes](docs/ACCESSIBILITY.md) describe tested behaviors and remaining limitations.

## Page gallery

The following screenshots were captured from the deployed website. Select an image to inspect the full view.

| Services · Dark mode | Services · Light mode |
|---|---|
| [![AI and automation capability details in dark mode](screenshots/tour/services-dark.webp)](screenshots/tour/services-dark.webp) | [![AI and automation capability details in light mode](screenshots/tour/services.webp)](screenshots/tour/services.webp) |

| Academy · Dark mode | Academy · Light mode |
|---|---|
| [![Two web development courses after filtering in dark mode](screenshots/tour/academy.webp)](screenshots/tour/academy.webp) | [![Two web development courses after filtering in light mode](screenshots/tour/academy-light.webp)](screenshots/tour/academy-light.webp) |

| Careers · Dark mode | Careers · Light mode |
|---|---|
| [![Empty practice application for Frontend Developer in dark mode](screenshots/tour/careers-dark.webp)](screenshots/tour/careers-dark.webp) | [![Empty practice application for Frontend Developer in light mode](screenshots/tour/careers.webp)](screenshots/tour/careers.webp) |

| Help Center · Dark mode | Help Center · Light mode |
|---|---|
| [![Academy search with an expanded progress FAQ in dark mode](screenshots/tour/help.webp)](screenshots/tour/help.webp) | [![Academy search with an expanded progress FAQ in light mode](screenshots/tour/help-light.webp)](screenshots/tour/help-light.webp) |

| Mobile home · Dark mode | Mobile home · Light mode |
|---|---|
| [<img src="screenshots/tour/mobile-dark.webp" width="270" alt="Mobile navigation, homepage artwork and assistants in dark mode">](screenshots/tour/mobile-dark.webp) | [<img src="screenshots/tour/mobile.webp" width="270" alt="Mobile navigation, homepage artwork and assistants in light mode">](screenshots/tour/mobile.webp) |

| Lumi AI · Dark mode | Lumi AI · Light mode |
|---|---|
| [<img src="screenshots/tour/lumi-dark.webp" width="270" alt="Mobile conversation linking to the privacy policy in dark mode">](screenshots/tour/lumi-dark.webp) | [<img src="screenshots/tour/lumi.webp" width="270" alt="Mobile conversation linking to the privacy policy in light mode">](screenshots/tour/lumi.webp) |

### Additional page captures

These earlier assessment captures show the underlying page layouts in both themes. Some predate the floating assistants and logo entrance. The security demo is local only.

| Page | Dark | Light |
|---|---|---|
| Home | [Desktop](screenshots/assessment/home-dark-1440.webp) · [Mobile](screenshots/assessment/home-dark-390.webp) | [Desktop](screenshots/assessment/home-light-1440.webp) · [Mobile](screenshots/assessment/home-light-390.webp) |
| About | [Desktop](screenshots/assessment/about-dark-1440.webp) · [Mobile](screenshots/assessment/about-dark-390.webp) | [Desktop](screenshots/assessment/about-light-1440.webp) · [Mobile](screenshots/assessment/about-light-390.webp) |
| Services | [Desktop](screenshots/assessment/services-dark-1440.webp) · [Mobile](screenshots/assessment/services-dark-390.webp) | [Desktop](screenshots/assessment/services-light-1440.webp) · [Mobile](screenshots/assessment/services-light-390.webp) |
| Academy | [Desktop](screenshots/assessment/academy-dark-1440.webp) · [Mobile](screenshots/assessment/academy-dark-390.webp) | [Desktop](screenshots/assessment/academy-light-1440.webp) · [Mobile](screenshots/assessment/academy-light-390.webp) |
| Careers | [Desktop](screenshots/assessment/careers-dark-1440.webp) · [Mobile](screenshots/assessment/careers-dark-390.webp) | [Desktop](screenshots/assessment/careers-light-1440.webp) · [Mobile](screenshots/assessment/careers-light-390.webp) |
| Login | [Desktop](screenshots/assessment/login-dark-1440.webp) · [Mobile](screenshots/assessment/login-dark-390.webp) | [Desktop](screenshots/assessment/login-light-1440.webp) · [Mobile](screenshots/assessment/login-light-390.webp) |
| Sign up | [Desktop](screenshots/assessment/signup-dark-1440.webp) · [Mobile](screenshots/assessment/signup-dark-390.webp) | [Desktop](screenshots/assessment/signup-light-1440.webp) · [Mobile](screenshots/assessment/signup-light-390.webp) |
| Forgot password | [Desktop](screenshots/assessment/forgot-password-dark-1440.webp) · [Mobile](screenshots/assessment/forgot-password-dark-390.webp) | [Desktop](screenshots/assessment/forgot-password-light-1440.webp) · [Mobile](screenshots/assessment/forgot-password-light-390.webp) |
| Help Center | [Desktop](screenshots/assessment/help-dark-1440.webp) · [Mobile](screenshots/assessment/help-dark-390.webp) | [Desktop](screenshots/assessment/help-light-1440.webp) · [Mobile](screenshots/assessment/help-light-390.webp) |
| Security demo | [Desktop](screenshots/assessment/security-demo-dark-1440.webp) · [Mobile](screenshots/assessment/security-demo-dark-390.webp) | [Desktop](screenshots/assessment/security-demo-light-1440.webp) · [Mobile](screenshots/assessment/security-demo-light-390.webp) |

## Run locally

Use **Node.js 24.14 or newer within 24.x**, npm and an interactive terminal. Commands below use Windows PowerShell. On macOS or Linux use `npm` in place of `npm.cmd`.

Check your installation with `node --version` and `npm.cmd --version`. With Git installed, clone the repository once. For a downloaded copy, extract the archive and open the folder containing `package.json` instead.

```powershell
git clone https://github.com/Vardhanpinisetti/techbuddy-labs.git
cd techbuddy-labs
```

### Static prototype

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the **Local** URL printed by Vite, usually [http://localhost:5173/](http://localhost:5173/). If that port is occupied, use the address Vite prints. Switch to light mode, open Academy and refresh. The same theme should still be active. Use sample details only. All account actions are simulated. No backend is required. Stop with Ctrl+C before changing modes.

### Preview the GitHub Pages build

Run these commands from the project root after installing the frontend dependencies. The second command creates direct entry pages and the custom 404 fallback.

```powershell
npm.cmd run build -- --base=/techbuddy-labs/
node scripts/pages.mjs
npm.cmd run preview -- --base=/techbuddy-labs/
```

Visit [the local preview](http://localhost:4173/techbuddy-labs/) on the printed port. Keep the `/techbuddy-labs/` prefix and refresh `/techbuddy-labs/services/` to check the asset paths. This preview stays on your computer. Press Ctrl+C to stop it.

### Connected security demo

Install the frontend dependencies as above. From the project root on a fresh copy run the following.

```powershell
npm.cmd --prefix server ci
npm.cmd --prefix server run init
npm.cmd --prefix server run migrate
npm.cmd --prefix server run seed
npm.cmd run demo
```

Init creates a private `server/.env` with a random secret. Skip it if configured. Migration is repeatable. Seed an empty database only, using four distinct password-manager-generated passwords of 16–128 characters at the hidden prompts. Keep these private. On subsequent runs use just `npm.cmd run demo`.

Open [local login](http://127.0.0.1:5173/login) using that exact origin. See [account names and configuration](docs/SECURITY.md#run-locally). Vite proxies requests to Express on loopback port 4174. SQLite stores sessions and tenant data. Signup, recovery, contact and recruitment remain simulations. GitHub Pages serves static files only.

## Engineering choices

| Layer | Technology and responsibility |
|---|---|
| Interface | React 19, TypeScript 5.9 and React Router 7 share layouts, typed catalogues and lazy route components. |
| Visuals | Tailwind CSS 4, custom CSS, Framer Motion 15 and Lucide React handle responsive layouts, transitions and controls. |
| Tooling | Vite 7 builds the static and connected clients. Playwright exercises browser journeys. GitHub Actions publishes static files. |
| Local API | Node.js 24, Express 5 and Zod validate requests. SQLite stores synthetic users, memberships, tenants, projects and sessions. |
| Local access control | Argon2id protects passwords. Server sessions, CSRF and origin checks, rate limits and tenant-scoped queries protect private operations. |

### How to review permissions

Sign in locally as a seeded administrator and change an example project's status. Sign out and repeat with a member. The member can read the business's projects but cannot update them. The API also rejects access to another business's records. The [API reference](docs/API.md) covers the eight endpoints, and the [security guide](docs/SECURITY.md) explains cookie settings, expiry and the limits of the single-instance demo.

### Repository map

| Directory | Start here |
|---|---|
| [src/pages](src/pages) and [src/components](src/components) | Route views, shared navigation, ocean sections, entrance and chat |
| [src/data](src/data) and [public](public) | Course, role and service content, artwork and icons |
| [src/auth](src/auth) and [server/src](server/src) | Account screens, API client, Express application and database |
| [tests](tests) and [server/tests](server/tests) | Browser journeys, API integration tests and connected browser checks |
| [scripts](scripts) and [workflows](.github/workflows) | Local orchestration, static entry points and deployment |
| [docs](docs) | [Architecture](docs/ARCHITECTURE.md), [features](docs/FEATURES.md), [performance](docs/PERFORMANCE.md), [QA](docs/QA-REPORT.md) and [scenario answers](docs/SCENARIO-ANSWERS.md) |

## Verify and build

Install both dependency sets and Google Chrome first. Stop local servers before browser tests. The static suite refreshes historical screenshots, so use a disposable copy for a clean review.

```powershell
npm.cmd run lint
npm.cmd test
npm.cmd --prefix server test
npm.cmd run test:connected
npm.cmd run build -- --base=/techbuddy-labs/
node scripts/pages.mjs
npm.cmd run build:connected
```

Both build commands type-check. The [Pages workflow](.github/workflows/pages.yml) publishes only `dist/`. The connected build produces `connected-dist/` and `server/dist/` for [local HTTPS](docs/SECURITY.md). Building alone publishes nothing.

## Verification record

| Review | Recorded result | Scope |
|---|---|---|
| [Logo entrance release](https://github.com/Vardhanpinisetti/techbuddy-labs/actions/runs/51410069130) | 96 page loads and refreshes, 56 guide layout checks, no recorded browser exceptions or failed asset responses in the final run | Deployed Chrome checks, both themes, emulated mobile and desktop. Includes expected 404 responses for unknown and connected-only routes. |
| [Guide and assistant release](docs/FEATURES.md) | 49 of 50 browser tests passed on the initial run. Both routing tests passed on rerun. Five API groups and the connected browser check passed. | Earlier regression evidence, before the logo intro |
| [Performance review](docs/PERFORMANCE.md) | 148 Lighthouse runs. Final median performance scores of 92 on mobile and 99 on desktop. | Historical lab measurements. Mobile LCP was 3.06 seconds. These are not field results. |

For the earlier cross-browser matrix, see the [QA report](docs/QA-REPORT.md). Physical-device testing and human screen-reader review remain open.

## Help and assessment policies

[Help Center](https://vardhanpinisetti.github.io/techbuddy-labs/help/) · [Privacy](https://vardhanpinisetti.github.io/techbuddy-labs/privacy-policy/) · [Terms](https://vardhanpinisetti.github.io/techbuddy-labs/terms-of-service/) · [Browser storage](https://vardhanpinisetti.github.io/techbuddy-labs/cookie-policy/) · [Disclaimer](https://vardhanpinisetti.github.io/techbuddy-labs/disclaimer/) · [Accessibility](https://vardhanpinisetti.github.io/techbuddy-labs/accessibility/) · [Security](https://vardhanpinisetti.github.io/techbuddy-labs/security/)

These guides explain the assessment implementation. The simulated contact form cannot receive private reports. See the [submission checklist](docs/SUBMISSION-CHECKLIST.md) for the reviewer handoff.
