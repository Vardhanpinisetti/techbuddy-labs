# TechBuddy Labs

[Visit the live website](https://vardhanpinisetti.github.io/techbuddy-labs/) · [Screenshot gallery](#page-gallery) · [Local setup](#run-locally) · [Architecture](docs/ARCHITECTURE.md) · [Technical answers](docs/SCENARIO-ANSWERS.md)

**TechBuddy Labs** is a web developer assessment built around three visitor journeys. A business owner can turn a service choice into a project brief, a learner can resume a course, and a candidate can practise applying for a role. All three work in a browser without an account.

[![TechBuddy Labs homepage in dark mode with the ocean scene, project actions and contact assistants](screenshots/tour/home.webp)](https://vardhanpinisetti.github.io/techbuddy-labs/)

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

| Service capabilities | Academy search results |
|---|---|
| ![AI and automation capabilities in light mode](screenshots/tour/services.webp) | ![Web development course results in dark mode](screenshots/tour/academy.webp) |
| **Practice application** | **Help Center** |
| ![Empty demo application form for a fictional role](screenshots/tour/careers.webp) | ![Expanded Academy progress FAQ](screenshots/tour/help.webp) |

| Mobile homepage | Mobile assistant |
|---|---|
| <img src="screenshots/tour/mobile.webp" width="300" alt="Light theme homepage with the mobile navigation and floating assistants"> | <img src="screenshots/tour/lumi.webp" width="300" alt="Lumi linking to the Privacy Policy from a mobile conversation"> |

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

For a published checkout run the first two commands. For a downloaded copy, extract the archive and open the folder containing `package.json` instead.

```powershell
git clone https://github.com/Vardhanpinisetti/techbuddy-labs.git
cd techbuddy-labs
```

### Static prototype

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the Local URL printed by Vite. Use sample details only. All account actions are simulated. No backend is required. Stop with Ctrl+C before changing modes.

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
