# Step 9 accessibility review

This review targets [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/). It combines browser automation with visual review. It does not establish conformance or certification.

## Step 10 follow-up

The [QA review](QA-REPORT.md) expanded the earlier 216 layout combinations to 234 with landscape coverage. A manually directed Chrome keyboard pass at 390 px verified the skip link, menu order, Escape focus return and Services navigation. This extends the automated Step 9 checks described below. The repeat 58 axe scans reported zero violations, with contrast still incomplete. All 490 sampled text positions met the applicable thresholds. Human screen-reader and physical phone tests remain outstanding.

## Findings and changes

- Services links had a custom accessible name that omitted part of the visible card text. Using their native link contents now includes the title, description and View Details action in reading order. This removes the label mismatch reported by axe in six states. The resulting link names are longer.
- Password visibility buttons now identify their associated field with aria-controls. Login validation has individual alerts and aria-describedby links. The public skip link, sticky header, named navigations, current-page markers, main heading focus and native modal behavior remain in use.
- A keyboard-operable pause toggle beside the theme button pauses CSS motion and neutralizes scene and wave transforms. The pressed state persists across client-side navigation until reload. Loading spinners remain available. With reduced motion, decorative CSS animation and smooth scrolling are disabled automatically and the redundant pause control is omitted. Content reveal targets remain visible. Short action feedback and component transitions can still occur.
- The authentication and contact input edges now use a more distinct teal in light mode and a brighter cyan in dark mode. Light form controls also get an explicit focus outline. Header spacing accommodates the extra motion button.
- The loading area reserves space on lazy public pages and while checking the secure session. Neither change exposes project information before authorization.

## Evidence

The ignored local gallery at `step9.local/index.html` opens the before and after scans. The 58 axe-core 4.14.1 scans per build use WCAG A and AA rules through 2.2 where tagged. They include both themes on all nine routes at 1440 and 390 CSS px, plus the mobile menu, contact and account errors, Services tabs, Academy course and lesson, Careers application and errors, and About concept. Six states had violations before and zero after. Contrast remained incomplete in all 58. Lighthouse accessibility scores are separate from these scans.

At 1440 and 390 px, the contrast script temporarily removed text paint in a separate screenshot to sample the composited background at three positions under each eligible text run. Across 490 samples per build the lowest ratios were 5.38 for normal text and 7.15 for large text. This sampling misses gradient text, some transparent foregrounds, portions of wrapped lines, content outside the initial viewport and transient states. The target was 4.5 for normal text, 3 for large text and 3 for meaningful control edges. After inspecting the light-mode login and contact surfaces, a second check compared a pixel on the horizontal input border to a pixel four pixels above it. Positions were rounded to the rendered pixel grid.

| Boundary | 390 px before → after | 1440 px before → after |
|---|---:|---:|
| Login light | 2.62 → 4.14 | 2.64 → 4.17 |
| Contact light | 2.67 → 4.23 | 2.77 → 4.39 |
| Login dark | 5.52 → 7.72 | 5.35 → 7.40 |
| Contact dark | 4.46 → 5.36 | 4.52 → 5.45 |

Chrome accessibility tree extracts in each stage's landmark JSON files preserve roles and headings. Inspection of Home and Academy showed the banner, main, footer, Main and Footer navigation and expected content headings. Browser-driven keyboard tests exercise skip focus, Enter and Space, tab order, Escape, focus return, password controls, modal interaction, tabs, validation and motion controls. No human screen-reader session, independent manual keyboard walkthrough or physical phone test was performed.

## Reflow and visual checks

Each route in both themes had one H1 and zero excess document width at 320, 375, 390, 414, 480, 600, 640, 768, 1024, 1280, 1440 and 1920 CSS px. The small-target screen flagged the visually hidden skip link and the login checkbox with a larger clickable label. The pause control is 36 px wide. A 44 px target is preferable where space allows.

An isolated Chrome profile set to 200% browser zoom turned a 1280 × 800 viewport into 640 × 400 CSS px at DPR 2. All 18 route and theme combinations retained one H1 and no horizontal document overflow, also with an additional 200% root font-size override. Root sizing does not double fixed pixel text. Academy, Careers and About dialogs had internal vertical scroll space and zero excess horizontal width. The menu returned focus to its trigger on Escape. These checks cannot detect every clipped word.

The 42 full-page screenshot pairs used reduced motion and decoded artwork, including the three open dialog states in both themes. Account identifiers were masked for screen captures. The visual comparison downsamples to 300 px width and counts pixels with any channel difference above 24. This is a screening measure. Manual inspection covered the dark homepage, Services light desktop, mobile login and concept dialog, and the connected card. Form edges changed visibly. Reduced-motion shots do not show the extra pause button or prove normal animation fidelity.

Before production, check keyboard and speech navigation with users, NVDA and VoiceOver, high contrast and forced colors, text-spacing overrides, physical mobile keyboards and every animated gradient and focus state. Verify artwork announcements after multiple theme changes and localized text with font fallbacks.
