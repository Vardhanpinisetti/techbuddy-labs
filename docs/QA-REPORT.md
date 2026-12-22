# TechBuddy Labs · Step 10 QA

**READY WITH DOCUMENTED LIMITATIONS** for preparation of the assessment submission. The backend remains a local demonstration. No release or deployment was performed.

## Evidence index

The [curated gallery](../README.md#page-gallery) uses crops of the masked or public Step 10 screenshots. The full evidence remains local under `step10.local/`. These paths distinguish successful reruns from earlier interrupted attempts.

| Evidence inside the local review directory | What to check |
|---|---|
| `reports/suite.txt`, `reports/backend.txt`, `reports/connected.txt` | 37 browser cases, five API groups and connected session journeys |
| `reports/cross-retry.txt`, `reports/routes-final.txt` | Completed four-engine smoke run and static route checks |
| `reports/findings.json`, `regression-results/axe.json`, `reports/zoom.json` | Layout samples, automated violations, incomplete contrast checks and reflow |
| `reports/perf.json`, `regression-results/lh/` | 17 targeted observations across 11 comparison cells |
| `reports/last-compare.txt`, `reports/safety.json` | Isolated build comparison and scoped repository checks |

## Scope and method

Tested the working tree on `feature/phase-2-technical-assessment` with Node 24.19.0 on Windows 11. The local review gallery at `step10.local/index.html` contains screenshots, comparisons, browser results and Lighthouse links. It is intentionally excluded from Git. The security model and performance methodology are in [SECURITY.md](SECURITY.md), [PERFORMANCE.md](PERFORMANCE.md) and [ACCESSIBILITY.md](ACCESSIBILITY.md).

- **Static** used the GitHub Pages build at `/techbuddy-labs/` and physical route entry files. Account actions simulate submission. Contact and Careers also simulate submission. Academy saves anonymous course progress in this browser.
- **Connected** used synthetic accounts, a local SQLite fixture and same-origin APIs. Browser checks included a Vite proxy and a separate compiled HTTPS run on loopback with a temporary self-signed certificate. No public host or external authentication service was tested.
- **Regression** used the existing Playwright CLI and configuration with two workers for the full Chrome run. The working directory and output path kept generated screenshots outside the README gallery. The Services navigation test also ran five times with one worker. No assertions were removed.

## Browser coverage

| Engine or channel | Version | Production smoke checkpoints | Additional coverage |
|---|---|---:|---|
| Chrome, Chromium engine | 159.0.8154.108 | 25/25 | 37/37 full tests, 5/5 additional Services repeats, axe, zoom, connected checks |
| Microsoft Edge | 159.0.4402.72 | 25/25 | Headless Edge channel |
| Firefox | 162.0 | 25/25 | Playwright Firefox, fresh profile |
| WebKit | 27.2 | 25/25 | Playwright WebKit on Windows |

Each smoke pass covered eight public routes in dark and light, direct access and reload, persisted theme, headings, image decoding, font loading, support for backdrop blur, five viewport orientations/sizes, route history, mobile menu focus, Services selection, Academy modal close and focus return, login errors, password visibility, card hover, motion controls and unknown-route recovery. The 25 checkpoints group related assertions. Chrome supplied Chromium coverage. No separate bundled Chromium, physical Safari, iPhone or Android device was tested.

## Functional checks

| Area | Result |
|---|---|
| Home and navigation | Hero actions, the five independent highlights, touch release, all five subject prefills, stale error clearing, validation, simulated feedback, theme persistence, footer links and history passed. |
| Academy | Search plus categories, empty and reset states, all six courses, lessons, unique completion, continue, reload, corrupted progress, reset and FAQ passed. |
| Services | Five detail and enquiry handoffs, keyboard tabs, query state, draft retention, FAQ, responsive navigation and hover passed. Invalid service ID selected Web Development. |
| Careers | Four demo roles, combined filters, selection fallback, application validation, focus, duplicate prevention, simulated completion and no application submission or browser persistence passed. |
| About | Disclosures, values, disciplines, three showcases, concept modal and navigation to Home, Academy, Services and Contact passed. |
| Accounts | Login, signup and recovery navigation, field validation, visibility, strength and mismatch feedback passed. The connected login remained on the login page with an unavailable message when the API was interrupted. |
| Edge cases | Whitespace, invalid email, long contact text, busy controls, long and rapidly changing searches, missing asset 404 and nested unknown-route recovery passed. |

The static server checked 40 direct navigations and reloads across both themes, including 404 responses for unknown paths and the connected-only path. Cross-page section links also passed. Production smoke logs contained no uncaught page exceptions. The two 404 responses per browser were intentional. Chrome recorded eight and Edge two canceled requests during navigation. The final image-decode checks found no broken images. No unexpected external requests or CSP failures appeared in the checked journeys. Expected API failures during denied requests and simulated outages were evaluated separately.

## Responsive, visual and accessibility results

Chrome tested the eight public routes and authenticated demo in both themes at 320, 375, 390, 414, 480, 600, 768, 1024, 1280, 1440 and 1920 CSS px, plus 640 px and 844 × 390 landscape. All 234 combinations had one H1 and zero horizontal document overflow. Separate 200% Chrome zoom produced a 640 × 400 viewport from 1280 × 800. The 18 route/theme combinations retained horizontal reflow, including with increased root font size. Dialogs allowed vertical scrolling. These are browser checks and cannot rule out every crop or clipped glyph.

The reduced-motion comparison used 1440 and 390 px, decoded images and the Step 9 screenshot dimensions. The review includes service hover, mobile navigation, contact errors, Academy lessons, Careers application, About concept and masked account states. The gallery compares images at 300 px review width with a 24-level per-channel tolerance. Normal-motion interaction checks ran separately.

All 58 axe scans reported zero violations. Color contrast required human review. All 490 sampled text positions met their applicable thresholds. Gradients, moving backgrounds and every focus state are not exhaustively sampled. The small-target inspection flagged the hidden skip link and the checkbox within a larger label. In a manually directed, keyboard-only Chrome session at 390 px, Tab exposed the skip link, Enter focused main, Space opened the menu, Tab and Shift+Tab navigated it, Escape restored the trigger, and the Services action led to the first card. Dialog containment, error announcements and pause/resume were also checked by automation. No human screen-reader or assistive-device session was available. These findings do not establish WCAG certification.

## Security and build verification

All five integration groups passed. A fresh fixture initialized the schema twice and seeded two fictional businesses. Additional direct API checks exercised both administrators and both members. Permitted reads and administrator status edits worked. Member edits returned 403, inaccessible business or project IDs returned 404, and post-logout access returned 401. Responses checked by the role runner retained no-store. Negative tests covered incorrect and inactive accounts, session rotation, replay, idle and absolute expiry, CSRF, origin, rate limits, malformed and unauthorized fields, size limits, safe errors, headers and parameterized tenant-scoped operations. The HTTPS run verified secure cookies and navigation. No server policy or cryptographic settings changed.

Frontend and backend lint and TypeScript checks, both production builds, static entry generation, connected browser checks, HTTPS checks and Git whitespace validation passed. Both npm audits reported zero known vulnerabilities at test time. This does not rule out undisclosed issues. npm warned about ESLint 9 support and installation script approvals for esbuild and argon2. No blanket approval or dependency upgrade was applied.

## Defect register

| ID and severity | Context and reproduction | Expected and observed | Cause and resolution | Verification |
|---|---|---|---|---|
| QA-01 · Low | Firefox, public URL without a fragment. Load or navigate between pages. | Expected quiet navigation. Earlier output logged an empty ID lookup. | The earlier route effect queried an empty hash. The working tree already guarded it at the start of this review. Preserved that fix. | Fresh Firefox pass recorded no console warnings. |
| QA-02 · Medium | Connected Chrome test on a cold Vite startup. Open the protected URL without signing in. | Expected the signed-out state. A prior run timed out at the 12-second page-load limit. | The harness coupled navigation to full load and screenshots to a fixed delay. It now separates navigation and control readiness and waits for image decode and finite animations. | Connected test passed including reload, expiry and failed API handling. |
| QA-03 · Medium | Build the source from locked packages in an isolated folder without repository metadata. | Expected matching assets. The isolated entry CSS was 79,752 bytes versus 47,791 bytes. | Automatic Tailwind discovery included installed dependencies and build output. Explicit exclusions now cover both dependency trees, build outputs and lockfiles. | Rebuilt and compared both distributions against the isolated copy. |
| QA-04 · Low | Firefox desktop smoke test. Return to Home, enable motion and hover the first card. | Expected one illuminated card. One run timed out during pointer movement. | The initial runner relied on automatic scrolling during the reveal. Explicit centering, hit testing and opacity readiness resolved the timeout on repeat. Host load may have contributed. | Both themes passed with the original hover and motion assertions. No site interaction code changed. |

The earlier intermittent Services mobile navigation failure was not reproduced. The existing title, hero and font readiness checks remain in place. Firefox and Edge initially closed under sandbox startup restrictions. The reported passes used temporary headless profiles outside that sandbox. No unresolved critical or high-severity defect was identified in the tested scope.

## Targeted performance and open findings

Lighthouse 13.9.1 ran serially against local production builds using the Step 9 cold HTTP cache, gzip server, CPU and network profiles. Chrome advanced from 159.0.8154.107 to 159.0.8154.108 on the same Windows machine. Eleven screening navigations and six additional runs gave 17 observations. Dark mobile Home, Academy and Careers use three-run medians. All other Step 10 cells are single observations. The connected page used a signed-in synthetic administrator. The gallery links individual HTML and JSON reports, transferred bytes, LCP, TBT and CLS. Values below show Step 9 → Step 10.

| Mobile route | Dark performance | Light performance | Dark LCP, ms | Dark TBT, ms |
|---|---:|---:|---:|---:|
| Home | 77 → 64 | 87 → 86 | 2716 → 2738 | 565 → 2665 |
| Academy | 92 → 91 | 89 → 87 | 3085 → 3139 | 143 → 198 |
| Services | 64 → 87 | 90 → 91 | 3608 → 3082 | 1389 → 304 |
| Careers | 95 → 88 | 94 → 94 | 2360 → 2433 | 200 → 394 |
| Security demo | 88 → 84 | 85 → 83 | 3329 → 3381 | 225 → 318 |

Light desktop Home scored 99 versus 76 in Step 9. These checks are too narrow to update the Step 9 site-wide medians. No field INP or real-user Core Web Vitals conclusions are available.

| ID and severity | Reproduction and expectation | Actual result and investigation | Disposition |
|---|---|---|---|
| QA-05 · Medium | Cold dark mobile Home in the simulated profile. Expect blocking near or below Step 9. | Scores were 62, 64 and 90. The slowest tasks on the first two runs were 4092 and 3120 ms, both unattributed by Chrome. The third run had 236 ms TBT. The cause remains unresolved. | Retain all runs. Profile on an idle machine and physical device before a production decision. No visual or security concessions. |
| QA-06 · Medium | Cold dark mobile Careers with the same profile. Expect TBT near 200 ms. | All three runs exceeded 300 ms, with entry-script tasks among the largest. The median was 394 ms. Transfer rose only 32 bytes. A specific code cause was not established. | Open for later profiling of startup work. The route passed interaction and layout tests. |

## Reproducibility, repository safety and handoff

An ignored copy received a clean npm ci installation of both lockfiles, 204 frontend and 114 backend packages. The offline cache was incomplete, so installation used the registry. The five backend groups also passed in this copy. After correcting the CSS scan, both builds matched the main workspace byte for byte across all 67 static and 62 connected frontend files. These matched the browser-tested output. The final CSS exclusion change only affected discovery in copies without Git metadata. The website, backend policies and dependency manifests were left otherwise intact.

The scoped path and secret-pattern check covered 76 tracked paths and 139 total eligible files including untracked work. The staging area was empty. No suspected private key, password hash, embedded credential or unexpected sensitive path was flagged. All 16 ignore probes passed. The example environment file contains configuration examples and a placeholder for the secret. This check cannot detect every secret or inspect Git history. Two older reports, `screenshots/mobile.report.html` and `screenshots/mobile.report.json`, were already tracked. They reference a local run and were preserved. Review whether to retain them before publication. (Reviewed and removed from HEAD via `git rm` during Stage 12.2.) New large reports, browser binaries and captures stay under ignored `step10.local/`.

The gallery has 36 standard views, six comparable dialog views and 14 additional states. All 42 paired images retained their heights. The largest sampled difference was 0.179% on the light desktop security demo. Visual inspection retained the original ocean compositions, typography, glass surfaces and orange accents. This is a thresholded comparison, not a guarantee of pixel equality.

The assessment can proceed to submission preparation with the performance findings, device coverage and assistive technology limits disclosed. Before any public release, review the tracked legacy artifacts, separately validate deployment and rerun performance on controlled hardware. No action beyond Step 10 is authorized by this report.
