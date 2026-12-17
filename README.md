# TechBuddy Labs

An interactive technology studio website with a deep-ocean dark theme and a sunlit tropical light theme. Explore the services, try a project inquiry, or walk through the account screens.

**[Open the live website](https://vardhanpinisetti.github.io/techbuddy-labs/)** · [Download ZIP](https://github.com/Vardhanpinisetti/techbuddy-labs/archive/refs/heads/main.zip) · [Run locally](#run-locally) · [See all four pages](#page-gallery)

> **Demo only.** Use sample details. The forms validate your entries in the browser. They do not create accounts, sign you in, save passwords, or send emails.

## Page gallery

Use the sun/moon switch in the upper-right corner to change themes. The site starts in dark mode and remembers your choice across pages and refreshes. Select any screenshot to enlarge it, or use the links below it to see the mobile layout.

### [Landing page](https://vardhanpinisetti.github.io/techbuddy-labs/)

Explore the five services, then select a card to open the contact form with the subject filled in. **Get Started** and **Start a Project** also take you to Contact.

| Dark mode | Light mode |
| :---: | :---: |
| [![Landing page in dark mode](screenshots/dark-1440.png)](screenshots/dark-1440.png) | [![Landing page in light mode](screenshots/light-1440.png)](screenshots/light-1440.png) |
| [Mobile preview · dark](screenshots/dark-390.png) | [Mobile preview · light](screenshots/light-390.png) |

### [Login](https://vardhanpinisetti.github.io/techbuddy-labs/login/)

Select **Log In** in the main navigation. Try showing or hiding a sample password, then follow **Create Account** or **Forgot Password?**. **Remember Me** demonstrates the control without saving a session.

| Dark mode | Light mode |
| :---: | :---: |
| [![Login in dark mode](screenshots/auth/login-dark-1440.png)](screenshots/auth/login-dark-1440.png) | [![Login in light mode](screenshots/auth/login-light-1440.png)](screenshots/auth/login-light-1440.png) |
| [Mobile preview · dark](screenshots/auth/login-dark-390.png) | [Mobile preview · light](screenshots/auth/login-light-390.png) |

### [Sign Up](https://vardhanpinisetti.github.io/techbuddy-labs/signup/)

Enter a name, a sample email address, and a password of at least eight characters. The strength meter appears as you type. Try entering a different confirmation to see the mismatch warning.

| Dark mode | Light mode |
| :---: | :---: |
| [![Sign Up in dark mode](screenshots/auth/signup-dark-1440.png)](screenshots/auth/signup-dark-1440.png) | [![Sign Up in light mode](screenshots/auth/signup-light-1440.png)](screenshots/auth/signup-light-1440.png) |
| [Mobile preview · dark](screenshots/auth/signup-dark-390.png) | [Mobile preview · light](screenshots/auth/signup-light-390.png) |

### [Forgot Password](https://vardhanpinisetti.github.io/techbuddy-labs/forgot-password/)

Enter a sample email address and select **Send Reset Link** to preview the confirmation. **Back to Log In** returns you to the login form.

| Dark mode | Light mode |
| :---: | :---: |
| [![Forgot Password in dark mode](screenshots/auth/forgot-password-dark-1440.png)](screenshots/auth/forgot-password-dark-1440.png) | [![Forgot Password in light mode](screenshots/auth/forgot-password-light-1440.png)](screenshots/auth/forgot-password-light-1440.png) |
| [Mobile preview · dark](screenshots/auth/forgot-password-dark-390.png) | [Mobile preview · light](screenshots/auth/forgot-password-light-390.png) |

## Run locally

You can run the downloaded ZIP without Git, a GitHub account, a database, API keys, or an `.env` file. You’ll need an internet connection for the initial dependency installation.

### 1. Download and extract the project

1. [Download the ZIP](https://github.com/Vardhanpinisetti/techbuddy-labs/archive/refs/heads/main.zip) or select **Code → Download ZIP** on the GitHub repository.
2. On Windows, right-click the ZIP and choose **Extract All**. On macOS, double-click it. On Linux, use your archive manager.
3. Open the extracted `techbuddy-labs-main` folder. Look for `package.json`, `package-lock.json`, `src`, and `public`. If you see another folder instead, open it until you find those files.

<details>
<summary>Prefer Git? Clone the repository instead</summary>

```sh
git clone https://github.com/Vardhanpinisetti/techbuddy-labs.git
cd techbuddy-labs
```

Continue with step 2 from this folder.

</details>

### 2. Install Node.js and open a terminal

Install [Node.js 24](https://nodejs.org/en/download) with npm. This is the version used by the deployment workflow. If you just installed it, reopen your terminal.

- **Windows** — With the project folder open in File Explorer, type `cmd` in the address bar and press Enter.
- **macOS or Linux** — Open Terminal, type `cd ` with a trailing space, drag the project folder into the window, and press Enter.
- **VS Code** — Select **File → Open Folder**, choose the folder containing `package.json`, then select **Terminal → New Terminal**.

Check that both commands print version numbers.

```sh
node --version
npm --version
```

### 3. Install dependencies

Run this in the folder containing `package.json`. It installs the package versions recorded in `package-lock.json`.

```sh
npm ci
```

Wait for the command to finish. You can skip this step on later runs unless the dependencies change.

### 4. Start the development server

```sh
npm run dev -- --host 127.0.0.1 --port 5180
```

Keep the terminal open and follow the **Local** URL printed by Vite. Opening `index.html` directly skips the development server that processes React and TypeScript.

| Page | Local address | Hosted version |
| --- | --- | --- |
| Landing page | [http://127.0.0.1:5180/](http://127.0.0.1:5180/) | [Open landing page](https://vardhanpinisetti.github.io/techbuddy-labs/) |
| Login | [http://127.0.0.1:5180/login](http://127.0.0.1:5180/login) | [Open login](https://vardhanpinisetti.github.io/techbuddy-labs/login/) |
| Sign Up | [http://127.0.0.1:5180/signup](http://127.0.0.1:5180/signup) | [Open sign up](https://vardhanpinisetti.github.io/techbuddy-labs/signup/) |
| Forgot Password | [http://127.0.0.1:5180/forgot-password](http://127.0.0.1:5180/forgot-password) | [Open forgot password](https://vardhanpinisetti.github.io/techbuddy-labs/forgot-password/) |

If port 5180 is busy, use the port Vite prints for all four links. The local URLs start at `/`. Only the hosted site uses the `/techbuddy-labs/` prefix.

### 5. Stop or restart

Press **Ctrl+C** in the terminal to stop the server. To restart it later, open a terminal in the same project folder and repeat step 4. Vite refreshes the browser automatically when you save code changes.

## Troubleshooting

| What you see | What to do |
| --- | --- |
| `node` or `npm` is not recognized | Install Node.js 24 and reopen the terminal or VS Code. |
| PowerShell blocks `npm.ps1` | Use Command Prompt, or run `npm.cmd ci` and `npm.cmd run dev -- --host 127.0.0.1 --port 5180`. |
| npm cannot find `package.json` | Check the current folder with `dir` on Windows or `ls` on macOS/Linux. Open the folder containing the file. |
| `vite` is not recognized | Run `npm ci` in the project folder and resolve any installation errors before starting the server. |
| The browser cannot connect | Keep the server running and use the exact **Local** address from the terminal. |

## Development and testing

The frontend uses React, TypeScript, React Router, Vite, Tailwind CSS, Framer Motion, Lucide, and SVG. The fonts and artwork are served locally.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the source with ESLint. |
| `npm run build` | Type-check the project and create the production files in `dist/`. |
| `npm run preview` | Serve the production build locally. Run the build first, then open the address printed by Vite. |
| `npm test` | Run the Playwright browser tests using installed Google Chrome. The suite starts Vite if needed and refreshes the screenshots. |

## Project guide

- [Landing page](src/App.tsx) and [contact form](src/Contact.tsx) contain the service cards, project inquiry flow, and simulated submission.
- [Routes](src/main.tsx) and [shared identity](src/Identity.tsx) connect the pages and share the brand and theme controls.
- [Account screens](src/auth/Auth.tsx) use [local validation and simulation](src/auth/prototype.ts) and [auth styles](src/auth/auth.css).
- [Ocean scene](src/Ocean.tsx), [theme styles](src/themes.css), [service animations](src/services.css), and [illustrations](public/assets/services/) define the underwater visuals. Reduced-motion preferences simplify the effects.
- [Browser tests](tests/) cover responsive layouts, navigation, theme persistence, form validation, and card interactions.

## Deployment

[GitHub Actions](.github/workflows/pages.yml) builds and publishes the site to GitHub Pages after pushes to `main`. The workflow sets the project URL prefix and copies the application entry point into each account route so direct links and refreshes work. Local development does not publish changes.
