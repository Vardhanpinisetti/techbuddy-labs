# TechBuddy Labs

[Live site](https://vardhanpinisetti.github.io/techbuddy-labs/) · [Login](https://vardhanpinisetti.github.io/techbuddy-labs/login/) · [Sign up](https://vardhanpinisetti.github.io/techbuddy-labs/signup/) · [Forgot password](https://vardhanpinisetti.github.io/techbuddy-labs/forgot-password/)

![TechBuddy Labs desktop preview](screenshots/dark-1440.png)

Responsive React and TypeScript landing page with Vite, Tailwind CSS, Framer Motion, Lucide and SVG. All fonts and artwork are served locally.

## Local setup

Use Node.js 22.12+ or Node 24 and npm. Run these commands in the project directory.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5180
```

Open [the local preview](http://127.0.0.1:5180). The navigation links scroll to the main sections. Select a service card to populate the inquiry subject.

## Checks

- `npm run lint` checks TypeScript and React hooks.
- `npm run build` type-checks the source and writes the production site to `dist/`.
- `npm run preview` serves the production bundle locally.
- `npm test` uses Playwright with installed Google Chrome. It starts Vite if needed, checks both themes at 320, 375, 390, 768, 1024, 1280, 1440 and 1920 CSS pixels, checks console errors, tests theme persistence and the mobile inquiry flow and saves full-page PNGs in `screenshots/`.

## Editing the prototype

- `src/App.tsx` holds navigation, service and feature lists, qualitative highlights and footer. Replace social placeholders and preview notices with verified links and approved copy before release.
- `public/assets/services/{dark,light}/` holds ten transparent WebP illustrations generated as matched pairs. `ServiceArt` in `src/App.tsx` layers the two lighting variants. `src/services.css` controls shadows, hover, focus, and object motion. The glass plates share one texture per theme with independent clipping paths.
- `src/Ocean.tsx` contains the hero, SVG ribbons, bubbles and motion. The generated WebP assets in `public/` include a deep ocean and sunlit lagoon, separate portal scenes, full-size and distant jellyfish variants, and a transparent rock and coral formation. Bubbles are drawn with CSS.
- `src/style.css` and `src/themes.css` define the shared layout, theme tokens, crossfades and responsive rules. The document head initializes the saved theme before React mounts. The toggle uses the View Transitions API where available, with CSS fades as a fallback. The dark theme is the default. Only the selected theme is stored locally. Reduced motion and devices reporting four or fewer hardware threads get simplified effects.
- `src/Contact.tsx` validates fields locally. The simulated request does not transmit or persist entries. Replace `simulateSubmission` with an authorized endpoint, add server-side validation and update the demo notices when integrating a service.

GitHub Actions publishes the site on GitHub Pages after pushes to main. The workflow copies the app shell into each account route for direct visits and refreshes. No analytics or external contact service is configured.



## Account previews

The landing page has a Log In link. You can also open [Log In](http://127.0.0.1:5180/login), [Sign Up](http://127.0.0.1:5180/signup) and [Forgot Password](http://127.0.0.1:5180/forgot-password) directly. A future static host must serve index.html for these routes.

Use sample details. These are UI simulations only. No credentials are sent to the mock service or written to browser storage. Remember Me is a visual control and does not persist a session. Only the theme is saved. The password strength meter is a local estimate based on length and character variety.

- src/Identity.tsx shares the brand and theme toggle between routes.
- src/auth/Auth.tsx contains the shared artwork, layout, accessible inputs, and route-specific forms.
- src/auth/auth.css defines the glass, lighting, and responsive layouts.
- src/auth/prototype.ts contains local validation and the simulated result for each action. A future provider requires its own secure integration.
- tests/auth.spec.ts checks all three routes at seven widths in both themes and exercises account navigation, validation, theme persistence and feedback. Run npm test to regenerate desktop and mobile PNGs in screenshots/auth.

