# TechBuddy Labs

A technology startup website and extended web development assessment. The same underwater scene adapts to narrow screens, keyboard navigation and reduced motion. Locally hosted jellyfish, reefs and waves give the public site and account screens a shared visual identity across both themes.

[Live website](https://vardhanpinisetti.github.io/techbuddy-labs/) · [GitHub repository](https://github.com/Vardhanpinisetti/techbuddy-labs) · [Page gallery](#page-gallery) · [Technical answers](docs/SCENARIO-ANSWERS.md)

**Two ways to review the project.** GitHub Pages serves a static demonstration with simulated account screens. The connected security exercise runs locally with fictional businesses. The published URL reflects the last successful Pages workflow on main. A local preview can include changes still awaiting publication.

## What to try

**Lumi AI — Your Digital Buddy** greets visitors automatically about three seconds after a public page loads. Choose **Let's Chat** to explore services, courses and demo roles or prepare a project brief. Lumi is a website-aware conversational assistant. It matches questions to local rules and curated content without a generative AI model or remote inference. Leave personal details out of the chat.

Dismiss the greeting or open the chat to silence the welcome for the rest of the tab session. The jellyfish launcher stays available. In development, add `?resetWelcome` to a public page URL to test the greeting again.

| Route | Reviewer journey |
|---|---|
| `/` | Hover each of five illustrated service cards or select one by keyboard. Check the prefilled contact subject and simulated confirmation. |
| `/about` | Explore the website and Academy prototypes, then open the illustrative Business Workflow concept. |
| `/services` | Switch capabilities with the keyboard and take a service into a project enquiry. |
| `/academy` | Filter six demo courses, complete a lesson and reload to resume browser-local progress. |
| `/careers` | Filter four fictional roles and practise applying. No application is sent. |
| `/login`, `/signup`, `/forgot-password` | Check validation, password controls and recovery feedback. Only connected login verifies credentials. |
| `/security-demo` | In connected mode, compare an administrator's project status controls with a member's read-only view. |

The responsive menu supports keyboard navigation and focus return. The theme persists locally. Use the pause control for decorative motion or the system reduced-motion preference.

### Help, policies and contact shortcuts

The footer links to the searchable **Help Center**, Privacy Policy, Terms of Service, Cookie Policy, Disclaimer, Accessibility Statement and Security Policy. These pages explain this assessment implementation. Ask Lumi for a guide by name. WhatsApp opens its general Web or mobile destination without selecting a contact or sending text.

[Release features and review steps](docs/FEATURES.md) · [Submission checklist](docs/SUBMISSION-CHECKLIST.md)

## Page gallery

The gallery combines the Step 10 baseline with current Help Center captures in both themes. Screenshots use reduced motion. The connected views hide the synthetic account identifier. Select a link for a larger crop.

| Dark desktop | Light desktop |
|---|---|
| ![Dark ocean homepage with jellyfish](screenshots/assessment/home-dark-1440.webp) | ![Light tropical homepage](screenshots/assessment/home-light-1440.webp) |

| Academy · dark mobile | Services · light mobile |
|---|---|
| ![Academy mobile hero](screenshots/assessment/academy-dark-390.webp) | ![Services mobile hero](screenshots/assessment/services-light-390.webp) |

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

React 19 and TypeScript 5.9 share typed components. React Router 7 splits public and account layouts. Vite 7 builds both modes. Tailwind CSS 4 and custom styles handle responsive glass surfaces, with Framer Motion 15 and Lucide React for motion and icons. Express 5 and Node SQLite keep the authorization exercise local. Playwright drives Chrome. GitHub Actions prepares static entry files for Pages.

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

Historical baseline from Step 10 included 37 passing Chrome tests, five passing API groups, 40 static route checks and 234 responsive combinations. Mobile blocking time remains variable. Physical devices and human screen-reader use still need review.

[Architecture](docs/ARCHITECTURE.md) · [API](docs/API.md) · [Security](docs/SECURITY.md) · [Performance](docs/PERFORMANCE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [QA report](docs/QA-REPORT.md) · [Checklist](docs/SUBMISSION-CHECKLIST.md)
